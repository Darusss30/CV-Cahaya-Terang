// Pembuat HTML kartu produk. Dipakai di browser (script.js) dan saat build
// (tools/generate.cjs) supaya halaman statis dan halaman dinamis tampil sama.
const RENDER = (() => {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const waLink = t => `https://wa.me/${KONTAK.wa}?text=${encodeURIComponent(t)}`;
  const slug = t => String(t).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const kategoriUrl = k => KATEGORI_INFO[k] ? `produk-${KATEGORI_INFO[k].slug}.html` : "produk.html";
  const arrow = `<svg viewBox="0 0 24 24" class="arrow w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
  const MAX_CHIP = 4;

  const card = p => {
    const u = p.ukuran || [];
    const extra = u.length > MAX_CHIP;
    const chips = u.length
      ? u.map((x, i) => `<li class="chip${i >= MAX_CHIP ? " hidden" : ""}"${i >= MAX_CHIP ? " data-extra" : ""}>${esc(x)}</li>`).join("")
      : `<li class="chip chip-muted">Berbagai ukuran &mdash; tanyakan stok</li>`;
    const note = p.catatan ? `<p class="mt-3 text-xs text-slate-500 leading-relaxed${extra ? " hidden" : ""}"${extra ? " data-extra" : ""}>${esc(p.catatan)}</p>` : "";
    return `<article class="product-card group" id="${slug(p.n)}">
      <div class="thumb">
        <img src="assets/produk/${esc(p.img)}.webp" alt="${esc(p.n)}" width="800" height="600" loading="lazy" class="fade">
        <a href="${kategoriUrl(p.k)}" class="badge hover:text-brand-600">${esc(p.k)}</a>
      </div>
      <div class="p-5 flex flex-col flex-1">
        <h3 class="text-lg font-bold tracking-tight">${esc(p.n)}</h3>
        <p class="mt-1 text-[15px] text-slate-600 leading-relaxed">${esc(p.d)}</p>
        <ul class="mt-3 flex flex-wrap gap-1.5" aria-label="Ukuran tersedia">${chips}</ul>
        ${extra ? `<button type="button" class="chip-more" data-more>+${u.length - MAX_CHIP} ukuran lainnya</button>` : ""}
        ${note}
        <a href="${esc(waLink(`Halo CV Cahaya Terang, saya ingin tanya stok dan harga ${p.n}.`))}" target="_blank" rel="noopener" class="card-link mt-auto pt-5">Tanya stok &amp; harga ${arrow}</a>
      </div>
    </article>`;
  };

  return { esc, waLink, slug, kategoriUrl, arrow, card };
})();
