const app = document.getElementById("app");
const breadcrumb = document.getElementById("breadcrumb");

let koclukSinifId = null;
let yaziliSinifId = null;
let yaziliOturum = null;

function setBreadcrumb(parts) {
  breadcrumb.innerHTML = parts
    .map((p, i) => {
      const isLast = i === parts.length - 1;
      const content = p.hash ? `<a href="${p.hash}">${p.ad}</a>` : p.ad;
      const sep = isLast ? "" : `<span class="sep">/</span>`;
      return content + sep;
    })
    .join("");
}

function kacir(metin) {
  return String(metin)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ---------- Almanca zorluk seçimi ----------
const ALMANCA_ZORLUK_ANAHTARI = "almancaZorluk_v1";
const ALMANCA_ZORLUKLARI = ["kolay", "orta", "zor"];

function almancaZorlukOku() {
  try {
    const kayit = localStorage.getItem(ALMANCA_ZORLUK_ANAHTARI);
    return ALMANCA_ZORLUKLARI.includes(kayit) ? kayit : "kolay";
  } catch (e) {
    return "kolay";
  }
}

function almancaZorlukYaz(zorluk) {
  try {
    localStorage.setItem(ALMANCA_ZORLUK_ANAHTARI, zorluk);
  } catch (e) {
    // depolama kapalıysa seçim sadece bu sayfada geçerli olur
  }
}

function zorlukParametresiEkle(href, zorluk) {
  const temiz = href.replace(/([?&])zorluk=[^&]*/g, "$1").replace(/[?&]$/, "");
  const ayrac = temiz.includes("?") ? "&" : "?";
  return `${temiz}${ayrac}zorluk=${encodeURIComponent(zorluk)}`;
}

function sinifDeposuHTML() {
  return `
    <section class="sinif-yonetim">
      <div class="sy-baslik">
        <h2>👥 Sınıflarım &amp; Öğrenciler</h2>
        <button class="btn-mini btn-ekle" id="btnSinifEkle">+ Sınıf Ekle</button>
      </div>
      <p class="sy-aciklama">Sınıf adını yaz, ardından öğrenci isimlerini tek tek ekle (isim yazıp Enter'a bas). Oyun sayfalarındaki "Öğrenci Seç" butonu aktif sınıftan rastgele öğrenci seçer.</p>
      <div class="sy-liste" id="syListe"></div>
    </section>`;
}

function syKartHTML(s, aktifId) {
  const aktif = s.id === aktifId;
  const cipler = s.ogrenciler.length
    ? s.ogrenciler
        .map(
          (o, i) =>
            `<span class="sy-cip">${kacir(o)}<button type="button" class="sy-cip-sil" data-ogrenci-sil="${s.id}:${i}" title="Öğrenciyi sil">×</button></span>`
        )
        .join("")
    : `<span class="sy-bos">Henüz öğrenci yok — aşağıdaki alana isim yazıp Enter'a bas.</span>`;
  return `
    <div class="sy-kart ${aktif ? "aktif" : ""}">
      <div class="sy-kart-baslik">
        <h3>${kacir(s.ad)} <span class="sy-sayi">${s.ogrenciler.length} öğrenci</span></h3>
        <div class="sy-kart-aksiyon">
          ${
            aktif
              ? `<span class="sy-aktif-etiket">AKTİF</span>`
              : `<button type="button" class="btn-mini" data-aktif="${s.id}">Aktif Yap</button>`
          }
          <button type="button" class="btn-mini btn-sil" data-sil="${s.id}" title="Sınıfı sil">🗑</button>
        </div>
      </div>
      <input type="text" class="sy-input" data-ogrenci-input="${s.id}" placeholder="Öğrenci adı yaz, Enter'a bas" autocomplete="off" />
      <div class="sy-ogrenciler">${cipler}</div>
    </div>`;
}

function syCiz(odakId) {
  const kutu = document.getElementById("syListe");
  if (!kutu || typeof SinifDeposu === "undefined") return;
  const liste = SinifDeposu.liste();
  const aktif = SinifDeposu.aktif();
  if (!liste.length) {
    kutu.innerHTML = `<div class="sy-bos-durum">Henüz sınıf eklenmedi. Yukarıdaki <b>+ Sınıf Ekle</b> ile başla.</div>`;
    return;
  }
  kutu.innerHTML = liste.map((s) => syKartHTML(s, aktif ? aktif.id : null)).join("");
  if (odakId) {
    const inp = kutu.querySelector(`[data-ogrenci-input="${odakId}"]`);
    if (inp) inp.focus();
  }
}

function sinifDeposuBagla() {
  if (typeof SinifDeposu === "undefined") return;
  const ekleBtn = document.getElementById("btnSinifEkle");
  const kutu = document.getElementById("syListe");
  if (!ekleBtn || !kutu) return;

  ekleBtn.onclick = () => {
    const ad = prompt("Sınıfın adını yaz (örn. 5-A):");
    if (ad && ad.trim()) {
      SinifDeposu.ekle(ad.trim());
      syCiz();
    }
  };

  kutu.addEventListener("click", (e) => {
    const aktifBtn = e.target.closest("[data-aktif]");
    if (ekleBtn && aktifBtn) {
      SinifDeposu.aktifYap(aktifBtn.dataset.aktif);
      syCiz();
      return;
    }
    const silBtn = e.target.closest("[data-sil]");
    if (silBtn) {
      if (confirm("Bu sınıf ve öğrencileri silinsin mi?")) {
        SinifDeposu.sil(silBtn.dataset.sil);
        syCiz();
      }
      return;
    }
    const osBtn = e.target.closest("[data-ogrenci-sil]");
    if (osBtn) {
      const parcalar = osBtn.dataset.ogrenciSil.split(":");
      SinifDeposu.ogrenciSil(parcalar[0], parseInt(parcalar[1], 10));
      syCiz();
      return;
    }
  });

  kutu.addEventListener("keydown", (e) => {
    const inp = e.target.closest("[data-ogrenci-input]");
    if (!inp) return;
    if (e.key === "Enter") {
      e.preventDefault();
      const id = inp.dataset.ogrenciInput;
      const ad = inp.value.trim();
      if (ad) {
        SinifDeposu.ogrenciEkle(id, ad);
        inp.value = "";
        syCiz(id);
      }
    }
  });

  syCiz();
}

// ---------- Koçluk merkezi ----------
function koclukBugun() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function koclukSayi(deger) {
  const n = Number(deger);
  if (!Number.isFinite(n)) return "—";
  return n.toFixed(1).replace(/\.0$/, "");
}

function koclukNotAlaniCiz() {
  const kutu = document.getElementById("notlarGrid");
  if (!kutu || typeof Kocluk === "undefined") return;
  kutu.innerHTML = Kocluk.dersler(koclukSinifId)
    .map(
      (d) => `
      <label class="not-kutu">
        <span class="not-ders">${d.ikon || "📘"} ${kacir(d.ad)}</span>
        <input type="number" min="0" max="100" step="1" inputmode="numeric" data-not="${kacir(d.slug)}"
          placeholder="0–100" aria-label="${kacir(d.ad)} notu" />
      </label>`
    )
    .join("");
}

function koclukCiz() {
  if (typeof Kocluk === "undefined") return;
  const sec = document.getElementById("koclukSinif");
  if (!sec) return;
  sec.value = String(koclukSinifId);

  const sinavlar = Kocluk.sinavlariAl(koclukSinifId);
  const genel = Kocluk.genelOrtalama(koclukSinifId);
  const sev = genel === null ? null : Kocluk.seviye(genel);
  const dersSayisi = Kocluk.dersOrtalamalari(koclukSinifId).length;

  document.getElementById("koclukOzet").innerHTML = `
    <div class="ozet-kart">
      <span class="ozet-etiket">Genel ortalama</span>
      <strong class="ozet-deger" ${sev ? `style="color:${sev.renk}"` : ""}>${genel === null ? "—" : koclukSayi(genel)}</strong>
      <span class="ozet-alt">${sev ? sev.ad : "Veri yok"}</span>
    </div>
    <div class="ozet-kart">
      <span class="ozet-etiket">Girilen sınav</span>
      <strong class="ozet-deger">${sinavlar.length}</strong>
      <span class="ozet-alt">kayıt</span>
    </div>
    <div class="ozet-kart">
      <span class="ozet-etiket">Değerlendirilen ders</span>
      <strong class="ozet-deger">${dersSayisi}</strong>
      <span class="ozet-alt">ders</span>
    </div>`;

  const liste = document.getElementById("sinavListe");
  if (!sinavlar.length) {
    liste.innerHTML = `<p class="kocluk-bos">Henüz sınav eklenmedi. Soldaki formdan ilk sınavını gir.</p>`;
  } else {
    const dersler = Kocluk.dersler(koclukSinifId);
    liste.innerHTML = sinavlar
      .slice()
      .reverse()
      .map((s) => {
        const ort = Kocluk.sinavOrtalamesi(s);
        const notlar = Object.keys(s.notlar || {})
          .map((slug) => {
            const ders = dersler.find((d) => d.slug === slug);
            return `<span class="sinav-not"><b>${kacir(ders ? ders.ad : slug)}</b> ${koclukSayi(s.notlar[slug])}</span>`;
          })
          .join("");
        return `
          <article class="sinav-kart">
            <div class="sinav-baslik">
              <div>
                <strong>${kacir(s.ad)}</strong>
                <span class="sinav-tarih">${s.tarih ? kacir(s.tarih) : "Tarih yok"}</span>
              </div>
              <div class="sinav-sag">
                <span class="sinav-ort">${koclukSayi(ort)} <small>ort.</small></span>
                <button type="button" class="btn-mini btn-sil" data-sinav-sil="${kacir(s.id)}" title="Sınavı sil">🗑</button>
              </div>
            </div>
            <div class="sinav-notlar">${notlar}</div>
          </article>`;
      })
      .join("");
  }

  const sonuc = Kocluk.oneriler(koclukSinifId);
  const onerilerEl = document.getElementById("oneriler");
  if (!sonuc.maddeler.length) {
    onerilerEl.innerHTML = `<div class="oneri-genel"><p>${sonuc.genelMesaj}</p></div>`;
    return;
  }
  onerilerEl.innerHTML = `
    <div class="oneri-genel"><p>${sonuc.genelMesaj}</p></div>
    <div class="oneri-listesi">
      ${sonuc.maddeler
        .map(
          (m) => `
        <article class="oneri-kart ${m.seviye.anahtar}">
          <div class="oneri-ust">
            <span class="oneri-ders">${m.ikon} ${kacir(m.ad)}</span>
            <span class="oneri-puan" style="color:${m.seviye.renk}">${koclukSayi(m.ortalama)}</span>
            <span class="oneri-seviye" style="border-color:${m.seviye.renk};color:${m.seviye.renk}">${m.seviye.ad}</span>
          </div>
          <p>${kacir(m.metin)}</p>
        </article>`
        )
        .join("")}
    </div>`;
}

function koclukBagla() {
  if (typeof Kocluk === "undefined") return;
  const sec = document.getElementById("koclukSinif");
  const form = document.getElementById("koclukForm");
  const grid = document.getElementById("notlarGrid");
  const hata = document.getElementById("koclukFormHata");
  if (!sec || !form || !grid) return;

  sec.value = String(koclukSinifId);
  koclukNotAlaniCiz();
  koclukCiz();

  sec.onchange = () => {
    koclukSinifId = parseInt(sec.value, 10);
    koclukNotAlaniCiz();
    koclukCiz();
    hata.textContent = "";
  };

  form.onsubmit = (e) => {
    e.preventDefault();
    hata.textContent = "";
    const notlar = {};
    grid.querySelectorAll("[data-not]").forEach((inp) => {
      if (inp.value.trim() !== "") notlar[inp.dataset.not] = Number(inp.value);
    });
    const degerler = Object.values(notlar);
    if (!degerler.length) {
      hata.textContent = "En az bir derse not gir.";
      return;
    }
    if (degerler.some((n) => !Number.isFinite(n) || n < 0 || n > 100)) {
      hata.textContent = "Notlar 0 ile 100 arasında olmalı.";
      return;
    }
    const kayit = Kocluk.ekle(koclukSinifId, {
      ad: document.getElementById("sinavAd").value,
      tarih: document.getElementById("sinavTarih").value,
      notlar: notlar,
    });
    if (!kayit) {
      hata.textContent = "Sınav kaydedilemedi, tekrar dene.";
      return;
    }
    form.reset();
    document.getElementById("sinavTarih").value = koclukBugun();
    koclukCiz();
  };

  document.getElementById("btnFormTemizle").onclick = () => {
    form.reset();
    document.getElementById("sinavTarih").value = koclukBugun();
    hata.textContent = "";
  };

  document.getElementById("btnYeniSinav").onclick = () => {
    document.getElementById("sinavAd").focus();
    grid.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  document.getElementById("btnTumunuSil").onclick = () => {
    if (!Kocluk.sinavlariAl(koclukSinifId).length) return;
    if (confirm("Bu sınıfa ait tüm sınav kayıtları silinsin mi?")) {
      Kocluk.temizle(koclukSinifId);
      hata.textContent = "";
      koclukCiz();
    }
  };

  document.getElementById("sinavListe").onclick = (e) => {
    const btn = e.target.closest("[data-sinav-sil]");
    if (!btn) return;
    if (confirm("Bu sınav kaydı silinsin mi?")) {
      Kocluk.sil(koclukSinifId, btn.dataset.sinavSil);
      hata.textContent = "";
      koclukCiz();
    }
  };
}

function renderKocluk() {
  setBreadcrumb([
    { ad: "Ana Sayfa", hash: "#/" },
    { ad: "Koçluk Merkezi" },
  ]);
  document.title = "Koçluk Merkezi";

  if (koclukSinifId === null || !SINIFLAR.some((s) => String(s.id) === String(koclukSinifId))) {
    koclukSinifId = SINIFLAR.length ? SINIFLAR[0].id : 5;
  }

  app.innerHTML = `
    <a class="back-link" href="#/">← Ana Sayfa</a>
    <h1 class="page-title">📈 Koçluk Merkezi</h1>
    <p class="page-sub">Sınıfını seç, sınav sonuçlarını gir; ortalamanı ve sana özel çalışma önerilerini gör.</p>
    <section class="kocluk-panel">
      <div class="kocluk-ust">
        <label class="kocluk-secim">
          <span>Sınıf</span>
          <select id="koclukSinif">
            ${SINIFLAR.map((s) => `<option value="${s.id}">${s.ikon} ${kacir(s.ad)}</option>`).join("")}
          </select>
        </label>
        <button type="button" class="btn-mini btn-ekle" id="btnYeniSinav">+ Yeni Sınav</button>
        <a class="btn-mini" href="#/yazili">📝 Yazılı Çalışma</a>
        <button type="button" class="btn-mini btn-sil" id="btnTumunuSil">🗑 Kayıtları Temizle</button>
      </div>
      <div class="kocluk-ozet" id="koclukOzet"></div>
      <div class="kocluk-grid">
        <section class="kocluk-form-kutu">
          <h2>✍️ Sınav Notu Gir</h2>
          <p class="kocluk-ipucu">Boş bıraktığın dersler ortalamaya katılmaz. Notlar 0–100 arasında olmalı.</p>
          <form id="koclukForm">
            <div class="form-satir">
              <label>Sınav adı
                <input type="text" id="sinavAd" maxlength="60" placeholder="Örn. 1. Sınav" autocomplete="off" />
              </label>
              <label>Tarih
                <input type="date" id="sinavTarih" value="${koclukBugun()}" />
              </label>
            </div>
            <div class="notlar-grid" id="notlarGrid"></div>
            <p class="form-hata" id="koclukFormHata" role="alert"></p>
            <div class="form-aksiyon">
              <button type="submit" class="btn-kaydet">💾 Kaydet</button>
              <button type="button" class="btn-mini" id="btnFormTemizle">Temizle</button>
            </div>
          </form>
        </section>
        <section class="kocluk-sonuc">
          <h2>📋 Sınavlar</h2>
          <div class="sinav-liste" id="sinavListe"></div>
          <h2 class="oneri-baslik">💡 Çalışma Önerileri</h2>
          <div class="oneri-alani" id="oneriler"></div>
        </section>
      </div>
    </section>`;
  koclukBagla();
}

// ---------- Yazılı çalışma ----------
function yaziliDersBilgisi(sinifId, dersSlug) {
  const sinif = getSinif(Number(sinifId));
  if (!sinif) return null;
  const ders = sinif.dersler.find((d) => d.slug === dersSlug);
  return ders ? { sinif, ders } : null;
}

function yaziliOturumYeni(sinifId, dersSlug) {
  return {
    sinifId: Number(sinifId),
    dersSlug: dersSlug,
    indeks: 0,
    acik: false,
    isaretlendi: false,
    sonIsaret: "",
    dogru: 0,
    yanlis: 0,
    bitti: false,
    cevap: "",
  };
}

function yaziliIlerle() {
  const o = yaziliOturum;
  if (!o || typeof Yazili === "undefined") return;
  const toplam = Yazili.sorulariAl(o.sinifId, o.dersSlug).length;
  if (o.indeks >= toplam - 1) {
    o.bitti = true;
  } else {
    o.indeks += 1;
    o.acik = false;
    o.isaretlendi = false;
    o.sonIsaret = "";
    o.cevap = "";
  }
  renderYaziliDers(o.sinifId, o.dersSlug);
}

function yaziliBagla() {
  const o = yaziliOturum;
  if (!o) return;

  const cozumBtn = document.getElementById("btnCozumGoster");
  if (cozumBtn) {
    cozumBtn.onclick = () => {
      const cevap = document.getElementById("yaziliCevap");
      if (cevap) o.cevap = cevap.value;
      o.acik = true;
      renderYaziliDers(o.sinifId, o.dersSlug);
    };
  }

  const dogruBtn = document.getElementById("btnDogru");
  if (dogruBtn) {
    dogruBtn.onclick = () => {
      o.dogru += 1;
      o.isaretlendi = true;
      o.sonIsaret = "dogru";
      renderYaziliDers(o.sinifId, o.dersSlug);
    };
  }

  const yanlisBtn = document.getElementById("btnYanlis");
  if (yanlisBtn) {
    yanlisBtn.onclick = () => {
      o.yanlis += 1;
      o.isaretlendi = true;
      o.sonIsaret = "yanlis";
      renderYaziliDers(o.sinifId, o.dersSlug);
    };
  }

  const atlaBtn = document.getElementById("btnYaziliAtla");
  if (atlaBtn) atlaBtn.onclick = yaziliIlerle;

  const sonrakiBtn = document.getElementById("btnSonraki");
  if (sonrakiBtn) sonrakiBtn.onclick = yaziliIlerle;

  const tekrarBtn = document.getElementById("btnYaziliTekrar");
  if (tekrarBtn) {
    tekrarBtn.onclick = () => {
      yaziliOturum = yaziliOturumYeni(o.sinifId, o.dersSlug);
      renderYaziliDers(o.sinifId, o.dersSlug);
    };
  }
}

function renderYazili() {
  if (typeof Yazili === "undefined") return renderAnaSayfa();
  setBreadcrumb([
    { ad: "Ana Sayfa", hash: "#/" },
    { ad: "Yazılı Çalışma" },
  ]);
  document.title = "Yazılı Çalışma";

  if (yaziliSinifId === null || !SINIFLAR.some((s) => String(s.id) === String(yaziliSinifId))) {
    yaziliSinifId = SINIFLAR.length ? SINIFLAR[0].id : 5;
  }

  const kartlar = Yazili.dersler(yaziliSinifId)
    .map((slug) => {
      const bilgi = yaziliDersBilgisi(yaziliSinifId, slug);
      const ders = bilgi ? bilgi.ders : null;
      return `
        <a class="card class-${yaziliSinifId} yazili-ders-kart" href="#/yazili/${yaziliSinifId}/${slug}">
          <span class="icon">${ders ? ders.ikon : "📘"}</span>
          <h2>${kacir(ders ? ders.ad : slug)}</h2>
          <p>Açık uçlu örnek sorular ve açıklamalı çözümlerle yazılıya hazırlan.</p>
          <span class="badge">${Yazili.soruSayisi(yaziliSinifId, slug)} soru · Çözümlü</span>
        </a>`;
    })
    .join("");

  app.innerHTML = `
    <a class="back-link" href="#/">← Ana Sayfa</a>
    <h1 class="page-title">📝 Yazılı Çalışma</h1>
    <p class="page-sub">Sınıfını ve dersini seç. Soruyu oku, cevabını düşünüp yaz; ardından çözümü gör ve kendini değerlendir.</p>
    <section class="kocluk-panel yazili-panel">
      <div class="kocluk-ust">
        <label class="kocluk-secim">
          <span>Sınıf</span>
          <select id="yaziliSinif">
            ${SINIFLAR.map((s) => `<option value="${s.id}"${String(s.id) === String(yaziliSinifId) ? " selected" : ""}>${s.ikon} ${kacir(s.ad)}</option>`).join("")}
          </select>
        </label>
        <a class="btn-mini" href="#/kocluk">📈 Koçluk Merkezi</a>
      </div>
      <p class="yazili-bilgi">Her soru açık uçludur. Cevabını yazman zorunlu değildir; önce düşün, sonra <b>Çözümü Göster</b> ile doğru cevabı ve açıklamasını gör.</p>
      <div class="grid">${kartlar}</div>
    </section>`;

  document.getElementById("yaziliSinif").onchange = (e) => {
    yaziliSinifId = parseInt(e.target.value, 10);
    renderYazili();
  };
}

function renderYaziliDers(sinifId, dersSlug) {
  if (typeof Yazili === "undefined") return renderAnaSayfa();
  const bilgi = yaziliDersBilgisi(sinifId, dersSlug);
  const sorular = Yazili.sorulariAl(sinifId, dersSlug);
  if (!bilgi || !sorular.length) return renderYazili();

  yaziliSinifId = Number(sinifId);
  if (
    !yaziliOturum ||
    Number(yaziliOturum.sinifId) !== yaziliSinifId ||
    yaziliOturum.dersSlug !== dersSlug
  ) {
    yaziliOturum = yaziliOturumYeni(sinifId, dersSlug);
  }

  const o = yaziliOturum;
  const toplam = sorular.length;
  const soru = sorular[o.indeks];

  setBreadcrumb([
    { ad: "Ana Sayfa", hash: "#/" },
    { ad: "Yazılı Çalışma", hash: "#/yazili" },
    { ad: bilgi.ders.ad },
  ]);
  document.title = `${bilgi.ders.ad} — Yazılı Çalışma`;

  let icerik;
  if (o.bitti) {
    const degerlendirilen = o.dogru + o.yanlis;
    const basari = degerlendirilen ? Math.round((o.dogru / degerlendirilen) * 100) : null;
    const mesaj =
      basari === null
        ? "Soruları tamamladın. Kendini değerlendirmek için çözümleri gözden geçirebilirsin."
        : basari >= 80
          ? "Harika! Konuya hâkimsin. Az bildiğin soruların çözümlerini tekrar oku."
          : basari >= 50
            ? "İyi gidiyorsun. Yanlış bildiğin soruların çözümlerini bir kez daha çalış."
            : "Bu konuyu tekrar etmelisin. Çözümleri dikkatle oku, sonra yeniden dene.";
    icerik = `
      <div class="yazili-sonuc-kart">
        <div class="yazili-sonuc-ikon">🎉</div>
        <h2>Çalışma tamamlandı!</h2>
        <p>${kacir(bilgi.ders.ad)} · ${kacir(bilgi.sinif.ad)} · ${toplam} soru</p>
        <div class="yazili-sonuc-istatistik">
          <div class="ozet-kart"><span class="ozet-etiket">Doğru bildin</span><strong class="ozet-deger" style="color:#22c55e">${o.dogru}</strong></div>
          <div class="ozet-kart"><span class="ozet-etiket">Yanlış bildin</span><strong class="ozet-deger" style="color:#ef4444">${o.yanlis}</strong></div>
          <div class="ozet-kart"><span class="ozet-etiket">Başarı</span><strong class="ozet-deger">${basari === null ? "—" : basari + "%"}</strong></div>
        </div>
        <p class="yazili-sonuc-not">${mesaj}</p>
        <div class="form-aksiyon">
          <button type="button" class="btn-kaydet" id="btnYaziliTekrar">↺ Tekrar Çöz</button>
          <a class="btn-mini" href="#/yazili">Ders Seç</a>
        </div>
      </div>`;
  } else {
    const yuzde = Math.round((o.indeks / toplam) * 100);
    icerik = `
      <div class="yazili-ilerleme" aria-label="İlerleme">
        <div class="yazili-ilerleme-dolgu" style="width:${yuzde}%"></div>
      </div>
      <div class="yazili-soru-kart">
        <div class="yazili-soru-ust">
          <span class="yazili-sayac">Soru ${o.indeks + 1} / ${toplam}</span>
          <span class="yazili-unite">${kacir(soru.unite)}</span>
        </div>
        <p class="yazili-soru-metin">${kacir(soru.s)}</p>
        <label class="yazili-cevap-etiket" for="yaziliCevap">Cevabını yaz (isteğe bağlı)</label>
        <textarea id="yaziliCevap" class="yazili-cevap" rows="5" placeholder="Önce sen düşün, cevabını buraya yaz...">${kacir(o.cevap)}</textarea>
        <div class="yazili-aksiyon">
          <button type="button" class="btn-kaydet" id="btnCozumGoster">👁 Çözümü Göster</button>
          <button type="button" class="btn-mini" id="btnYaziliAtla">Atla →</button>
        </div>
        ${
          o.acik
            ? `<div class="yazili-cozum-alani">
                <div class="yazili-dogru-cevap"><strong>Doğru cevap:</strong> ${kacir(soru.c)}</div>
                <div class="yazili-cozum"><strong>Çözüm:</strong> ${kacir(soru.cozum)}</div>
                <div class="yazili-oz-degerlendirme">
                  <p>Cevabın doğru muydu?</p>
                  ${
                    o.isaretlendi
                      ? `<span class="yazili-isaret ${o.sonIsaret === "dogru" ? "olumlu" : "olumsuz"}">${
                          o.sonIsaret === "dogru" ? "✅ Doğru bildin" : "❌ Yanlış bildin"
                        }</span>`
                      : `<div class="yazili-aksiyon">
                          <button type="button" class="btn-mini yazili-dogru" id="btnDogru">✅ Doğru bildim</button>
                          <button type="button" class="btn-mini yazili-yanlis" id="btnYanlis">❌ Yanlış bildim</button>
                        </div>`
                  }
                </div>
              </div>`
            : ""
        }
      </div>
      ${
        o.acik
          ? `<div class="yazili-alt-aksiyon">
              <button type="button" class="btn-kaydet" id="btnSonraki">${o.indeks === toplam - 1 ? "✅ Çalışmayı Bitir" : "Sonraki Soru →"}</button>
            </div>`
          : ""
      }`;
  }

  app.innerHTML = `
    <a class="back-link" href="#/yazili">← Ders Seç</a>
    <h1 class="page-title">${bilgi.ders.ikon} ${kacir(bilgi.ders.ad)} — Yazılı Çalışma</h1>
    <p class="page-sub">${kacir(bilgi.sinif.ad)} · Açık uçlu örnek sorular ve çözümleri</p>
    ${icerik}`;
  yaziliBagla();
}

function renderAnaSayfa() {
  setBreadcrumb([{ ad: "Ana Sayfa" }]);
  document.title = SITE.baslik;
  app.innerHTML = `
    <h1 class="page-title">${SITE.baslik}</h1>
    <p class="page-sub">${SITE.aciklama}</p>
    <section class="ana-oyunlar">
      <div class="bolum-baslik">
        <h2>🎮 Sınıf Seçmeden Oyna</h2>
        <p>Hemen başlayabileceğin tek oyunculu oyunlar.</p>
      </div>
      <div class="grid">
        <a class="card wordle-kart" href="oyunlar/wordle.html">
          <span class="icon">🟩</span>
          <div class="subject-tag">İngilizce · Kelime Oyunu</div>
          <h2>Wordle <span class="yeni-etiket">YENİ</span></h2>
          <p>4, 5 veya 6 harfli İngilizce kelimeyi 6 denemede bul. Yeşil doğru yeri, sarı yanlış yeri, gri olmayan harfi gösterir.</p>
          <span class="badge">Tek oyunculu · Taslak</span>
        </a>
      </div>
    </section>
    <section class="ana-araclar">
      <div class="bolum-baslik">
        <h2>📈 Koçluk ve Yazılı Çalışma</h2>
        <p>Sınav sonuçlarını gir, ortalamanı gör; örnek sorular ve çözümlerle yazılıya hazırlan.</p>
      </div>
      <div class="grid">
        <a class="card kocluk-kart" href="#/kocluk">
          <span class="icon">📊</span>
          <div class="subject-tag">Takip · Otomatik öneri</div>
          <h2>Koçluk Merkezi <span class="yeni-etiket">YENİ</span></h2>
          <p>Sınıfını seç, ders bazında 0–100 notlarını gir. Genel ortalama, ders sıralaması ve her derse özel çalışma önerileri anında hesaplansın.</p>
          <span class="badge">Sınıf seç · 0–100 puan · Kalıcı kayıt</span>
        </a>
        <a class="card yazili-kart" href="#/yazili">
          <span class="icon">📝</span>
          <div class="subject-tag">Çalışma · Örnek sorular</div>
          <h2>Yazılı Çalışma <span class="yeni-etiket">YENİ</span></h2>
          <p>Sınıfını ve dersini seç; açık uçlu soruları çöz, cevabını yaz ve çözümünü anında gör. Her sınıfın her dersi için örnek sorular hazır.</p>
          <span class="badge">4 sınıf · 28 ders · Çözümlü sorular</span>
        </a>
      </div>
    </section>
    <div class="grid">
      ${SINIFLAR.map(
        (s) => `
        <a class="card class-${s.id}" href="#/sinif/${s.id}">
          <span class="icon">${s.ikon}</span>
          <h2>${s.ad}</h2>
          <p>${s.aciklama}</p>
          <span class="badge">${s.dersler.length} ders</span>
        </a>`
      ).join("")}
    </div>
    ${sinifDeposuHTML()}`;
  sinifDeposuBagla();
}

function renderSinif(sinifId) {
  const sinif = getSinif(sinifId);
  if (!sinif) return renderAnaSayfa();

  setBreadcrumb([
    { ad: "Ana Sayfa", hash: "#/" },
    { ad: sinif.ad },
  ]);
  document.title = `${sinif.ad} — Dersler`;
  app.innerHTML = `
    <a class="back-link" href="#/">← Ana Sayfa</a>
    <h1 class="page-title">${sinif.ikon} ${sinif.ad} — Ders Seç</h1>
    <p class="page-sub">Önce bir ders seç, sonra üniteleri gör.</p>
    <div class="grid">
      ${sinif.dersler
        .map(
          (d) => `
        <a class="card class-${sinifId}" href="#/sinif/${sinifId}/${d.slug}">
          <span class="icon">${d.ikon}</span>
          <h2>${d.ad}</h2>
          <span class="badge">${d.uniteler.length} ünite</span>
        </a>`
        )
        .join("")}
    </div>`;
}

function renderDers(sinifId, dersSlug) {
  const sinif = getSinif(sinifId);
  if (!sinif) return renderAnaSayfa();
  const ders = getDers(sinif, dersSlug);
  if (!ders) return renderSinif(sinifId);

  setBreadcrumb([
    { ad: "Ana Sayfa", hash: "#/" },
    { ad: sinif.ad, hash: `#/sinif/${sinifId}` },
    { ad: ders.ad },
  ]);
  document.title = `${ders.ad} — ${sinif.ad} Üniteler`;
  app.innerHTML = `
    <a class="back-link" href="#/sinif/${sinifId}">← ${sinif.ad} Dersleri</a>
    <h1 class="page-title">${ders.ikon} ${ders.ad} Üniteleri</h1>
    <p class="page-sub">${sinif.ad} · İlgilendiğin üniteyi seçerek eğitici oyunlara ulaş.</p>
    <div class="grid">
      ${ders.uniteler
        .map(
          (u) => `
        <a class="card class-${sinifId}" href="#/sinif/${sinifId}/${dersSlug}/unite/${u.no}">
          <span class="unit-number">ÜNİTE ${u.no}</span>
          <h2>${u.ad}</h2>
          <span class="badge">${u.oyunlar.length} oyun</span>
        </a>`
        )
        .join("")}
    </div>`;
}

function renderUnite(sinifId, dersSlug, uniteNo) {
  const sinif = getSinif(sinifId);
  if (!sinif) return renderAnaSayfa();
  const ders = getDers(sinif, dersSlug);
  if (!ders) return renderSinif(sinifId);
  const unite = getUnite(ders, uniteNo);
  if (!unite) return renderDers(sinifId, dersSlug);

  setBreadcrumb([
    { ad: "Ana Sayfa", hash: "#/" },
    { ad: sinif.ad, hash: `#/sinif/${sinifId}` },
    { ad: ders.ad, hash: `#/sinif/${sinifId}/${dersSlug}` },
    { ad: `Ünite ${unite.no}` },
  ]);
  document.title = `Ünite ${unite.no}: ${unite.ad}`;

  const almancaMi = dersSlug === "almanca";
  const zorluk = almancaMi ? almancaZorlukOku() : null;
  const zorlukEki = almancaMi ? `&zorluk=${encodeURIComponent(zorluk)}` : "";

  const futbolURL =
    `oyunlar/futbol.html?sinif=${sinifId}&ders=${encodeURIComponent(dersSlug)}` +
    `&unite=${unite.no}&dersAd=${encodeURIComponent(ders.ad)}&uniteAd=${encodeURIComponent(unite.ad)}` +
    zorlukEki;

  const hizliSecenURL =
    `oyunlar/hizli-secen.html?sinif=${sinifId}&ders=${encodeURIComponent(dersSlug)}` +
    `&unite=${unite.no}&dersAd=${encodeURIComponent(ders.ad)}&uniteAd=${encodeURIComponent(unite.ad)}` +
    zorlukEki;

  const carkifelekURL =
    `oyunlar/carkifelek.html?sinif=${sinifId}&ders=${encodeURIComponent(dersSlug)}` +
    `&unite=${unite.no}&dersAd=${encodeURIComponent(ders.ad)}&uniteAd=${encodeURIComponent(unite.ad)}` +
    zorlukEki;

  const oyunKartHTML = (ikon, tur, ad, aciklama, href) => `
    <div class="card game-card class-${sinifId}">
      <a class="game-link" href="${href}">
        <span class="icon">${ikon}</span>
        <div class="subject-tag">${tur}</div>
        <h2>${ad}</h2>
        <p>${aciklama}</p>
      </a>
      <button type="button" class="siralama-btn" data-siralama>🏆 Sıralama</button>
    </div>`;

  const futbolAciklama = almancaMi
    ? "Ünitede seçtiğin zorlukta sorular çöz. Doğru cevapların arttıkça şutun sertleşir; yanlışta kaleci tutar! Her gol +1, yediğin gol -1 puan."
    : "Pas ve çalım için kolay, şut ve penaltı için zor soru çöz. Doğru cevapların arttıkça şutun sertleşir; yanlışta kaleci tutar! Her gol +1, yediğin gol -1 puan.";

  const zorlukSecimHTML = almancaMi
    ? `
    <section class="zorluk-secim" data-zorluk-secim>
      <span class="zorluk-baslik">Zorluk</span>
      <div class="zorluk-butonlar" role="group" aria-label="Soru zorluğu">
        ${ALMANCA_ZORLUKLARI.map(
          (z) =>
            `<button type="button" class="zorluk-btn${z === zorluk ? " aktif" : ""}" data-zorluk="${z}" aria-pressed="${z === zorluk}">${z[0].toUpperCase() + z.slice(1)}</button>`
        ).join("")}
      </div>
      <p class="zorluk-not">Seçtiğin zorluk bu ünitedeki tüm oyunlarda kullanılır.</p>
    </section>`
    : "";

  const dahiliOyunlar = `
    <div class="grid">
      ${oyunKartHTML(
        "⚽",
        "Spor · Soru-Pas Şut",
        "Futbol Şut Akademisi",
        futbolAciklama,
        futbolURL
      )}
      ${oyunKartHTML(
        "⚡",
        "Rekabet · Hızlı Cevap",
        "Hızlı Seçen Kazanır",
        "Tek tahta üzerinde aynı soru her iki tarafa gösterilir. İlk basanın cevabı doğruysa +1 puan onun olur. Yanlışsa o tur bekler; rakibi de yanlış yaparsa kimse alamaz. Kazananın puanı genel Sıralama Tablosuna eklenir.",
        hizliSecenURL
      )}
      ${oyunKartHTML(
        "🎡",
        "Takım · Çarkıfelek",
        "Çarkıfelek",
        "Öğrencileri rastgele iki takıma böl. Çarkı çevir; İFLAS tüm puanı sıfırlar, SIRA rakibe geçer. Puan karesinde ünite sorusu sorulur: bilirsen puanı kazanırsın, bilemezsen kazanamazsın. Her takıma 16 soru; en çok puanlı takım kazanır.",
        carkifelekURL
      )}
    </div>`;

  const ekOyunlar =
    unite.oyunlar.length > 0
      ? `<div class="grid" style="margin-top:20px">${unite.oyunlar
          .map((o) => oyunKartHTML(o.ikon || "🎮", o.tur || "Oyun", o.ad, o.aciklama || "", o.url || "#"))
          .join("")}</div>`
      : "";

  app.innerHTML = `
    <a class="back-link" href="#/sinif/${sinifId}/${dersSlug}">← ${ders.ad} Üniteleri</a>
    <h1 class="page-title">${unite.ad}</h1>
    <p class="page-sub">Ünite ${unite.no} · ${ders.ad} · ${sinif.ad}</p>
    ${zorlukSecimHTML}
    ${dahiliOyunlar}
    ${ekOyunlar}`;

  const zorlukSecim = app.querySelector("[data-zorluk-secim]");
  if (zorlukSecim) {
    const butonlar = zorlukSecim.querySelectorAll("[data-zorluk]");
    butonlar.forEach((btn) => {
      btn.onclick = () => {
        const secili = btn.dataset.zorluk;
        almancaZorlukYaz(secili);
        butonlar.forEach((b) => {
          const aktif = b === btn;
          b.classList.toggle("aktif", aktif);
          b.setAttribute("aria-pressed", String(aktif));
        });
        app.querySelectorAll(".game-link").forEach((a) => {
          a.setAttribute("href", zorlukParametresiEkle(a.getAttribute("href"), secili));
        });
      };
    });
  }

  app.querySelectorAll("[data-siralama]").forEach((b) => {
    b.onclick = () => {
      if (typeof puanTablosuAc === "function") puanTablosuAc();
    };
  });
}

function router() {
  const hash = location.hash || "#/";
  const parts = hash.replace(/^#\//, "").split("/").filter(Boolean);

  if (parts.length === 0) return renderAnaSayfa();
  if (parts[0] === "kocluk") return renderKocluk();
  if (parts[0] === "yazili") {
    if (parts.length === 3) return renderYaziliDers(parseInt(parts[1], 10), parts[2]);
    return renderYazili();
  }
  if (parts[0] !== "sinif") return renderAnaSayfa();

  const sinifId = parseInt(parts[1], 10);
  if (parts.length === 2) return renderSinif(sinifId);

  const dersSlug = parts[2];
  if (parts.length === 3) return renderDers(sinifId, dersSlug);

  if (parts[3] === "unite" && parts.length === 5) {
    return renderUnite(sinifId, dersSlug, parseInt(parts[4], 10));
  }
  return renderSinif(sinifId);
}

window.addEventListener("hashchange", router);
window.addEventListener("DOMContentLoaded", router);
