// Rendering bersama untuk index.html, produk.html dan jasa.html.
// Data (kontak, produk, jasa, FAQ) ada di data.js.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const { esc, waLink, arrow, card } = RENDER; // dari render.js
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- Foto memudar masuk setelah dimuat ----------
  const markLoaded = img => img.classList.add("loaded");
  document.addEventListener("load", e => { if (e.target.tagName === "IMG") markLoaded(e.target); }, true);
  document.addEventListener("error", e => { if (e.target.tagName === "IMG") markLoaded(e.target); }, true);
  const settleImages = root => $$("img.fade", root).forEach(img => { if (img.complete) markLoaded(img); });

  // ---------- Animasi muncul (bertahap) ----------
  const io = "IntersectionObserver" in window && !reduceMotion ? new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { threshold: .12, rootMargin: "0px 0px -40px 0px" }) : null;
  const observe = root => {
    $$("[data-stagger]", root).forEach(group => [...group.children].forEach((el, i) => {
      el.classList.add("reveal"); el.style.setProperty("--d", Math.min(i, 8) * 70 + "ms");
    }));
    $$(".reveal:not(.in)", root).forEach(el => io ? io.observe(el) : el.classList.add("in"));
  };

  // ---------- Header mengecil saat scroll ----------
  const onScroll = () => document.documentElement.classList.toggle("scrolled", scrollY > 24);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // ---------- Kontak di semua halaman ----------
  $$("[data-wa]").forEach(a => { a.href = waLink(a.dataset.wa || "Halo CV Cahaya Terang, saya ingin bertanya tentang produk dan jasa besi."); a.target = "_blank"; a.rel = "noopener"; });
  $$("[data-wa-text]").forEach(el => el.textContent = KONTAK.waTampil);
  $$("[data-mail]").forEach(a => { a.href = "mailto:" + KONTAK.email; });
  $$("[data-mail-text]").forEach(el => el.textContent = KONTAK.email);
  $$("[data-jam]").forEach(el => el.textContent = KONTAK.jam);
  $$("[data-tahun]").forEach(el => el.textContent = new Date().getFullYear());
  $$("[data-jumlah-produk]").forEach(el => el.textContent = PRODUK.length);
  $$("[data-jumlah-kategori]").forEach(el => el.textContent = KATEGORI.length);

  // ---------- Menu seluler ----------
  const mb = $("#menuBtn"), mm = $("#mobileMenu");
  if (mb && mm) {
    mb.addEventListener("click", () => { const tutup = mm.classList.toggle("hidden"); mb.setAttribute("aria-expanded", String(!tutup)); });
    mm.addEventListener("click", e => { if (e.target.closest("a")) { mm.classList.add("hidden"); mb.setAttribute("aria-expanded", "false"); } });
  }

  // ---------- Kartu produk (HTML kartu dibuat oleh render.js) ----------
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-more]");
    if (!b) return;
    $$("[data-extra]", b.closest("article")).forEach(el => el.classList.remove("hidden"));
    b.remove();
  });

  // Beranda: produk unggulan
  const featured = $("#featured");
  if (featured) {
    // Kartu sudah ditulis statis saat build; render ulang hanya jika kosong
    if (!featured.children.length) featured.innerHTML = PRODUK_UNGGULAN.map(n => PRODUK.find(p => p.n === n)).filter(Boolean).map(card).join("");
    featured.setAttribute("data-stagger", "");
  }
  // Halaman kategori: grid statis, cukup diberi animasi
  const catGrid = $("#grid-kategori");
  if (catGrid) catGrid.setAttribute("data-stagger", "");

  // Halaman produk: tab kategori + pencarian
  const grid = $("#grid");
  if (grid) {
    const tabs = $("#tabs"), q = $("#q"), info = $("#info");
    const params = new URLSearchParams(location.search);
    let cur = KATEGORI.includes(params.get("kategori")) ? params.get("kategori") : "Semua";
    if (params.get("q")) q.value = params.get("q"); // dari kolom cari di halaman 404
    const norm = t => t.toLowerCase().replace(/×/g, "x").replace(/\s+/g, ""); // "40 × 40" = "40x40"
    const drawTabs = () => {
      tabs.innerHTML = ["Semua", ...KATEGORI].map(c => {
        const n = c === "Semua" ? PRODUK.length : PRODUK.filter(p => p.k === c).length;
        return `<button type="button" aria-pressed="${c === cur}" data-c="${esc(c)}" class="tab">${esc(c)}<span class="tab-count" aria-label="${n} produk">${n}</span></button>`;
      }).join("");
    };
    const render = () => {
      const s = norm(q.value);
      const list = PRODUK.filter(p => (cur === "Semua" || p.k === cur) && (!s || norm([p.n, p.k, p.d, ...(p.ukuran || [])].join(" ")).includes(s)));
      grid.innerHTML = list.length ? list.map(card).join("") :
        `<div class="col-span-full rounded-[10px] bg-white p-10 text-center text-slate-600">Produk "${esc(q.value)}" belum ada di katalog. <a class="font-semibold text-brand-600 underline" href="${esc(waLink(`Halo CV Cahaya Terang, apakah tersedia ${q.value}?`))}" target="_blank" rel="noopener">Tanyakan lewat WhatsApp</a>, kemungkinan stoknya ada.</div>`;
      info.textContent = `Menampilkan ${list.length} dari ${PRODUK.length} produk`;
      [...grid.children].forEach((el, i) => { el.classList.add("reveal"); el.style.setProperty("--d", Math.min(i, 8) * 50 + "ms"); });
      settleImages(grid); observe(grid);
    };
    let t;
    const drawGrid = (animate = true) => {
      if (!animate || reduceMotion) return render();
      grid.classList.add("switching");
      clearTimeout(t);
      t = setTimeout(() => { render(); grid.classList.remove("switching"); }, 180);
    };
    tabs.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b || b.dataset.c === cur) return;
      cur = b.dataset.c; drawTabs(); drawGrid();
      b.scrollIntoView && $(`[data-c="${CSS.escape(cur)}"]`, tabs).scrollIntoView({ inline: "center", block: "nearest", behavior: reduceMotion ? "auto" : "smooth" });
      const url = new URL(location.href);
      cur === "Semua" ? url.searchParams.delete("kategori") : url.searchParams.set("kategori", cur);
      history.replaceState(null, "", url);
    });
    let qt;
    q.addEventListener("input", () => { clearTimeout(qt); qt = setTimeout(() => drawGrid(false), 120); });
    drawTabs(); drawGrid(false);
  }

  // ---------- Jasa ----------
  $$("[data-material]").forEach(el => {
    el.innerHTML = MATERIAL_JASA.map(m => `<span class="mat">${esc(m)}</span>`).join("") + `<span class="mat mat-all">Semua jenis besi bisa</span>`;
  });
  const svc = $("#svc");
  if (svc) {
    svc.innerHTML = JASA.map(j => `<article class="svc-card group">
      <div class="thumb"><img src="assets/jasa/${esc(j.img)}.webp" alt="${esc(j.n)}" loading="lazy" class="fade"></div>
      <div class="px-2">
        <h3 class="mt-4 font-bold text-lg">${esc(j.n)}</h3>
        <p class="mt-1 text-[15px] text-slate-600 leading-relaxed">${esc(j.d)}</p>
        <a href="${esc(waLink(`Halo CV Cahaya Terang, saya ingin konsultasi jasa ${j.n.toLowerCase()}.`))}" target="_blank" rel="noopener" class="card-link mt-4">Konsultasi ${arrow}</a>
      </div>
    </article>`).join("");
    svc.setAttribute("data-stagger", "");
  }

  const gal = $("#galeri-jasa");
  if (gal) {
    const lim = Number(gal.dataset.limit) || GALERI_JASA.length;
    gal.innerHTML = GALERI_JASA.slice(0, lim).map(([f, c]) => `<figure class="gal-item">
        <button type="button" data-lb="assets/jasa/${esc(f)}.webp" data-cap="${esc(c)}" aria-label="Perbesar foto: ${esc(c)}">
          <img src="assets/jasa/${esc(f)}.webp" alt="${esc(c)}" loading="lazy" class="fade">
        </button>
        <span class="zoom" aria-hidden="true"><svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
        <figcaption>${esc(c)}</figcaption>
      </figure>`).join("");
    gal.setAttribute("data-stagger", "");
  }

  // ---------- Lightbox ----------
  // Bisa pindah foto dengan tombol ‹ ›, panah keyboard, atau geser jari.
  const lb = $("#lightbox");
  if (lb) {
    const img = $("img", lb), cap = $("p", lb);
    const chevron = d => `<svg viewBox="0 0 24 24" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
    lb.insertAdjacentHTML("beforeend", `
      <button type="button" class="lb-nav lb-prev" data-step="-1" aria-label="Foto sebelumnya">${chevron("M15 6l-6 6 6 6")}</button>
      <button type="button" class="lb-nav lb-next" data-step="1" aria-label="Foto berikutnya">${chevron("M9 6l6 6-6 6")}</button>`);
    cap.insertAdjacentHTML("afterend", `<span class="lb-count" aria-live="polite"></span>`);
    const count = $(".lb-count", lb);
    let items = [], idx = 0;
    const show = i => {
      idx = (i + items.length) % items.length;
      const b = items[idx];
      img.classList.add("lb-fade");
      const done = () => img.classList.remove("lb-fade");
      img.onload = done; img.onerror = done;
      img.src = b.dataset.lb; img.alt = b.dataset.cap; cap.textContent = b.dataset.cap;
      count.textContent = items.length > 1 ? `${idx + 1} / ${items.length}` : "";
      $$(".lb-nav", lb).forEach(n => n.hidden = items.length < 2);
    };
    document.addEventListener("click", e => {
      const b = e.target.closest("[data-lb]"); if (!b) return;
      items = $$("[data-lb]", b.closest("[id]") || document);
      lb.showModal(); show(items.indexOf(b));
    });
    lb.addEventListener("click", e => {
      const step = e.target.closest("[data-step]");
      if (step) return show(idx + Number(step.dataset.step));
      if (e.target === lb || e.target.closest("[data-close]")) lb.close();
    });
    lb.addEventListener("keydown", e => {
      if (e.key === "ArrowRight") { e.preventDefault(); show(idx + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); show(idx - 1); }
    });
    let x0 = null;
    lb.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 45 && items.length > 1) show(idx + (dx < 0 ? 1 : -1));
    });
  }

  // ---------- FAQ ----------
  const faq = $("#faqList");
  if (faq) faq.innerHTML = FAQ.map(([q, a], i) => `<details class="faq" ${i === 0 ? "open" : ""}>
      <summary>${esc(q)}<span class="chev" aria-hidden="true"><svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span></summary>
      <p>${esc(a)}</p></details>`).join("");

  // ---------- Formulir penawaran ----------
  const form = $("#f");
  if (form) {
    const kat = $("#kat");
    kat.innerHTML = [...KATEGORI, "Jasa roll / bending", "Lainnya"].map(c => `<option>${esc(c)}</option>`).join("");
    form.addEventListener("submit", e => {
      e.preventDefault();
      const nm = $("#nm").value.trim(), out = $("#out");
      if (!nm) { out.textContent = "Isi nama Anda terlebih dahulu."; $("#nm").focus(); return; }
      const kota = $("#kota").value.trim();
      const msg = `Halo CV Cahaya Terang, saya ${nm}${kota ? " dari " + kota : ""}.\nKategori: ${kat.value}\nKebutuhan: ${$("#det").value.trim() || "-"}\nMohon info harga dan stok. Terima kasih.`;
      out.textContent = "Membuka WhatsApp… pesan Anda sudah tertulis, tinggal tekan kirim.";
      window.open(waLink(msg), "_blank", "noopener");
    });
  }

  settleImages(document);
  observe(document);
})();
