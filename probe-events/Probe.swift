// The refreshed-volume check's own steps, over and over, with Pith's own watcher and its own notes of what changed:
// does the replay of a scan's events name the folder the run itself had just made? No window, and nothing outside the
// temporary folder.
import Foundation

struct Seen: Sendable { let path: String; let flags: UInt32; let after: Int64; let ms: Double }
struct Round: Sendable { var root = false, folder = false, everything = false, flags: UInt32 = 0, after: Int64 = 0, ms = 0.0, waited = 0.0, marked = false }

func run(_ tool: String, _ args: [String]) {
  let p = Process(); p.executableURL = URL(fileURLWithPath: tool); p.arguments = args
  p.standardOutput = FileHandle.nullDevice; p.standardError = FileHandle.nullDevice
  try? p.run(); p.waitUntilExit()
}
func outside(_ tool: String, _ args: [String]) async { await Task.detached { run(tool, args) }.value }
func plain(_ p: String) -> String { p.hasSuffix("/") ? String(p.dropLast()) : p }

@MainActor func round(_ how: String, pause: Int) async -> Round {
  let files = FileManager.default
  let temporary = files.temporaryDirectory.resolvingSymlinksInPath().path
  let id = UUID().uuidString
  let volume = temporary + "/pith-probe-\(id)", making = how == "renamed" ? temporary + "/pith-making-\(id)" : volume
  defer { try? files.removeItem(atPath: volume); if making != volume { try? files.removeItem(atPath: making) } }
  var out = Round()
  let start = DiskWatcher.currentEventID
  try! files.createDirectory(atPath: making + "/folder", withIntermediateDirectories: true)
  if how != "last" { _ = files.createFile(atPath: making + "/folder/kept.bin", contents: Data(count: 1 << 20)) }
  _ = files.createFile(atPath: making + "/top.bin", contents: Data(count: 2 << 20))
  if how == "renamed" { try! files.moveItem(atPath: making, toPath: volume) }
  if how == "last" {
    // The last thing made is made outside the program, in the folder: once it's told, everything before it was filed.
    let asked = Date(); var told = false
    let watch = DiskWatcher(root: volume, since: start) { for e in $0 where plain(e.path).hasSuffix("/folder") { told = true } }
    try? await Task.sleep(for: .milliseconds(1)); told = false
    await outside("/bin/dd", ["if=/dev/zero", "of=\(volume)/folder/kept.bin", "bs=1048576", "count=1"])
    while !told, Date().timeIntervalSince(asked) < 10 { try? await Task.sleep(for: .milliseconds(20)) }
    out.waited = Date().timeIntervalSince(asked) * 1000
    watch?.stop()
  }
  if ProcessInfo.processInfo.environment["NOWALK"] == nil { await outside("/usr/bin/find", [volume]) }
  if pause > 0 { try? await Task.sleep(for: .milliseconds(pause)) }
  let since = DiskWatcher.currentEventID
  if ProcessInfo.processInfo.environment["NOWALK"] == nil { await outside("/usr/bin/find", [volume]) }
  var seen: [Seen] = []; let began = Date(); var changes = DiskChanges()
  let watcher = DiskWatcher(root: volume, since: since) { for e in $0 {
    changes.note(e.path, flags: e.flags, root: volume)
    seen.append(Seen(path: plain(e.path), flags: e.flags, after: Int64(bitPattern: e.id &- since), ms: Date().timeIntervalSince(began) * 1000)) } }
  await outside("/bin/dd", ["if=/dev/zero", "of=\(volume)/folder/download.bin", "bs=1048576", "count=1"])
  let written = Date().timeIntervalSince(began) * 1000
  // The download's own event comes after it's written; the folder's from its making can come before.
  let end = Date().addingTimeInterval(6)
  while Date() < end, !seen.contains(where: { $0.path.hasSuffix("/folder") && $0.ms > written }) { try? await Task.sleep(for: .milliseconds(20)) }
  try? await Task.sleep(for: .milliseconds(150))
  watcher?.stop()
  let real = seen.filter { $0.flags & DiskChanges.Flag.historyDone == 0 }
  out.everything = changes.everything
  if let root = real.first(where: { $0.path.hasSuffix("pith-probe-\(id)") }) { out.root = true; out.flags = root.flags; out.after = root.after; out.ms = root.ms }
  out.folder = real.contains { $0.path.hasSuffix("/folder") && $0.ms > written }
  return out
}

@main struct Probe {
  static func main() async {
    let a = CommandLine.arguments, rounds = Int(a[1])!, together = Int(a[2])!
    print("\(ProcessInfo.processInfo.activeProcessorCount) cores, macOS \(ProcessInfo.processInfo.operatingSystemVersionString)")
    for spec in a[3].split(separator: ",") {
      let parts = spec.split(separator: ":"), how = String(parts[0]), pause = parts.count > 1 ? Int(parts[1])! : 0
      var all: [Round] = []; var left = rounds; let began = Date()
      while left > 0 {
        let n = min(together, left); left -= n
        await withTaskGroup(of: Round.self) { g in
          for _ in 0..<n { g.addTask { await round(how, pause: pause) } }
          for await r in g { all.append(r) }
        }
      }
      let named = all.filter(\.root), waits = all.map(\.waited).sorted()
      print("\(how), pause \(pause) ms: the replay named the top folder in \(named.count) of \(rounds), lost track in \(all.filter(\.everything).count); flags \(Set(named.map { String($0.flags, radix: 16) }).sorted()), up to \(named.map(\.after).max() ?? 0) events after the scan began, told up to \(Int(named.map(\.ms).max() ?? 0)) ms in; the download told in \(all.filter(\.folder).count) of \(rounds)\(how == "last" ? "; waited \(Int(waits[waits.count / 2])) ms, at most \(Int(waits.last!))" : ""); \(Int(Date().timeIntervalSince(began))) s")
    }
  }
}
