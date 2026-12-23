/** Format tampilan data pengepul. Data asli tidak diubah. */

/** "08.00-17.00" → "08.00–17.00". Teks bebas lainnya dibiarkan. */
export const formatHours = (hours: string) =>
  hours.replace(/(\d{1,2}[.:]\d{2})\s*-\s*(\d{1,2}[.:]\d{2})/g, '$1–$2');

/** Tautan wa.me dengan pesan pembuka; 08… dan 8… dijadikan 628…. `null` bila tidak ada angka. */
export function waHref(whatsapp: string | null | undefined, name: string, category?: string | null) {
  const digits = (whatsapp ?? '').replace(/\D/g, '');
  if (!digits) return null;
  const number = digits.replace(/^0/, '62').replace(/^8/, '628');
  const ask = category ? ` Apakah masih menerima limbah ${category.toLowerCase()}?` : '';
  const text = `Halo ${name}, saya menemukan kontak Anda di WasteLink.${ask}`;
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

/** Kolom `address` berisi tautan peta (kadang tanpa skema). */
export const mapsHref = (address: string | null | undefined) =>
  address ? (address.startsWith('http') ? address : `https://${address}`) : null;
