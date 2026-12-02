// ============================================================
// ZAFER MEMELERİ — GIF / İNTERNET MEMESİ LİSTESİ
// ------------------------------------------------------------
// Rekabetçi bir maç kazanılınca bu listeden rastgele bir meme
// gösterilir. "Başka meme" butonuyla sıradakine geçilebilir.
//
// Kullanım:
//   • GIF dosyasını oyunlar/gifler/ klasörüne koy:
//       "gifler/alkis.gif"
//   • Ya da doğrudan bir internet adresi yaz:
//       "https://example.com/meme.gif"
//   • İstersen açıklama da ekleyebilirsin:
//       { url: "gifler/alkis.gif", alt: "Alkış" }
//
// Desteklenen türler: .gif, .png, .jpg, .jpeg, .webp, .avif,
// .svg, .mp4, .webm
// ============================================================

window.MEME_GIFLERI = [
  { url: "gifler/clash-royale-goblin-shhhh.gif", alt: "Goblin şşşt" },
  { url: "gifler/fortnite-laugh.gif", alt: "Fortnite gülüşü" },
  { url: "gifler/dislike-brawl-stars.gif", alt: "Brawl Stars beğenmeme" },
  { url: "gifler/mimimiimimi.gif", alt: "Mimimi" },
];

// İsteğe bağlı ayarlar.
window.MEME_AYARLARI = {
  // Meme kaç milisaniye sonra kendiliğinden kapansın?
  // 0 = kendiliğinden kapanmaz, "Devam" veya ✕ ile kapanır.
  otomatikKapanmaMs: 0,
};
