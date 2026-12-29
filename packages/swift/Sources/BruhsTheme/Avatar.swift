import SwiftUI

/// A circular avatar for one-to-two-letter initials on the neutral fill, matching the web theme's `.avatar` (`32pt`
/// by default, `24pt` for `.small`, `40pt` for `.large`).
public struct BruhsAvatar: View {
    public enum Size: Sendable {
        case small
        case regular
        case large

        public var diameter: CGFloat {
            switch self {
            case .small: 24
            case .regular: 32
            case .large: 40
            }
        }

        @MainActor var font: Font {
            switch self {
            case .small: BruhsType.note
            case .regular: BruhsType.control
            case .large: BruhsType.label
            }
        }
    }

    let initials: String
    let size: Size

    public init(initials: String, size: Size = .regular) {
        self.initials = initials
        self.size = size
    }

    public var body: some View {
        Text(verbatim: initials)
            .font(size.font)
            .foregroundStyle(BruhsColor.textSecondary)
            .lineLimit(1)
            .frame(width: size.diameter, height: size.diameter)
            .background(BruhsColor.fill, in: Circle())
            .overlay(Circle().strokeBorder(BruhsColor.hairline, lineWidth: 1))
            .accessibilityHidden(initials.isEmpty)
    }
}
