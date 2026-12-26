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

    /// Every scroll view under `view` once SwiftUI has laid it out, from the top of the window down. Each change is made
    /// after that, and is given the same time. It waits without holding the main queue, where the probe looks.
    private func scrollViews(in view: some View, after changes: [() -> Void] = []) async throws -> [NSScrollView] {
        let host = NSHostingView(rootView: view.frame(width: 240, height: 200))
        let window = NSWindow(contentRect: NSRect(x: 0, y: 0, width: 240, height: 200), styleMask: [.borderless], backing: .buffered, defer: true)
        window.isReleasedWhenClosed = false
        window.contentView = host
        for change in [{}] + changes {
            change()
            host.layoutSubtreeIfNeeded()
            try await Task.sleep(for: .milliseconds(200))
            host.layoutSubtreeIfNeeded()
        }
        func all(_ view: NSView) -> [NSScrollView] { view.subviews.flatMap { ($0 as? NSScrollView).map { [$0] } ?? all($0) } }
        return all(host).sorted { $0.convert($0.bounds, to: nil).maxY > $1.convert($1.bounds, to: nil).maxY }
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
        let found = try await scrollViews(in: ScrollView {
            ScrollView { Rows() }.frame(height: 100).bruhsScrollers(inset: 6)
            Rows()
        })
        #expect(!(found.first?.verticalScroller is BruhsScroller))
        let inner = found.first?.documentView.map { document in
            func all(_ view: NSView) -> [NSScrollView] { view.subviews.flatMap { ($0 as? NSScrollView).map { [$0] } ?? all($0) } }
            return all(document)
        }
        #expect(inner?.count == 1)
        #expect(inner?.first?.verticalScroller is BruhsScroller)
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
