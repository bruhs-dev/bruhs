import AppKit
import PithCore

extension AppDelegate {
    /// Records delivery times, rather than polling snapshots, so short intervals cannot be missed by the check itself.
    /// A Mac can hold every timer back, an idle one of GitHub's by up to about 160 ms. So a timer of the same length that
    /// does nothing else runs beside the readings, and the limits rise when it's late too. The main thread can also stall
    /// now and then, as on GitHub's Intel Macs, which makes a few readings late. So when too many of 24 are late the check
    /// goes on, to 144 at most, and judges them all together: chance stalls then fall back under the limits, and a fault
    /// that makes many late doesn't.
    func checkFastTotals() async -> [String: Bool] {
        let interval = ActivityModel.totalsInterval
        let original = activity.onTotals
        var arrivals: [Double] = []
        var fullSamples = Set<Double>()
        let historyAtStart = activity.history.system.count
        activity.onTotals = { [weak self] in
            original?()
            guard let self, activity.liveTotals != nil else { return }
            arrivals.append(SampleClock.now)
            if let uptime = activity.snapshot?.uptime { fullSamples.insert(uptime) }
        }
        defer { activity.onTotals = original }
        let timer = BareTimer(every: interval)
        defer { timer.stop() }
        var onTime = false
        for readings in stride(from: 24, through: 144, by: 24) where !onTime {
            let arrived = await eventually { arrivals.count >= readings }
            let ticks = timer.ticks
            guard arrived, let live = Self.gaps(between: arrivals), let bare = Self.gaps(between: ticks) else {
                print("fast totals: \(arrivals.count) deliveries of the \(readings) wanted in the time allowed, beside "
                      + "\(ticks.count) of a bare timer's")
                return ["live_totals_at_half_second_cadence": false]
            }
            // 400 to 600 ms for the median and under 650 for the 95th percentile, or up to 30 ms past the bare timer's when
            // that's later. The 95th stays under 750 even so, nearer half a second than a whole one (VERIFICATION.md).
            let least = interval * 0.8, median = max(interval + 0.1, bare.median + 0.03)
            let p95 = min(max(interval + 0.15, bare.p95 + 0.03), interval * 1.5)
            onTime = live.median >= least && live.median < median && live.p95 < p95
            let ms = { (seconds: Double) in Int((seconds * 1000).rounded()) }
            print("fast totals: \(arrivals.count) deliveries \(onTime ? "on" : "off") the cadence, median \(ms(live.median)) ms "
                  + "(\(ms(least)) to \(ms(median)) wanted), p95 \(ms(live.p95)) ms (under \(ms(p95)) wanted), beside a bare timer's "
                  + "\(ms(bare.median)) ms and \(ms(bare.p95)) ms")
        }
        let elapsed = (arrivals.last ?? 0) - (arrivals.first ?? 0)
        let historyAdded = activity.history.system.count - historyAtStart
        print("fast totals: \(fullSamples.count) full readings and \(historyAdded) history points in \(elapsed) s")
        // A full read timestamps after enumerating processes, even though its totals came first. Publishing it
        // must not replace the dedicated readings. Restore synchronously, before any UI work can see this fixture.
        var fullDidNotReplaceTotals = false
        if let live = activity.liveTotals, let saved = activity.snapshot {
            activity.snapshot = ActivitySnapshot(date: saved.date, uptime: live.uptime + 1, cpu: live.cpu == 0 ? 100 : 0,
                                                 pressure: .unknown, apps: saved.apps, error: nil)
            fullDidNotReplaceTotals = activity.currentCPU == live.cpu && activity.currentMemory == live.memory
                && activity.currentPressure == live.pressure && activity.currentTiers == live.tiers
            activity.snapshot = saved
        }
        return [
            "live_totals_at_half_second_cadence": onTime,
            "fast_totals_keep_process_and_history_cadence": fullSamples.count >= 2 && fullSamples.count < arrivals.count
                && fullSamples.count <= Int(ceil(elapsed / ActivityModel.watchedInterval)) + 1
                && historyAdded > 0 && historyAdded <= Int(ceil(elapsed / ActivityModel.watchedInterval)) + 2,
            "fast_totals_read_cpu_and_memory": activity.liveTotals?.cpu != nil && activity.liveTotals?.memory != nil,
            "full_samples_do_not_roll_live_totals_back": fullDidNotReplaceTotals
        ]
    }

    /// The median and 95th percentile of the gaps between `times`, or nil when there are none.
    private static func gaps(between times: [Double]) -> (median: Double, p95: Double)? {
        let gaps = zip(times.dropFirst(), times).map { $0 - $1 }.sorted()
        guard !gaps.isEmpty else { return nil }
        return (gaps[gaps.count / 2], gaps[Int(ceil(Double(gaps.count) * 0.95)) - 1])
    }

    /// Icon-only mode paints no changing numbers while both views are closed, so the fast timer must stop delivering.
    func checkHiddenTotals() async -> Bool {
        guard !activity.activityOnScreen, !activity.showsDiskSpace else { return false }
        let original = activity.iconOnly
        activity.iconOnly = true
        defer { activity.iconOnly = original }
        guard await eventually({ self.activity.liveTotals == nil }) else { return false }
        try? await Task.sleep(for: .milliseconds(400))
        return activity.liveTotals == nil
    }
}

/// A timer that does nothing but note when it fires. It's the kind of timer a task's sleep is, set again each time as the
/// readings' is, but on a queue of its own: work that blocks the main thread, or the threads tasks share, can't make it
/// late.
private final class BareTimer: @unchecked Sendable {
    private let queue = DispatchQueue(label: "app.bruhs.pith.bare-timer")
    private let source: any DispatchSourceTimer
    private var fired: [Double] = []

    init(every interval: TimeInterval) {
        source = DispatchSource.makeTimerSource(queue: queue)
        source.setEventHandler { [weak self] in
            guard let self else { return }
            fired.append(SampleClock.now)
            source.schedule(deadline: .now() + interval, leeway: .milliseconds(10))
        }
        source.schedule(deadline: .now() + interval, leeway: .milliseconds(10))
        source.resume()
    }

    var ticks: [Double] { queue.sync { fired } }

    func stop() { source.cancel() }
}
