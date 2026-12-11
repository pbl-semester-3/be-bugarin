export type CycleOrderable = {
  id: number;
  tanggalMulai: string;
};

/**
 * Menghitung nomor urut siklus per-klien (1..N) secara kronologis berdasarkan
 * `tanggalMulai` ASC dengan tie-breaker `id` ASC, lalu mengembalikannya dalam
 * urutan tampilan terbaru di atas (`tanggalMulai` DESC, `id` DESC).
 *
 * Field `id` (Primary Key global DB) tetap utuh untuk endpoint log siklus.
 */
export function assignCycleNumbers<T extends CycleOrderable>(
  cycles: readonly T[],
): Array<T & { nomorSiklus: number }> {
  const chronological = [...cycles].sort((a, b) => {
    const byDate = a.tanggalMulai.localeCompare(b.tanggalMulai);
    return byDate !== 0 ? byDate : a.id - b.id;
  });

  return chronological
    .map((cycle, index) => ({
      ...cycle,
      nomorSiklus: index + 1,
    }))
    .reverse();
}
