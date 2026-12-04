// Buyer-facing price helpers. Uses the official price when `estimate.basis` says so,
// otherwise labels everything as an estimate.
export function priceInfo(d: any) {
  const e = d.estimate;
  if (!e) return null;
  const official = /price list|launch average|developer's price|reported launch/i.test(e.basis || '');
  const mid = Math.round((e.low + e.high) / 2);
  // smallest unit: actual unit mix if known, else typicalSizes
  let size = 0, type = '';
  const parseMin = (s: string) => Number(String(s).replace(/,/g, '').match(/\d+/)?.[0] || 0);
  if (d.unitMix?.length) {
    const u = [...d.unitMix].map((u: any) => ({ t: u.type, s: parseMin(u.size) })).filter((x) => x.s).sort((a, b) => a.s - b.s)[0];
    if (u) { size = u.s; type = u.t; }
  }
  if (!size && d.typicalSizes?.length) { const t = [...d.typicalSizes].sort((a: any, b: any) => a.sqft - b.sqft)[0]; size = t.sqft; type = t.type; }
  const short = (t: string) => t.replace(/-bedroom/i, 'BR').replace(/\s*(Deluxe|Premium|\+ Study|premium|\+ study).*/i, '').trim();
  const from = size ? Math.round((size * e.low) / 10000) * 10000 : 0;
  const fmtM = (n: number) => n >= 1e6 ? `$${(n / 1e6).toFixed(2).replace(/0$/, '')}M` : `$${Math.round(n / 1000)}k`;
  return { official, mid, psf: `$${mid.toLocaleString('en-SG')} psf`, from: from ? fmtM(from) : '', fromType: short(type) };
}
