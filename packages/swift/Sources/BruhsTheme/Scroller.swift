import AppKit
import SwiftUI

/// A scroll bar in the web theme's style: a thin, fully rounded thumb in the `scrollbar` role on no track, in
/// `scrollbarHover` while the pointer is over it or dragging it. AppKit still runs it, so it keeps overlay fading,
/// paging and the user's Show scroll bars setting.
public final class BruhsScroller: NSScroller {
    /// The web theme's 10 px scrollbar less its 2 px clear border on each side.
    private static let thickness: CGFloat = 6
    private var hoverArea: NSTrackingArea?
    private var isHovering = false {
        didSet { if isHovering != oldValue { needsDisplay = true } }
    }

    override public class var isCompatibleWithOverlayScrollers: Bool { true }
    override public var isOpaque: Bool { false }

    /// Gives a scroll view these scroll bars in place of the system's. `inset` keeps them clear of a rounded
    /// container's corners: that far from the top and bottom, and half of it from the trailing edge.
    public static func install(in scrollView: NSScrollView, inset: CGFloat = 0) {
        if !(scrollView.verticalScroller is BruhsScroller) { scrollView.verticalScroller = BruhsScroller() }
        if !(scrollView.horizontalScroller is BruhsScroller) { scrollView.horizontalScroller = BruhsScroller() }
        scrollView.scrollerInsets = NSEdgeInsets(top: inset, left: 0, bottom: inset, right: inset / 2)
    }

    override public func updateTrackingAreas() {
        super.updateTrackingAreas()
        if let hoverArea { removeTrackingArea(hoverArea) }
        let area = NSTrackingArea(rect: .zero, options: [.mouseEnteredAndExited, .activeAlways, .inVisibleRect], owner: self)
        addTrackingArea(area)
        hoverArea = area
    }

    override public func mouseEntered(with event: NSEvent) { super.mouseEntered(with: event); isHovering = true }
    override public func mouseExited(with event: NSEvent) { super.mouseExited(with: event); isHovering = false }

    /// The track stays clear, as on the web.
    override public func drawKnobSlot(in slotRect: NSRect, highlight flag: Bool) {}

    // AppKit draws with the view's appearance current, so the dynamic roles resolve for light, dark and Increase Contrast here.
    override public func drawKnob() {
        let knob = rect(for: .knob)
        guard knob.width > 0, knob.height > 0 else { return }
        let vertical = bounds.height >= bounds.width
        let thickness = min(Self.thickness, vertical ? knob.width : knob.height)
        let thumb = vertical
            ? NSRect(x: knob.midX - thickness / 2, y: knob.minY + 2, width: thickness, height: max(thickness, knob.height - 4))
            : NSRect(x: knob.minX + 2, y: knob.midY - thickness / 2, width: max(thickness, knob.width - 4), height: thickness)
        (isHovering || hitPart == .knob ? BruhsNSColor.scrollbarHover : BruhsNSColor.scrollbar).setFill()
        NSBezierPath(roundedRect: thumb, xRadius: thickness / 2, yRadius: thickness / 2).fill()
    }
}

extension View {
    /// Gives a SwiftUI ScrollView, or a Form, bruhs scroll bars. Apply it to the scroll view or to its content: SwiftUI
    /// has no API for a scroll bar's look, so a probe finds the AppKit scroll view that hosts either. Pass the
    /// container's corner clearance as `inset` when the scroll view fills a rounded card or popover.
    public func bruhsScrollers(inset: CGFloat = 0) -> some View { background(BruhsScrollerProbe(inset: inset)) }
}

private struct BruhsScrollerProbe: NSViewRepresentable {
    let inset: CGFloat

    final class Probe: NSView {
        var inset: CGFloat = 0 {
            didSet {
                if inset != oldValue, let styled { BruhsScroller.install(in: styled, inset: inset) }
            }
        }
        private weak var styled: NSScrollView?

        override func viewDidMoveToWindow() {
            super.viewDidMoveToWindow()
            look()
        }

        override func setFrameSize(_ newSize: NSSize) {
            super.setFrameSize(newSize)
            look()
        }

        /// SwiftUI adds a scroll view after the probe behind it, and takes away one it replaces later still. So the
        /// probe looks once all of that is done.
        private func look() {
            guard window != nil, styled == nil else { return }
            DispatchQueue.main.async { [weak self] in self?.install() }
        }

        private func install() {
            guard window != nil, styled == nil, let found = scrollViewBeside() ?? enclosingScrollView else { return }
            BruhsScroller.install(in: found, inset: inset)
            styled = found
        }

        /// The scroll view this probe is the background of: beside it in the tree, in the same place on screen. It looks
        /// no further out than the scroll view it is in, which is the one to style where nothing is beside it.
        private func scrollViewBeside() -> NSScrollView? {
            let mine = convert(bounds, to: nil)
            guard mine.width > 0, mine.height > 0 else { return nil }
            let end = enclosingScrollView
            var branch: NSView = self
            while branch !== end, let above = branch.superview, let at = above.subviews.firstIndex(of: branch) {
                // In front of the probe first. One that comes back after it was gone can land behind.
                let nearest = above.subviews[(at + 1)...] + above.subviews[..<at].reversed()
                if let found = Self.scrollView(in: Array(nearest), over: mine) { return found }
                branch = above
            }
            return nil
        }

        /// One that has these scroll bars already belongs to another probe, such as the one on its way out. A scroll view
        /// can run on under a title bar, so it may be taller than the probe by some of its own height.
        private static func scrollView(in views: [NSView], over place: NSRect) -> NSScrollView? {
            for child in views {
                if let scrollView = child as? NSScrollView, !(scrollView.verticalScroller is BruhsScroller) {
                    let own = scrollView.convert(scrollView.bounds, to: nil)
                    let shared = own.intersection(place)
                    let area = shared.width * shared.height
                    if area >= 0.9 * place.width * place.height, area >= 0.7 * own.width * own.height { return scrollView }
                }
                if let found = Self.scrollView(in: child.subviews, over: place) { return found }
            }
            return nil
        }
    }

    func makeNSView(context: Context) -> Probe {
        let probe = Probe()
        probe.inset = inset
        return probe
    }

    func updateNSView(_ view: Probe, context: Context) { view.inset = inset }
}
