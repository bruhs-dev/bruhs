import AppKit
import PithCore
import WebKit

/// What the throwaway probe breaks on purpose, and what it keeps.
@MainActor enum ProbeFault {
    /// The fast readings wait for the full sampler, as they would sharing its actor.
    static var shares = false
    /// The main thread is held this long with each full sample, as slow drawing or a slow icon lookup would.
    static var blocks: Double = 0
    static func block() { if blocks > 0 { Thread.sleep(forTimeInterval: blocks) } }
    /// How long each full sample took, and when it began.
    static var fulls: [(at: Double, took: Double)] = []
}

extension SystemSampler {
    func probeBarrier() {}
}

/// Throwaway: repeats the two checks that fail at random on GitHub's Macs, and prints what each saw. Never on main.
extension AppDelegate {
    func steadyProbe(root: URL, parts: [String]) async {
        setvbuf(stdout, nil, _IOLBF, 0)
        let scans = FileManager.default.temporaryDirectory.appendingPathComponent("pith-probe-scans-\(UUID().uuidString)")
        let trash = FileManager.default.temporaryDirectory.appendingPathComponent("pith-probe-trash-\(UUID().uuidString)")
        disk.scansFolder = scans
        disk.trashFolder = trash
        openSystemSettings = { _ in }
        let forget = { for folder in [scans, trash] { _ = try? FileManager.default.removeItem(at: folder) } }
        let machine = ProcessInfo.processInfo
        print("PROBE machine {\"cores\": \(machine.activeProcessorCount), \"os\": \"\(machine.operatingSystemVersionString)\", \"parts\": \"\(parts.joined(separator: " "))\"}")
        let fixture = root.resolvingSymlinksInPath().path
        do {
            for part in parts {
                let pieces = part.split(separator: ":").map(String.init), count = pieces.count > 1 ? Int(pieces[1]) ?? 1 : 1
                switch pieces[0] {
                case "shares": ProbeFault.shares = count == 1
                case "blocks": ProbeFault.blocks = Double(count) / 1000
                case "window":
                    showActivity()
                    if activity.paused || activity.liveTotals == nil { activity.start() }
                    try await waitUntil("live readings in Activity") { self.activity.liveTotals?.cpu != nil && self.activity.activityOnScreen }
                    for _ in 0..<count { await probeTotals("window") }
                case "disk":
                    disk.startLive(root: fixture, keep: true)
                    showDisk()
                    try await waitUntil("the first map") { self.disk.result?.root.path == fixture }
                    try await waitUntil("the map's page") { self.webView?.url?.scheme == "pith" && self.webView?.isLoading == false }
                    try? await Task.sleep(for: .seconds(2))
                case "plain", "renamed":
                    for _ in 0..<count {
                        let began = ContinuousClock.now
                        let passed = await checkRefreshedVolume(fixture, renamed: pieces[0] == "renamed").values.allSatisfy { $0 }
                        print("PROBE refresh {\"how\": \"\(pieces[0])\", \"passed\": \(passed), \"took\": \(began.duration(to: .now).probeSeconds)}")
                    }
                case "menu":
                    mainWindow?.window.performClose(nil)
                    if statusItem?.panelWindow?.isVisible == true { statusItem?.closePanel() }
                    try await waitUntil("both reading views to close") { !self.activity.activityOnScreen && !self.activity.showsDiskSpace && self.webView == nil }
                    if activity.paused { activity.start() }
                    try await waitUntil("live readings with only the menu bar") { self.activity.liveTotals?.cpu != nil }
                    for _ in 0..<count { await probeTotals("menu") }
                default: print("PROBE doesn't know \(part)")
                }
            }
            forget()
            print("PROBE done {}")
            exit(0)
        } catch {
            forget()
            print("PROBE stopped {\"error\": \"\(error.localizedDescription)\"}")
            exit(1)
        }
    }

    /// One sample as `checkFastTotals` takes it, every gap in order, beside bare timers of the same length on the main
    /// actor and off it.
    private func probeTotals(_ label: String) async {
        let original = activity.onTotals
        var arrivals: [Double] = []
        activity.onTotals = { [weak self] in
            original?()
            guard let self, activity.liveTotals != nil else { return }
            arrivals.append(SampleClock.now)
        }
        ProbeFault.fulls = []
        let main = Task { @MainActor in
            var at: [Double] = []
            while !Task.isCancelled {
                let deadline = ContinuousClock.now.advanced(by: .seconds(ActivityModel.totalsInterval))
                let nap = Task { _ = try? await Task.sleep(until: deadline, tolerance: .milliseconds(10), clock: ContinuousClock()) }
                await nap.value
                at.append(SampleClock.now)
            }
            return at
        }
        let free = Task.detached {
            var at: [Double] = []
            while !Task.isCancelled {
                let deadline = ContinuousClock.now.advanced(by: .seconds(0.5))
                try? await Task.sleep(until: deadline, tolerance: .milliseconds(10), clock: ContinuousClock())
                at.append(SampleClock.now)
            }
            return at
        }
        _ = await eventually { arrivals.count >= 24 }
        let taken = arrivals
        main.cancel(); free.cancel()
        let bare = await main.value, off = await free.value
        activity.onTotals = original
        let gaps = { (at: [Double]) in zip(at.dropFirst(), at).map { String(format: "%.1f", ($0 - $1) * 1000) }.joined(separator: ",") }
        let fulls = ProbeFault.fulls.map { String(format: "%.1f", $0.took * 1000) }.joined(separator: ",")
        var load = [Double](repeating: 0, count: 3)
        getloadavg(&load, 3)
        print("PROBE totals {\"state\": \"\(label)\", \"shares\": \(ProbeFault.shares), \"blocks\": \(Int(ProbeFault.blocks * 1000)), \"load\": \(String(format: "%.1f", load[0])), "
              + "\"gaps\": [\(gaps(taken))], \"main\": [\(gaps(bare))], \"free\": [\(gaps(off))], \"full\": [\(fulls)]}")
    }
}

extension Duration {
    var probeSeconds: String { String(format: "%.1f", Double(components.seconds) + Double(components.attoseconds) / 1e18) }
}
