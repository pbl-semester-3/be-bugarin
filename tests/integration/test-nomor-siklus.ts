/**
 * CARA MENJALANKAN:
 * npx tsx tests/integration/test-nomor-siklus.ts
 *
 * Verifikasi fungsi murni penomoran siklus per-klien (`assignCycleNumbers`).
 * Tidak butuh DB maupun jaringan.
 */
import { assignCycleNumbers } from "../../src/utils/cycle";

let passed = 0;
let failed = 0;
function check(name: string, condition: boolean, detail?: unknown) {
  if (condition) {
    passed += 1;
    console.log(`PASS: ${name}`);
  } else {
    failed += 1;
    console.error(`FAIL: ${name}`);
    if (detail !== undefined) console.error("  detail:", JSON.stringify(detail));
  }
}

console.log("\n=== 1. Array kosong ===");
{
  const result = assignCycleNumbers([]);
  check("array kosong -> []", result.length === 0, result);
}

console.log("\n=== 2. Klien baru dengan 1 siklus (id global besar) ===");
{
  const result = assignCycleNumbers([{ id: 115, tanggalMulai: "2026-12-10", status: "aktif" }]);
  check("1 siklus dengan id=115 -> nomorSiklus=1", result.length === 1 && result[0].nomorSiklus === 1, result);
  check("id global 115 tetap utuh", result[0]?.id === 115, result);
}

console.log("\n=== 3. Klien dengan 3 siklus beda tanggal (urutan input acak) ===");
{
  const input = [
    { id: 105, tanggalMulai: "2026-11-10", label: "tengah" },
    { id: 115, tanggalMulai: "2026-12-10", label: "terbaru" },
    { id: 88, tanggalMulai: "2026-10-01", label: "tertua" },
  ];
  const result = assignCycleNumbers(input);
  check(
    "urutan output terbaru di atas (3, 2, 1)",
    result.map((r) => r.nomorSiklus).join(",") === "3,2,1",
    result,
  );
  check(
    "mapping id ke nomorSiklus tepat",
    result[0].id === 115 &&
      result[0].nomorSiklus === 3 &&
      result[1].id === 105 &&
      result[1].nomorSiklus === 2 &&
      result[2].id === 88 &&
      result[2].nomorSiklus === 1,
    result,
  );
  check("array input asli tidak dimutasi", input[0].id === 105 && input[2].id === 88, input);
}

console.log("\n=== 4. Tie-breaker tanggalMulai sama ===");
{
  const input = [
    { id: 118, tanggalMulai: "2026-12-10" },
    { id: 115, tanggalMulai: "2026-12-10" },
  ];
  const result = assignCycleNumbers(input);
  check(
    "id lebih kecil (115) mendapat nomorSiklus=1, id lebih besar (118) mendapat nomorSiklus=2",
    result[0].id === 118 &&
      result[0].nomorSiklus === 2 &&
      result[1].id === 115 &&
      result[1].nomorSiklus === 1,
    result,
  );
}

console.log(`\n=== KESIMPULAN: Lulus ${passed}, Gagal ${failed} ===`);
if (failed > 0) process.exitCode = 1;
