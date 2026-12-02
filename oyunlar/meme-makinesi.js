// ============================================================
// ZAFER MEMESİ MAKİNESİ
// ------------------------------------------------------------
// Rekabetçi bir maç kazanılınca tam ekran bir meme/GIF gösterir.
// GIF listesi: oyunlar/meme-gifler.js
//
// Kullanım (kazanan belli olduğunda):
//   MemeMakinesi.goster({
//     kazanan: "Ayşe",
//     oyun: "Hızlı Yarış",
//     detay: "9000 - 0"
//   });
// ============================================================

(function () {
  "use strict";

  const BETIK_TABANI = (function () {
    try {
      const betik = document.currentScript;
      if (betik && betik.src) return betik.src.replace(/[^/]*$/, "");
    } catch (hata) {
      /* yoksay */
    }
    return location.href.replace(/[^/]*$/, "");
  })();

  const ayarlar = Object.assign(
    { otomatikKapanmaMs: 0 },
    typeof window.MEME_AYARLARI === "object" && window.MEME_AYARLARI ? window.MEME_AYARLARI : {}
  );

  let katman = null;
  let liste = [];
  let indeks = 0;
  let kapanmaZamanlayici = null;
  let oncekiOdak = null;
  let sonVeri = null;

  function adresCoz(ham) {
    const metin = String(ham || "").trim();
    if (!metin || /^javascript:/i.test(metin)) return "";
    if (/^data:image\//i.test(metin)) return metin;
    try {
      const adres = new URL(metin, BETIK_TABANI);
      if (adres.protocol === "http:" || adres.protocol === "https:") return adres.href;
    } catch (hata) {
      /* geçersiz adres */
    }
    return "";
  }

  function videoMu(adres) {
    return /\.(mp4|webm|ogg)(\?|#|$)/i.test(adres);
  }

  function havuz() {
    const kaynak = Array.isArray(window.MEME_GIFLERI) ? window.MEME_GIFLERI : [];
    return kaynak
      .map((oge) =>
        typeof oge === "string"
          ? { url: oge, alt: "" }
          : oge && typeof oge === "object"
            ? { url: oge.url, alt: String(oge.alt || "") }
            : null
      )
      .filter((oge) => oge && adresCoz(oge.url))
      .map((oge) => ({ url: adresCoz(oge.url), alt: oge.alt }));
  }

  function eleman(etiket, sinif, metin) {
    const e = document.createElement(etiket);
    if (sinif) e.className = sinif;
    if (metin !== undefined) e.textContent = metin;
    return e;
  }

  function bosIcerik(mesaj) {
    const kutu = eleman("div", "meme-bos");
    const emojiler = eleman("div", "meme-bos-emojiler");
    ["😂", "🔥", "🏆", "🎉"].forEach((emoji) => emojiler.appendChild(eleman("span", "", emoji)));
    kutu.appendChild(emojiler);
    kutu.appendChild(eleman("strong", "", "Meme alanı hazır!"));
    kutu.appendChild(
      eleman(
        "p",
        "",
        mesaj ||
          "Henüz GIF eklenmedi. oyunlar/meme-gifler.js dosyasına GIF veya internet memesi bağlantısı ekle."
      )
    );
    return kutu;
  }

  function medyaCiz(medya, altEl) {
    medya.innerHTML = "";
    const oge = liste[indeks];
    if (!oge) {
      medya.appendChild(bosIcerik());
      altEl.textContent = "";
      return;
    }

    const yuklenemedi = () => {
      medya.innerHTML = "";
      medya.appendChild(bosIcerik("GIF yüklenemedi. Dosya yolunu veya internet adresini kontrol et."));
    };

    if (videoMu(oge.url)) {
      const video = document.createElement("video");
      video.className = "meme-medya-oge";
      video.src = oge.url;
      video.autoplay = true;
      video.loop = true;
      video.muted = true;
      video.playsInline = true;
      video.addEventListener("error", yuklenemedi, { once: true });
      medya.appendChild(video);
    } else {
      const resim = document.createElement("img");
      resim.className = "meme-medya-oge";
      resim.alt = oge.alt || "Zafer memesi";
      resim.loading = "eager";
      resim.addEventListener("error", yuklenemedi, { once: true });
      resim.src = oge.url;
      medya.appendChild(resim);
    }
    altEl.textContent = oge.alt || "";
  }

  function sayacGuncelle(sayac, yeniBtn) {
    if (!liste.length) {
      sayac.hidden = true;
      yeniBtn.hidden = true;
      return;
    }
    sayac.hidden = false;
    sayac.textContent = `${indeks + 1} / ${liste.length}`;
    yeniBtn.hidden = liste.length < 2;
  }

  function secimGuncelle(secim) {
    if (!secim) return;
    secim.querySelectorAll(".meme-secim-btn").forEach((btn, i) => {
      const aktif = i === indeks;
      btn.classList.toggle("aktif", aktif);
      btn.setAttribute("aria-pressed", aktif ? "true" : "false");
    });
  }

  function sonraki() {
    if (!katman || liste.length < 2) return;
    indeks = (indeks + 1) % liste.length;
    const medya = katman.querySelector(".meme-medya");
    const altEl = katman.querySelector(".meme-alt");
    const sayac = katman.querySelector(".meme-sayac");
    const yeniBtn = katman.querySelector(".meme-yeni");
    medyaCiz(medya, altEl);
    sayacGuncelle(sayac, yeniBtn);
    secimGuncelle(katman.querySelector(".meme-secim"));
    kapanmaAyarla();
  }

  function kapanmaAyarla() {
    if (kapanmaZamanlayici) {
      clearTimeout(kapanmaZamanlayici);
      kapanmaZamanlayici = null;
    }
    const sure = Number(ayarlar.otomatikKapanmaMs) || 0;
    if (sure > 0) kapanmaZamanlayici = setTimeout(kapat, sure);
  }

  function kapat() {
    if (kapanmaZamanlayici) {
      clearTimeout(kapanmaZamanlayici);
      kapanmaZamanlayici = null;
    }
    if (!katman) return;
    katman.remove();
    katman = null;
    document.body.classList.remove("meme-acik");
    if (oncekiOdak && typeof oncekiOdak.focus === "function" && oncekiOdak.isConnected) {
      try {
        oncekiOdak.focus();
      } catch (hata) {
        /* yoksay */
      }
    }
    oncekiOdak = null;
  }

  function goster(veri) {
    if (typeof veri === "string") veri = { kazanan: veri };
    if (!veri || typeof veri !== "object") veri = {};
    sonVeri = veri;

    kapat();
    liste = havuz();
    indeks = liste.length ? Math.floor(Math.random() * liste.length) : 0;
    oncekiOdak = document.activeElement;

    const kazanan = String(veri.kazanan || "Kazanan").trim();
    const oyun = String(veri.oyun || "").trim();
    const detay = String(veri.detay || "").trim();

    katman = eleman("div", "meme-katman");
    katman.setAttribute("role", "dialog");
    katman.setAttribute("aria-modal", "true");
    katman.setAttribute("aria-labelledby", "memeKazananBaslik");

    const kutu = eleman("div", "meme-kutu");

    const ust = eleman("div", "meme-ust");
    ust.appendChild(eleman("span", "meme-rozet", "🏆 Zafer memesi"));
    const sayac = eleman("span", "meme-sayac");
    ust.appendChild(sayac);
    const kapatBtn = eleman("button", "meme-kapat", "✕");
    kapatBtn.type = "button";
    kapatBtn.setAttribute("aria-label", "Memeyi kapat");
    kapatBtn.onclick = kapat;
    ust.appendChild(kapatBtn);
    kutu.appendChild(ust);

    const baslik = eleman("h2", "meme-kazanan", `${kazanan} kazandı!`);
    baslik.id = "memeKazananBaslik";
    kutu.appendChild(baslik);

    const altBilgi = [oyun, detay].filter(Boolean).join(" · ");
    if (altBilgi) kutu.appendChild(eleman("p", "meme-oyun", altBilgi));

    const medya = eleman("div", "meme-medya");
    const altEl = eleman("p", "meme-alt");
    medyaCiz(medya, altEl);
    kutu.appendChild(medya);
    kutu.appendChild(altEl);

    // İstenirse rastgele yerine doğrudan bir meme seçilebilsin.
    const secim = eleman("div", "meme-secim");
    secim.appendChild(eleman("span", "meme-secim-etiket", "Meme seç:"));
    liste.forEach((oge, i) => {
      const secBtn = eleman("button", "meme-secim-btn", oge.alt || `Meme ${i + 1}`);
      secBtn.type = "button";
      secBtn.setAttribute("aria-label", `${oge.alt || `Meme ${i + 1}`} memesini göster`);
      secBtn.onclick = () => {
        indeks = i;
        const medyaEl = katman.querySelector(".meme-medya");
        const altMetin = katman.querySelector(".meme-alt");
        medyaCiz(medyaEl, altMetin);
        sayacGuncelle(katman.querySelector(".meme-sayac"), katman.querySelector(".meme-yeni"));
        secimGuncelle(secim);
        kapanmaAyarla();
      };
      secim.appendChild(secBtn);
    });
    if (liste.length < 2) secim.hidden = true;
    secimGuncelle(secim);
    kutu.appendChild(secim);

    const butonlar = eleman("div", "meme-butonlar");
    const yeniBtn = eleman("button", "meme-yeni", "🎲 Başka meme");
    yeniBtn.type = "button";
    yeniBtn.onclick = sonraki;
    const devamBtn = eleman("button", "meme-devam", "Devam →");
    devamBtn.type = "button";
    devamBtn.onclick = kapat;
    butonlar.appendChild(yeniBtn);
    butonlar.appendChild(devamBtn);
    kutu.appendChild(butonlar);

    katman.appendChild(kutu);
    katman.addEventListener("click", (olay) => {
      if (olay.target === katman) kapat();
    });

    sayacGuncelle(sayac, yeniBtn);
    document.body.appendChild(katman);
    document.body.classList.add("meme-acik");
    kapanmaAyarla();
    try {
      kapatBtn.focus({ preventScroll: true });
    } catch (hata) {
      /* yoksay */
    }
  }

  document.addEventListener("keydown", (olay) => {
    if (!katman) return;
    if (olay.key === "Escape") {
      olay.preventDefault();
      kapat();
    } else if (olay.key === "ArrowRight") {
      olay.preventDefault();
      sonraki();
    }
  });

  window.MemeMakinesi = {
    goster,
    kapat,
    sonraki,
    memeSayisi: () => havuz().length,
    sonVeri: () => sonVeri,
  };
})();
