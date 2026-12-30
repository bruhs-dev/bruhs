import AppKit
import Testing
@testable import BruhsTheme

@Suite struct TokensTests {
    @Test func rolesFollowTheAppearance() {
        func resolved(_ name: NSAppearance.Name) -> NSColor? {
            var color: NSColor?
            NSAppearance(named: name)?.performAsCurrentDrawingAppearance { color = BruhsNSColor.canvas.usingColorSpace(.displayP3) }
            return color
        }
        let dark = resolved(.darkAqua), light = resolved(.aqua)
        #expect(dark != nil && light != nil)
        #expect(dark != light)
    }

    @Test func scalesAreTheTheme() {
        #expect(BruhsRadius.grape == 8)
        #expect(BruhsMotion.standard == 0.25)
    }

    @Test func avatarSizesMatchTheWebTheme() {
        #expect(BruhsAvatar.Size.small.diameter == 24)
        #expect(BruhsAvatar.Size.regular.diameter == 32)
        #expect(BruhsAvatar.Size.large.diameter == 40)
    }

    @Test func coreSymbolsResolveInAppKit() {
        let symbols = [
            BruhsSymbol.plus,
            BruhsSymbol.pencil,
            BruhsSymbol.floppyDisk,
            BruhsSymbol.house,
            BruhsSymbol.sidebarSimple,
            BruhsSymbol.folder,
            BruhsSymbol.database,
            BruhsSymbol.user,
            BruhsSymbol.envelope,
            BruhsSymbol.eye,
            BruhsSymbol.shieldCheck,
            BruhsSymbol.wifiHigh,
            BruhsSymbol.microphone,
            BruhsSymbol.clock,
            BruhsSymbol.sparkle,
            BruhsSymbol.wrench,
            BruhsSymbol.deviceMobile,
            BruhsSymbol.gitBranch,
            BruhsSymbol.gitPullRequest,
            BruhsSymbol.fileDiff,
            BruhsSymbol.brain,
            BruhsSymbol.command,
            BruhsSymbol.plug,
            BruhsSymbol.folderTree,
            BruhsSymbol.userPlus,
            BruhsSymbol.bookOpen,
        ]
        for symbol in symbols {
            #expect(NSImage(systemSymbolName: symbol, accessibilityDescription: nil) != nil, "Missing SF Symbol: \(symbol)")
        }
    }
}
