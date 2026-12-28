import AppKit
import SwiftUI
import Testing
@testable import BruhsTheme

@MainActor struct PanelTests {
    @Test func adjustmentsRespectBothLimits() {
        var width = 265.0
        let panel = BruhsSidePanel(width: Binding(get: { width }, set: { width = $0 }), widths: 260...280, close: {}) {
            EmptyView()
        }
        panel.adjust(by: -10)
        #expect(width == 260)
        panel.adjust(by: 10)
        #expect(width == 270)
        panel.adjust(by: 20)
        #expect(width == 280)
    }

    @Test func aRetainedSkeletonChangesRadius() throws {
        let host = NSHostingView(rootView: BruhsSkeleton(width: 100, radius: 3))
        let window = NSWindow(contentRect: NSRect(x: 0, y: 0, width: 100, height: 24), styleMask: [.borderless], backing: .buffered, defer: true)
        window.contentView = host
        func skeleton(in view: NSView) -> SkeletonView? {
            if let found = view as? SkeletonView { return found }
            for child in view.subviews {
                if let found = skeleton(in: child) { return found }
            }
            return nil
        }
        host.layoutSubtreeIfNeeded()
        let view = try #require(skeleton(in: host))
        #expect(view.layer?.cornerRadius == 3)
        host.rootView = BruhsSkeleton(width: 100, radius: 6)
        host.layoutSubtreeIfNeeded()
        #expect(skeleton(in: host) === view)
        #expect(view.layer?.cornerRadius == 6)
    }
}
