import PDFKit
for p in CommandLine.arguments.dropFirst() {
  guard let d = PDFDocument(url: URL(fileURLWithPath: p)) else { print("FEHLER", p); continue }
  var leer = [Int]()
  for i in 0..<d.pageCount { let t = d.page(at: i)?.string ?? ""; if t.trimmingCharacters(in: .whitespacesAndNewlines).count < 20 { leer.append(i+1) } }
  print((p as NSString).lastPathComponent, d.pageCount, "Seiten, fast leer:", leer)
}
