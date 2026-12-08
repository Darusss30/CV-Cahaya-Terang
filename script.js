{
// ===== DATA KONTAK — ganti dengan data asli =====
const KONTAK={
  wa:"",        // contoh: "6281234567890" (awali 62, tanpa + dan tanpa 0)
  email:"",     // contoh: "sales@cahayaterang.co.id"
  jam:"Senin–Sabtu, 08.00–16.00 WIB"
};

const P=[
 {k:"Besi & Baja",n:"Besi beton ulir",d:"Berbagai diameter untuk tulangan kolom, balok dan pelat lantai."},
 {k:"Besi & Baja",n:"Besi beton polos",d:"Ukuran lengkap untuk sengkang dan tulangan ringan."},
 {k:"Besi & Baja",n:"Besi CNP",d:"Profil C untuk rangka atap, gording dan kanopi."},
 {k:"Besi & Baja",n:"Besi UNP",d:"Kanal U untuk rangka struktur dan dudukan mesin."},
 {k:"Besi & Baja",n:"Besi H-beam",d:"Profil H untuk kolom dan balok baja bangunan."},
 {k:"Besi & Baja",n:"Besi siku",d:"Berbagai ukuran untuk rangka, rak dan bracing."},
 {k:"Pipa",n:"Pipa kotak (hollow)",d:"Untuk pagar, teralis, rangka plafon dan furnitur."},
 {k:"Pipa",n:"Pipa bulat",d:"Pipa hitam untuk konstruksi dan railing."},
 {k:"Pipa",n:"Pipa galvanis",d:"Lapisan seng tahan karat untuk instalasi luar ruang."},
 {k:"Plat",n:"Plat hitam",d:"Plat lembaran untuk fabrikasi, dudukan dan base plate."},
 {k:"Plat",n:"Plat bordes",d:"Permukaan bermotif anti selip untuk lantai dan tangga."},
 {k:"Plat",n:"Plat strip (flat bar)",d:"Batang pipih untuk pagar, klem dan penguat."},
 {k:"Plat",n:"Ornamen stainless steel",d:"Aksesoris stainless untuk pagar dan dekorasi."},
 {k:"Grating & Mesh",n:"Steel grating galvanis",d:"Penutup saluran, lantai kerja dan catwalk, lengkap dengan klem."},
 {k:"Grating & Mesh",n:"Wiremesh baja SNI",d:"Lembaran dan gulungan untuk lantai kerja dan jalan beton."},
 {k:"Grating & Mesh",n:"Expanded metal (jaring orba)",d:"Untuk pagar, pelindung mesin dan lantai kerja."},
 {k:"Atap & Lainnya",n:"Atap UPVC Dr. Shield",d:"Atap UPVC untuk rumah, gudang dan kanopi."},
 {k:"Atap & Lainnya",n:"Atap Kencana",d:"Pilihan atap untuk bangunan rumah dan usaha."},
 {k:"Atap & Lainnya",n:"Tiang PJU galvanis",d:"Tiang penerangan jalan umum, bisa custom tinggi dan lengan."},
 {k:"Atap & Lainnya",n:"Kawat las",d:"Elektroda las berbagai ukuran untuk bengkel dan proyek."}
];
const PRODUCT_IMAGES={
  "Besi beton ulir":"beton-ulir.jpg",
  "Besi beton polos":"beton-polos.jpg",
  "Besi CNP":"cnp-125.jpg",
  "Besi UNP":"unp-120.jpg",
  "Besi H-beam":"h-beam.jpg",
  "Besi siku":"besi-siku.jpg",
  "Pipa kotak (hollow)":"hollow-30x30.jpg",
  "Pipa bulat":"pipa-bulat.jpg",
  "Pipa galvanis":"pipa-galvanis.jpg",
  "Plat hitam":"plat-hitam.jpg",
  "Plat bordes":"plat-bordes.jpg",
  "Plat strip (flat bar)":"flat-bar.jpg",
  "Ornamen stainless steel":"plat-stainless.jpg",
  "Steel grating galvanis":"steel-grating.jpg",
  "Wiremesh baja SNI":"wiremesh.jpg",
  "Expanded metal (jaring orba)":"expanded-metal.jpg",
  "Atap UPVC Dr. Shield":"atap-upvc.jpg",
  "Atap Kencana":"atap-kencana.jpg",
  "Tiang PJU galvanis":"tiang-pju.jpg",
  "Kawat las":"kawat-las.jpg"
};
const imageFor=p=>`assets/products/${PRODUCT_IMAGES[p.n]||"hollow-30x30.jpg"}`;

const S=[
 ["Roll plat besi","Plat dibentuk lengkung atau silinder untuk tangki, cerobong dan saluran.","M4 28Q28 -4 52 28"],
 ["Roll pipa besi","Pipa dan hollow dilengkungkan untuk kanopi, kubah dan rangka lengkung.","M4 28Q28 2 52 28"],
 ["Roll tiang PJU","Lengan tiang PJU dibentuk sesuai desain dan sudut yang diminta.","M12 30V12q0-8 10-8h26"],
 ["Bending tekuk","Plat ditekuk presisi menjadi siku, kanal atau bentuk khusus.","M8 4v24h40"]
];
const F=[
 ["Apakah bisa membeli dalam jumlah kecil?","Bisa. Kami melayani pembelian eceran per batang atau per lembar, sampai pesanan partai besar untuk proyek."],
 ["Bagaimana cara mengetahui harga terbaru?","Harga besi berubah mengikuti pasar. Kirim daftar kebutuhan lewat formulir atau WhatsApp, kami balas dengan harga dan stok terbaru."],
 ["Apakah melayani pengiriman?","Ya, material bisa diantar ke lokasi proyek di Jombang dan kota sekitar di Jawa Timur, atau diambil langsung di gudang."],
 ["Bisakah material dipotong atau dibentuk sesuai ukuran?","Bisa. Kami menyediakan jasa potong, roll dan bending untuk plat, pipa, holo, siku dan besi AS sesuai gambar kerja."],
 ["Apa yang perlu disiapkan untuk minta penawaran?","Cukup jenis material, ukuran atau ketebalan, dan jumlah. Foto gambar kerja juga bisa dikirim."]
];

const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const waLink=t=>KONTAK.wa?`https://wa.me/${KONTAK.wa}?text=${encodeURIComponent(t)}`:"#kontak";
const cats=["Semua",...new Set(P.map(p=>p.k))];
let cur="Semua",all=false;

const tabs=document.getElementById("tabs"),grid=document.getElementById("grid"),more=document.getElementById("more");
more.addEventListener("click",()=>{all=true;drawGrid();});
const drawTabs=()=>{tabs.innerHTML=cats.map(c=>`<button type="button" role="tab" aria-selected="${c===cur}" data-c="${esc(c)}" class="flex-none h-11 px-5 rounded-full text-sm font-semibold transition ${c===cur?"g-red text-white shadow-soft":"bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-brand-300"}">${esc(c)}</button>`).join("");};
const drawGrid=()=>{
  const full=P.filter(p=>cur==="Semua"||p.k===cur);
  const list=all?full:full.slice(0,9);
  more.hidden=full.length<=9||all;
  grid.innerHTML=list.map(p=>`<article class="group rounded-3xl bg-white ring-1 ring-slate-100 hover:ring-brand-200 hover:-translate-y-1 hover:shadow-soft transition overflow-hidden flex flex-col">
    <div class="relative aspect-[16/10] bg-slate-100 overflow-hidden"><img src="${imageFor(p)}" alt="${esc(p.n)} CV Cahaya Terang" loading="lazy" class="w-full h-full object-cover transition duration-500 group-hover:scale-105"><span class="absolute top-3 left-3 rounded-full bg-white/90 text-slate-700 px-3 py-1 text-xs font-semibold">${esc(p.k)}</span></div>
    <div class="p-5 flex flex-col flex-1"><h3 class="text-lg font-bold">${esc(p.n)}</h3>
    <p class="mt-1 text-[15px] text-slate-600 flex-1">${esc(p.d)}</p>
    <a href="${esc(waLink("Halo CV Cahaya Terang, saya ingin tanya stok dan harga "+p.n+"."))}" class="mt-5 inline-flex items-center gap-2 font-semibold text-brand-600 group-hover:text-brand-700">Tanya stok &amp; harga
      <svg viewBox="0 0 24 24" class="w-4 h-4 transition group-hover:translate-x-1" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></div>
  </article>`).join("");
};
tabs.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;cur=b.dataset.c;all=false;drawTabs();drawGrid();});
drawTabs();drawGrid();

document.getElementById("svc").innerHTML=S.map(([n,d,path])=>`<div class="reveal rounded-3xl bg-slate-50 p-6 hover:bg-brand-50 transition">
  <span class="grid place-items-center w-14 h-14 rounded-2xl bg-white shadow-sm"><svg viewBox="0 0 56 32" class="w-9 h-6" fill="none" stroke="#e60000" stroke-width="4" stroke-linecap="round"><path d="${path}"/></svg></span>
  <h3 class="mt-4 font-bold text-lg">${esc(n)}</h3><p class="mt-1 text-[15px] text-slate-600">${esc(d)}</p></div>`).join("");

document.getElementById("faqList").innerHTML=F.map(([q,a],i)=>`<details class="reveal group rounded-2xl bg-slate-50 open:bg-brand-50 transition" ${i===0?"open":""}>
  <summary class="flex items-center justify-between gap-4 cursor-pointer p-5 font-semibold min-h-[56px]">${esc(q)}<svg viewBox="0 0 24 24" class="chev w-5 h-5 flex-none transition" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg></summary>
  <p class="px-5 pb-5 -mt-1 text-slate-600">${esc(a)}</p></details>`).join("");

const kat=document.getElementById("kat");
kat.innerHTML=[...cats.slice(1),"Jasa roll / bending","Lainnya"].map(c=>`<option>${esc(c)}</option>`).join("");
document.getElementById("waText").textContent=KONTAK.wa?("+"+KONTAK.wa):"Nomor belum diisi";
document.getElementById("mailText").textContent=KONTAK.email||"Email belum diisi";
document.getElementById("hoursText").textContent=KONTAK.jam;
document.getElementById("yr").textContent=new Date().getFullYear();
const wf=document.getElementById("waFloat");wf.href=waLink("Halo CV Cahaya Terang, saya ingin bertanya tentang produk besi.");

const mb=document.getElementById("menuBtn"),mm=document.getElementById("mobileMenu");
mb.addEventListener("click",()=>{const o=mm.classList.toggle("hidden");mb.setAttribute("aria-expanded",String(!o));});
mm.addEventListener("click",e=>{if(e.target.closest("a")){mm.classList.add("hidden");mb.setAttribute("aria-expanded","false");}});

document.getElementById("f").addEventListener("submit",e=>{
  e.preventDefault();
  const nm=document.getElementById("nm").value.trim(),out=document.getElementById("out");
  if(!nm){out.textContent="Isi nama Anda terlebih dahulu.";document.getElementById("nm").focus();return;}
  const kota=document.getElementById("kota").value.trim();
  const msg=`Halo CV Cahaya Terang, saya ${nm}${kota?" dari "+kota:""}.\nKategori: ${kat.value}\nKebutuhan: ${document.getElementById("det").value||"-"}\nMohon info harga dan stok. Terima kasih.`;
  if(!KONTAK.wa){out.textContent="Nomor WhatsApp toko belum diisi, jadi pesan belum bisa dibuka.";return;}
  out.textContent="Membuka WhatsApp… pesan Anda sudah tertulis, tinggal tekan kirim.";
  location.href=waLink(msg);
});

const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target);}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
}
