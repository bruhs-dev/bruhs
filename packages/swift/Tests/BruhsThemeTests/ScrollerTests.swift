import AppKit
import SwiftUI
import Testing
@testable import BruhsTheme

/// The scroll bars a SwiftUI view ends up with, read from the AppKit scroll view that hosts it. The window is never shown.
@MainActor @Suite(.serialized) struct ScrollerTests {
    private struct Rows: View {
        var body: some View {
            VStack { ForEach(0..<40, id: \.self) { Text("Row \($0)") } }.frame(maxWidth: .infinity)
        }
    }

    /// What a test changes once the view is up.
    @MainActor private final class Shown: ObservableObject {
        @Published var id = 0
        @Published var isEmpty = false
        @Published var inset: CGFloat = 6
    }

    private struct Resized: View {
        @ObservedObject var shown: Shown
        var body: some View { ScrollView { Rows() }.bruhsScrollers(inset: shown.inset) }
    }

    private struct Replaced: View {
        @ObservedObject var shown: Shown
        var body: some View { VStack { ScrollView { Rows() }.bruhsScrollers(inset: 6) }.id(shown.id) }
    }

    private struct Emptied: View {
        @ObservedObject var shown: Shown
        var body: some View {
            VStack {
                if shown.isEmpty { Text("No matching items") } else { ScrollView { Rows() }.bruhsScrollers(inset: 6) }
            }
        }
    }

    /// The scroll views under a view, and none that is inside another.
    private func scrollViews(under view: NSView) -> [NSScrollView] {
        var found: [NSScrollView] = []
        for child in view.subviews {
            if let scrollView = child as? NSScrollView { found.append(scrollView) } else { found += scrollViews(under: child) }
        }
        return found.sorted { $0.convert($0.bounds, to: nil).maxY > $1.convert($1.bounds, to: nil).maxY }
    }

    private func isStyled(_ scrollView: NSScrollView) -> Bool { scrollView.verticalScroller is BruhsScroller }

    /// Every scroll view in `view` once SwiftUI has laid it out, from the top of the window down. Each change is made
    /// after that. It waits for `isReady`, by default the bars of the first one, for 5 seconds at most, since a busy
    /// machine takes its time. It doesn't hold the main queue meanwhile, which is where the probe looks.
    private func scrollViews(in view: some View, after changes: [() -> Void] = [], until isReady: (@MainActor ([NSScrollView]) -> Bool)? = nil) async throws -> [NSScrollView] {
        let host = NSHostingView(rootView: view.frame(width: 240, height: 200))
        let window = NSWindow(contentRect: NSRect(x: 0, y: 0, width: 240, height: 200), styleMask: [.borderless], backing: .buffered, defer: true)
        window.isReleasedWhenClosed = false
        window.contentView = host
        for change in [{}] + changes {
            change()
            let limit = Date(timeIntervalSinceNow: 5)
            var isDone = false
            while !isDone {
                host.layoutSubtreeIfNeeded()
                try await Task.sleep(for: .milliseconds(200))
                host.layoutSubtreeIfNeeded()
                let found = scrollViews(under: host)
                isDone = Date() > limit || (isReady?(found) ?? found.first.map { isStyled($0) } ?? true)
            }
        }
        return scrollViews(under: host)
    }

    @Test func aScrollViewsContentGivesItTheThemesBars() async throws {
        let found = try await scrollViews(in: ScrollView { Rows().bruhsScrollers(inset: 6) })
        #expect(found.count == 1)
        #expect(found.first?.verticalScroller is BruhsScroller)
        #expect(found.first?.scrollerInsets.top == 6)
    }

    @Test func soDoesTheScrollViewItself() async throws {
        let found = try await scrollViews(in: ScrollView { Rows() }.bruhsScrollers(inset: 6))
        #expect(found.count == 1)
        #expect(found.first?.verticalScroller is BruhsScroller)
        #expect(found.first?.scrollerInsets.top == 6)
    }

    @Test func changingInsetsUpdatesTheSameScrollView() async throws {
        let shown = Shown()
        var first: NSScrollView?
        let views = try await scrollViews(in: Resized(shown: shown), after: [
            {
                #expect(first?.scrollerInsets.top == 6)
                shown.inset = 12
            },
            {
                #expect(first?.scrollerInsets.top == 12)
                shown.inset = 0
            }
        ]) { views in
            guard let view = views.first, self.isStyled(view) else { return false }
            if first == nil { first = view }
            return view.scrollerInsets.top == shown.inset
        }
        let view = try #require(views.first)
        #expect(view === first)
        #expect(view.scrollerInsets.top == 0)
        #expect(view.scrollerInsets.right == 0)
    }

    @Test func soDoesAFormWhichHasNoContentToPutItOn() async throws {
        let found = try await scrollViews(in: Form { ForEach(0..<40, id: \.self) { Text("Row \($0)") } }.formStyle(.grouped).bruhsScrollers(inset: 6))
        #expect(!found.isEmpty)
        #expect(found.allSatisfy { $0.verticalScroller is BruhsScroller })
    }

    @Test func soDoesOneThatTakesAnothersPlace() async throws {
        let shown = Shown()
        let found = try await scrollViews(in: Replaced(shown: shown), after: [{ shown.id = 1 }, { shown.id = 2 }])
        #expect(found.count == 1)
        #expect(found.first?.verticalScroller is BruhsScroller)
        #expect(found.first?.scrollerInsets.top == 6)
    }

    @Test func soDoesOneThatComesBack() async throws {
        let shown = Shown()
        let found = try await scrollViews(in: Emptied(shown: shown), after: [{ shown.isEmpty = true }, { shown.isEmpty = false }])
        #expect(found.count == 1)
        #expect(found.first?.verticalScroller is BruhsScroller)
    }

    @Test func soDoesOneInsideAnother() async throws {
        let nested = ScrollView {
            ScrollView { Rows() }.frame(height: 100).bruhsScrollers(inset: 6)
            Rows()
        }
        let found = try await scrollViews(in: nested, until: { outer in
            guard let document = outer.first?.documentView else { return false }
            return self.scrollViews(under: document).contains { self.isStyled($0) }
        })
        let outer = try #require(found.first)
        #expect(!isStyled(outer))
        let inner = scrollViews(under: try #require(outer.documentView))
        #expect(inner.count == 1)
        #expect(inner.first?.verticalScroller is BruhsScroller)
    }

    @Test func aScrollViewBesideItKeepsItsOwn() async throws {
        let found = try await scrollViews(in: VStack(spacing: 0) {
            ScrollView { Rows() }.bruhsScrollers()
            ScrollView { Rows() }
        })
        #expect(found.count == 2)
        #expect(found.first?.verticalScroller is BruhsScroller)
        #expect(!(found.last?.verticalScroller is BruhsScroller))
    }
}
