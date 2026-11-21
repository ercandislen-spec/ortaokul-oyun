(function () {
  "use strict";

  // Sınıf ve derse göre açık uçlu örnek sorular.
  // Her soru: { s: soru, c: kısa cevap, cozum: açıklamalı çözüm, unite: ünite adı }
  const SORULAR = {
    5: {
      turkce: [
        {
          s: "\"Oyun oynarken takım arkadaşımın şakaları beni neşelendirdi.\" cümlesindeki \"neşelendirdi\" sözcüğünün anlamı nedir?",
          c: "Keyiflendirdi, mutlu etti.",
          cozum: "\"Neşelendirmek\" keyif ve mutluluk vermek anlamına gelir. Cümlede arkadaşının şakaları kişiyi mutlu ettiği için bu anlam uygundur.",
          unite: "Oyun Dünyası",
        },
        {
          s: "Mustafa Kemal Atatürk hangi yıl, hangi şehirde doğdu?",
          c: "1881 yılında Selanik'te.",
          cozum: "Atatürk 1881 yılında Selanik'te doğmuştur. Resmî kayıtlardaki doğum tarihi 29 Ekim 1881'dir.",
          unite: "Atatürk'ü Tanımak",
        },
        {
          s: "Bir metinde yazarın okura iletmek istediği temel düşünceye ne ad verilir?",
          c: "Ana düşünce.",
          cozum: "Ana düşünce, yazarın okura vermek istediği asıl mesajdır. Metindeki paragraflar bu düşünceyi destekler.",
          unite: "Duygularımı Tanıyorum",
        },
        {
          s: "Bayram, düğün gibi geleneklerin yaşatılmasında ailenin rolü nedir? Kısaca açıklayın.",
          c: "Aile, gelenekleri çocuklarına öğretir ve birlikte uygulayarak yaşatır.",
          cozum: "Gelenekler kuşaktan kuşağa aktarılır. Aile, bayram ziyaretleri ve özel günlerde çocuklara örnek olarak bu kültürel değerleri sürdürür.",
          unite: "Geleneklerimiz",
        },
        {
          s: "Sağlıklı yaşamak için günlük yapılması gereken üç temel alışkanlık yazın.",
          c: "Düzenli uyku, dengeli beslenme, fiziksel aktivite (spor).",
          cozum: "Düzenli uyku vücudun dinlenmesini, dengeli beslenme doğru besin alımını, fiziksel aktivite ise kas ve bağışıklık gelişimini destekler.",
          unite: "Sağlıklı Yaşıyorum",
        },
      ],
      matematik: [
        {
          s: "4 725 sayısında 7 rakamının basamak değeri kaçtır?",
          c: "700",
          cozum: "7 rakamı yüzler basamağındadır. Basamak değeri 7 × 100 = 700'dür.",
          unite: "Sayılar ve Nicelikler (1)",
        },
        {
          s: "248 + 137 - 85 işleminin sonucu kaçtır?",
          c: "300",
          cozum: "Önce toplama yapılır: 248 + 137 = 385. Ardından 385 - 85 = 300 bulunur.",
          unite: "Sayılar ve Nicelikler (2)",
        },
        {
          s: "3x + 5 = 20 olduğuna göre x kaçtır?",
          c: "5",
          cozum: "3x = 20 - 5 = 15, x = 15 ÷ 3 = 5. Yerine koyarsak 3 × 5 + 5 = 20 olur.",
          unite: "İşlemlerle Cebirsel Düşünme",
        },
        {
          s: "Bir kenarı 6 cm olan karenin çevresi kaç cm'dir?",
          c: "24 cm",
          cozum: "Karenin dört kenarı eşittir. Çevre = 4 × kenar = 4 × 6 = 24 cm.",
          unite: "Geometrik Şekiller",
        },
        {
          s: "Bir sınıftaki beş öğrencinin günlük okuduğu kitap sayıları: 2, 4, 3, 5, 1. Aritmetik ortalama kaçtır?",
          c: "3",
          cozum: "Toplam 2 + 4 + 3 + 5 + 1 = 15. Öğrenci sayısı 5 olduğuna göre 15 ÷ 5 = 3 kitaptır.",
          unite: "İstatistiksel Araştırma Süreci",
        },
      ],
      "fen-bilimleri": [
        {
          s: "Güneş, Dünya ve Ay arasındaki temel farkı yazın.",
          c: "Güneş bir yıldız, Dünya bir gezegen, Ay ise Dünya'nın doğal uydusudur.",
          cozum: "Güneş kendi ışığını üreten bir yıldız, Dünya Güneş etrafında dolanan bir gezegen, Ay ise Dünya etrafında dolanan doğal uydudur.",
          unite: "Gökyüzündeki Komşularımız ve Biz",
        },
        {
          s: "Bir cisme uygulanan kuvvet artırılırsa cismin hareketi nasıl değişir?",
          c: "Cisim daha fazla hızlanır; hızındaki değişim büyür.",
          cozum: "Kuvvet arttıkça cismin ivmesi artar. Aynı kütlede daha büyük kuvvet, cismin hızını daha kısa sürede değiştirir.",
          unite: "Kuvveti Tanıyalım",
        },
        {
          s: "Bitki hücresini hayvan hücresinden ayıran iki yapıyı yazın.",
          c: "Kloroplast ve hücre duvarı.",
          cozum: "Bitki hücrelerinde fotosentez yapan kloroplastlar ve sert hücre duvarı bulunur. Hayvan hücrelerinde bunlar yoktur; ikisinde de hücre zarı ve çekirdek vardır.",
          unite: "Canlıların Yapısına Yolculuk",
        },
        {
          s: "Gölge oluşması ışığın hangi özelliğiyle açıklanır?",
          c: "Işığın doğrusal yayılması.",
          cozum: "Işık düz bir çizgi boyunca ilerler. Önüne opak bir cisim girdiğinde arkasına geçemez ve o bölgede gölge oluşur.",
          unite: "Işığın Dünyası",
        },
        {
          s: "Cam, saf su ve bakır maddelerini elektrik iletkenliğine göre sınıflandırın.",
          c: "Bakır iletken; cam ve saf su yalıtkandır.",
          cozum: "Bakırda elektronlar serbestçe hareket eder, bu yüzden iyi iletkendir. Cam ve saf suyun serbest elektronu yoktur. Suda çözünmüş tuz gibi maddeler varsa iletkenlik kazanır.",
          unite: "Yaşamımızdaki Elektrik",
        },
      ],
      "sosyal-bilgiler": [
        {
          s: "Bir toplumda birlikte yaşamak için gereken üç temel kural yazın.",
          c: "Saygı, hoşgörü ve yardımlaşma.",
          cozum: "Farklı düşüncelere saygı göstermek, hoşgörülü olmak ve ihtiyacı olana yardım etmek toplumsal huzuru sağlayan temel kurallardandır.",
          unite: "Birlikte Yaşamak",
        },
        {
          s: "Dünya'nın en büyük okyanusu hangisidir?",
          c: "Pasifik (Büyük Okyanus).",
          cozum: "Pasifik Okyanusu yaklaşık 165 milyon km² alanla Dünya'nın en büyük okyanusudur; Atlas Okyanusu ise ikinci sıradadır.",
          unite: "Evimiz Dünya",
        },
        {
          s: "Türkiye'nin başkenti neresidir? Kaç yılında başkent ilan edilmiştir?",
          c: "Ankara; 1923 yılında.",
          cozum: "13 Ekim 1923'te Ankara Türkiye'nin başkenti ilan edilmiştir. İstanbul ise en büyük şehirdir.",
          unite: "Ortak Mirasımız",
        },
        {
          s: "Demokraside vatandaşların en temel haklarından biri nedir? Örnek verin.",
          c: "Oy kullanma hakkı.",
          cozum: "18 yaşını dolduran vatandaşlar seçimlerde ve halk oylamalarında oy kullanabilir. Bu hak, egemenliğin milletindir ilkesinin somut ifadesidir.",
          unite: "Yaşayan Demokrasimiz",
        },
        {
          s: "İhtiyaç ile istek arasındaki farkı kısaca açıklayın.",
          c: "İhtiyaç zorunludur; istek zorunlu olmayan arzudur.",
          cozum: "Su, gıda ve barınma ihtiyaçtır; çünkü yaşam için gereklidir. Oyun konsolu veya yeni bir telefon ise istektir, sahip olmak zorunlu değildir.",
          unite: "Hayatımızdaki Ekonomi",
        },
      ],
      ingilizce: [
        {
          s: "Cümleyi tamamlayın: \"I ___ a student.\"",
          c: "am",
          cozum: "\"I\" öznesiyle \"be\" fiilinin şimdiki zaman çekimi \"am\" olur: I am a student.",
          unite: "School Life",
        },
        {
          s: "\"child\" sözcüğünün çoğulu nedir?",
          c: "children",
          cozum: "\"Child\" düzensiz bir isimdir; çoğulu \"-s\" ile değil \"children\" olarak yapılır.",
          unite: "Classroom Life",
        },
        {
          s: "\"Ben her sabah süt içerim.\" cümlesini İngilizceye çevirin.",
          c: "I drink milk every morning.",
          cozum: "Özne I, fiil drink, nesne milk ve zaman ifadesi every morning sırasıyla kullanılır. Genel alışkanlıklarda şimdiki zaman kullanılır.",
          unite: "Personal Life",
        },
        {
          s: "\"There ___ four people in my family.\" cümlesine hangi sözcük gelir?",
          c: "are",
          cozum: "There be yapısında isim çoğul olduğu için \"are\" kullanılır: There are four people in my family.",
          unite: "Family Life",
        },
        {
          s: "Okulda yaptığınız bir etkinliği İngilizce bir cümleyle yazın.",
          c: "Örnek: I read books and play football at school.",
          cozum: "Fiiller şimdiki zamanda özneye göre çekimlenir; I ile fiil yalın hâlde kullanılır. Okul etkinlikleri read, write, study, play gibi fiillerle anlatılır.",
          unite: "Life in the Neighbourhood & City",
        },
      ],
      almanca: [
        {
          s: "Cümleyi tamamlayın: \"Ich ___ ein Schüler.\"",
          c: "bin",
          cozum: "\"Ich\" öznesiyle \"sein\" fiili \"bin\" şeklinde çekimlenir: Ich bin ein Schüler (Ben bir öğrenciyim).",
          unite: "Schulleben",
        },
        {
          s: "\"Ich habe einen Bruder.\" cümlesinin anlamı nedir?",
          c: "Bir erkek kardeşim var.",
          cozum: "\"haben\" fiili \"sahip olmak\" anlamına gelir. Ich habe einen Bruder = Bir erkek kardeşim var.",
          unite: "Familienleben",
        },
        {
          s: "Almancada \"danke\" hangi anlama gelir?",
          c: "Teşekkür ederim.",
          cozum: "\"Danke\" teşekkür ifadesidir. Daha kibar hâli \"Danke schön\" veya \"Vielen Dank\" kullanılır.",
          unite: "Klassenleben",
        },
        {
          s: "Cümleyi tamamlayın: \"Ich wohne ___ Istanbul.\" (in / an)",
          c: "in",
          cozum: "Şehir ve ülke gibi kapalı yerlerde \"in\" kullanılır: Ich wohne in Istanbul (İstanbul'da yaşıyorum).",
          unite: "Leben in der Nachbarschaft & in der Stadt",
        },
        {
          s: "\"Guten Morgen!\" ifadesi ne zaman söylenir?",
          c: "Sabahları selamlaşırken.",
          cozum: "\"Guten Morgen\" = \"Günaydın\". Sabah karşılaşmalarında kullanılır; akşam için \"Guten Abend\" denir.",
          unite: "Persönliches Leben",
        },
      ],
      "din-kulturu": [
        {
          s: "Allah'ın (c.c.) varlığına inanmanın delillerinden birini yazın.",
          c: "Yaratıklardaki düzen ve mükemmellik O'nun varlığını gösterir.",
          cozum: "Evrendeki düzen, ölçü ve mükemmellik rastgele oluşamaz. Bu düzen, yaratıcı bir gücün varlığına işaret eder.",
          unite: "Allah İnancı",
        },
        {
          s: "Günde kaç vakit namaz kılınır? Adlarını yazın.",
          c: "Beş vakit: Sabah, Öğle, İkindi, Akşam, Yatsı.",
          cozum: "Namaz günde beş kez kılınır sırayla sabah, öğle, ikindi, akşam ve yatsı namazlarıdır. Cuma namazı ise öğle vaktinde topluca kılınır.",
          unite: "Namaz",
        },
        {
          s: "Kur'an-ı Kerim hangi peygambere indirilmiştir?",
          c: "Hz. Muhammed'e (s.a.v.).",
          cozum: "Kur'an-ı Kerim, son peygamber Hz. Muhammed'e (s.a.v.) Hira Mağarası'nda indirilmeye başlanmıştır.",
          unite: "Kur'an-ı Kerim",
        },
        {
          s: "Hz. Nuh'un (a.s.) kıssasından çıkarılacak bir ders yazın.",
          c: "Allah'a inanıp emirlerini yerine getirenler kurtulur.",
          cozum: "Hz. Nuh (a.s.) uzun yıllar sabırla halkını doğru yola çağırdı. İnananlar gemiyle kurtuldu; bu kıssa sabır, güven ve itaatin önemini öğretir.",
          unite: "Peygamber Kıssaları",
        },
        {
          s: "Camilerde görülen dinî motiflere iki örnek verin.",
          c: "Minare, kubbe, hilal, geometrik desenler.",
          cozum: "Cami mimarisinde minare ezan için kullanılır; kubbe, hilal ve geometrik süslemeler ise İslam sanatının dinî motiflerindendir.",
          unite: "Mimarimizde Dinî Motifler",
        },
      ],
    },

    6: {
      turkce: [
        {
          s: "\"Okul bahçesinde koşan çocuklar gülüyordu.\" cümlesinin öznesi hangi sözcüktür?",
          c: "çocuklar",
          cozum: "Cümlenin yüklemi \"gülüyordu\"dur. Bu yüklemi yapan \"çocuklar\" öznedir; \"okul bahçesinde koşan\" ise özneyi niteleyen sözcük grubudur.",
          unite: "Dilimizin Zenginliği",
        },
        {
          s: "İstiklal Marşı'mızın şairi kimdir?",
          c: "Mehmet Akif Ersoy.",
          cozum: "İstiklal Marşı, 1921'de Mehmet Akif Ersoy tarafından yazılmış ve 12 Mart 1921'de kabul edilmiştir.",
          unite: "Bağımsızlık Yolu",
        },
        {
          s: "Bir metinde \"bundan dolayı\" ifadesi hangi anlam ilişkisini kurar?",
          c: "Sebep-sonuç ilişkisi.",
          cozum: "\"Bundan dolayı\", \"bu nedenle\" anlamına gelir ve önceki bilginin bir sonraki duruma yol açtığını gösterir.",
          unite: "Farklı Dünyalar",
        },
        {
          s: "Deyim ile atasözü arasındaki temel farkı örneklerle açıklayın.",
          c: "Deyim mecazlı bir söz öbeği, atasözü öğüt veren kalıp sözüdür.",
          cozum: "\"Gözü açılmak\" deyimdir, \"Acele işe şeytan karışır\" atasözüdür. Atasözü doğrudan öğüt verir; deyim ise genelde tek başına bir anlam taşır.",
          unite: "İletişim ve Sosyal İlişkiler",
        },
        {
          s: "Bilim ve teknoloji konulu bir metnin ana düşüncesi nasıl bulunur?",
          c: "Metnin tekrar eden mesajına ve yazarın vermek istediği ana fikre bakılır.",
          cozum: "Başlık, giriş ve sonuç cümleleri ipucu verir. Paragrafların ortak noktası yazarın okura iletmek istediği ana düşüncedir.",
          unite: "Bilim ve Teknoloji",
        },
      ],
      matematik: [
        {
          s: "-8 + 15 işleminin sonucu kaçtır?",
          c: "7",
          cozum: "Farklı işaretli sayılarda mutlak değerleri çıkarılır, büyük olanın işareti alınır: 15 - 8 = 7.",
          unite: "Sayılar ve Nicelikler (1)",
        },
        {
          s: "0,75 sayısının basit kesir karşılığı nedir?",
          c: "3/4",
          cozum: "0,75 = 75/100. Pay ve payda 25'e bölünürse 3/4 elde edilir.",
          unite: "Sayılar ve Nicelikler (2)",
        },
        {
          s: "4a - 7 = 21 olduğuna göre a kaçtır?",
          c: "7",
          cozum: "4a = 21 + 7 = 28, a = 28 ÷ 4 = 7. Kontrol: 4 × 7 - 7 = 21.",
          unite: "İşlemlerle Cebirsel Düşünme ve Değişimler",
        },
        {
          s: "İki iç açısı 50° ve 60° olan üçgenin üçüncü iç açısı kaç derecedir?",
          c: "70°",
          cozum: "Üçgenin iç açıları toplamı 180°'dir. 180° - (50° + 60°) = 70°.",
          unite: "Geometrik Şekiller",
        },
        {
          s: "Düzgün bir zar atıldığında 3'ten büyük bir sayı gelme olasılığı kaçtır?",
          c: "1/2",
          cozum: "3'ten büyük sayılar 4, 5, 6'dır: 3 durum. Toplam 6 eşit durum olduğundan olasılık 3/6 = 1/2'dir.",
          unite: "Veriden Olasılığa",
        },
      ],
      "fen-bilimleri": [
        {
          s: "Güneş tutulması nasıl oluşur?",
          c: "Ay, Dünya ile Güneş arasına girip Güneş'i kapattığında.",
          cozum: "Yeni ay döneminde Ay, Dünya ile Güneş arasına girer. Ay'ın gölgesi Dünya'ya düştüğünde Güneş tutulması görülür.",
          unite: "Güneş Sistemi ve Tutulmalar",
        },
        {
          s: "Sürtünme kuvveti hareketi nasıl etkiler?",
          c: "Hareketi yavaşlatır ve ısı oluşturur.",
          cozum: "Sürtünme, temas eden yüzeylerin harekete karşı koyan kuvvetidir. Cismin hızını azaltır; sürtünen yüzeylerin sıcaklığı artar.",
          unite: "Kuvvetin Etkisinde Hareket",
        },
        {
          s: "Kanı vücut boyunca dolaştıran organ hangisidir?",
          c: "Kalp.",
          cozum: "Kalp, kasılmalarıyla kanı damarlar aracılığıyla tüm vücuda pompalar. Damarlar ise kanı taşıyan yollardır.",
          unite: "Canlılarda Sistemler",
        },
        {
          s: "Beyaz ışık bir prizmadan geçtiğinde ne olur?",
          c: "Renklerine ayrılır; tayf oluşur.",
          cozum: "Her renk farklı açıyla kırılır. Beyaz ışık prizmadan geçince kırmızı, turuncu, sarı, yeşil, mavi, lacivert ve mor renklerine ayrılır.",
          unite: "Işığın Yansıması ve Renkler",
        },
        {
          s: "Aynı uzunlukta iki telden biri daha ince ise direnci nasıldır?",
          c: "Daha ince olan telin direnci daha büyüktür.",
          cozum: "Direnç, telin kesit alanıyla ters orantılıdır. İnce telde elektronların geçişi zorlaşır, bu yüzden direnç artar.",
          unite: "Elektriğin İletimi ve Direnç",
        },
      ],
      "sosyal-bilgiler": [
        {
          s: "Bir haritada kuzey yönünü göstermek için kullanılan işarete ne ad verilir?",
          c: "Yön oku (pusula işareti).",
          cozum: "Haritalarda genellikle yukarı yön kuzeyi gösterir. Yön oku veya pusula işareti kuzeyi belirtmek için kullanılır.",
          unite: "Evimiz Dünya",
        },
        {
          s: "Türkiye'nin kara komşularından üç tanesini yazın.",
          c: "Yunanistan, Bulgaristan, Gürcistan.",
          cozum: "Türkiye'nin kara sınırı olan komşuları:Yunanistan, Bulgaristan, Gürcistan, Ermenistan, Azerbaycan, İran, Irak ve Suriye'dir.",
          unite: "Evimiz Dünya",
        },
        {
          s: "Anayasamızın ilk maddesine göre Türkiye'nin yönetim biçimi nedir?",
          c: "Cumhuriyet.",
          cozum: "Anayasa'nın 1. maddesi \"Türkiye Devleti bir Cumhuriyettir\" der. Bu, egemenliğin kayıtsız şartsız milletindir ilkesini ifade eder.",
          unite: "Yaşayan Demokrasimiz",
        },
        {
          s: "Bir ürünün fiyatı arttığında talebi nasıl değişir? Neden?",
          c: "Talep azalır.",
          cozum: "Fiyat ile talep genellikle ters orantılıdır. Fiyat artınca tüketiciler daha az almak ister veya alternatif ürünlere yönelir.",
          unite: "Hayatımızdaki Ekonomi",
        },
        {
          s: "İnternetin sağladığı iki fayda ve bir riskini yazın.",
          c: "Fayda: hızlı bilgiye ulaşma, kolay iletişim. Risk: kişisel bilgilerin güvenliği.",
          cozum: "İnternet bilgi ve iletişim olanaklarını genişletir ancak yanlış bilgi, siber zorbalık ve kişisel verilerin kötüye kullanılması gibi riskler taşır.",
          unite: "Teknoloji ve Sosyal Bilimler",
        },
      ],
      ingilizce: [
        {
          s: "Cümleyi tamamlayın: \"She ___ to school every day.\" (go)",
          c: "goes",
          cozum: "She/He/It özneleriyle şimdiki zamanda fiile -s veya -es eklenir. Go fiili \"goes\" olur.",
          unite: "School Life & Education",
        },
        {
          s: "\"Eat\" fiilinin geçmiş zaman hâli nedir?",
          c: "ate",
          cozum: "\"Eat\" düzensiz bir fiildir; geçmiş zaman hâli \"ate\", geçmiş participle hâli \"eaten\"dir.",
          unite: "Personal Life & Well-Being",
        },
        {
          s: "\"Ben dün futbol oynadım.\" cümlesini İngilizceye çevirin.",
          c: "I played football yesterday.",
          cozum: "\"Dün\" geçmiş zaman ifadesidir. Düzenli fiil olan play, -ed ile \"played\" olur.",
          unite: "Life in the World & Culture",
        },
        {
          s: "\"There isn't ___ milk in the fridge.\" (some / any)",
          c: "any",
          cozum: "Olumsuz cümlelerde genellikle \"any\" kullanılır: There isn't any milk in the fridge.",
          unite: "Family Life & Home",
        },
        {
          s: "En sevdiğiniz dersi İngilizce bir cümleyle yazın.",
          c: "Örnek: My favourite subject is maths.",
          cozum: "\"Favourite\" en sevilen anlamına gelir. \"My favourite subject is...\" kalıbıyla en sevdiğiniz dersi söyleyebilirsiniz.",
          unite: "Classroom Life & Learning",
        },
      ],
      almanca: [
        {
          s: "Cümleyi tamamlayın: \"Er ___ Lehrer.\" (sein)",
          c: "ist",
          cozum: "Er (o, erkek) öznesiyle \"sein\" fiili \"ist\" olur: Er ist Lehrer (O bir öğretmen).",
          unite: "Schulleben & Bildung",
        },
        {
          s: "\"Ich gehe zur Schule.\" cümlesinin anlamı nedir?",
          c: "Okula gidiyorum.",
          cozum: "\"gehen\" gitmek, \"zur Schule\" okula anlamına gelir. Ich gehe zur Schule = Okula gidiyorum.",
          unite: "Schulleben & Bildung",
        },
        {
          s: "Almancada \"Wie alt bist du?\" sorusu ne anlama gelir?",
          c: "Kaç yaşındasın?",
          cozum: "\"Wie alt\" kaç yaşında, \"bist du\" sen ... misin anlamına gelir. Cevap örneği: Ich bin 12 Jahre alt.",
          unite: "Persönliches Leben & Wohlbefinden",
        },
        {
          s: "\"Meine Familie hat vier Personen.\" cümlesini Türkçeye çevirin.",
          c: "Ailemde dört kişi var.",
          cozum: "\"meine Familie\" ailem, \"hat\" sahip olduğu anlamına gelen haben fiilidir. Dört kişiden bahsedildiği için sayı \"vier\" kullanılır.",
          unite: "Familienleben & Zuhause",
        },
        {
          s: "\"Danke schön\" ifadesi ne anlama gelir?",
          c: "Çok teşekkür ederim.",
          cozum: "\"Danke\" teşekkür, \"schön\" güzel anlamına gelir; birlikte nazik bir teşekkür ifadesi oluştururlar.",
          unite: "Klassenleben & Lernen",
        },
      ],
      "din-kulturu": [
        {
          s: "Allah'ın (c.c.) indirdiği dört büyük kitabın adını yazın.",
          c: "Tevrat, Zebur, İncil, Kur'an-ı Kerim.",
          cozum: "Bu dört kitap ilahi kitaplardır. Kur'an-ı Kerim son kitap olup Hz. Muhammed'e (s.a.v.) indirilmiştir.",
          unite: "Peygamber ve İlahi Kitap İnancı",
        },
        {
          s: "Ramazan ayında oruç hangi vakitler arasında tutulur?",
          c: "Sabah imsak ile akşam iftar arasında.",
          cozum: "Oruç, güneşin doğuşundan batışına kadar tutulur. İmsakla başlar, iftarla sona erer.",
          unite: "Ramazan ve Oruç",
        },
        {
          s: "Yalan söylemenin ahlaki açıdan yanlış olmasının iki nedenini yazın.",
          c: "Güveni zedeler ve toplumda huzursuzluk yaratır.",
          cozum: "Yalan, insanlar arasındaki güveni yok eder. Dinimiz yalanı yasaklamış, doğru sözlü olmayı öğütlemiştir.",
          unite: "Ahlaki Davranışlar",
        },
        {
          s: "Hz. Muhammed (s.a.v.) kaç yaşında peygamber olarak görevlendirildi?",
          c: "40 yaşında.",
          cozum: "Hz. Muhammed (s.a.v.) 40 yaşında Hira Mağarası'nda ilk vahyi aldı ve insanları İslam'a davet etmeye başladı.",
          unite: "Peygamberliğinden Önce Hz. Muhammed",
        },
        {
          s: "Camilerdeki minarenin temel işlevi nedir?",
          c: "Ezan okunarak namaz vaktini duyurmaktır.",
          cozum: "Minare, camiye bitişik yüksek yapıdır. Müezzin oradan ezan okur ve topluluğu namaza çağırır.",
          unite: "Kültürümüzdeki Dinî Motifler",
        },
      ],
    },

    7: {
      turkce: [
        {
          s: "\"Başarı, sabırlı çalışmanın sonucudur.\" cümlesindeki temel anlam ilişkisi nedir?",
          c: "Sebep-sonuç ilişkisi.",
          cozum: "Sabırlı çalışma sebep, başarı ise sonuçtur. Aradaki ilişki neden-sonuç (illiyet) ilişkisidir.",
          unite: "Hayat Boyu Gelişim",
        },
        {
          s: "Bir metnin konusu ile ana düşüncesi arasındaki farkı açıklayın.",
          c: "Konu metnin ne hakkında olduğudur; ana düşünce verilmek istenen mesajdır.",
          cozum: "Konu kısa bir öbektir (örn. dostluk). Ana düşünce ise yazarın dostlukla ilgili okura iletmek istediği yargıdır.",
          unite: "Okuma Kültürü",
        },
        {
          s: "\"Bin yıldır seni bekliyorum.\" cümlesinde hangi söz sanatı kullanılmıştır?",
          c: "Mübalağa (abartma).",
          cozum: "Gerçek dışı bir büyütme yapıldığı için mübalağa sanatı kullanılmıştır. Amaç beklemenin uzunluğunu vurgulamaktır.",
          unite: "Türk Sanatı",
        },
        {
          s: "Tezhip sanatının ne olduğunu kısaca açıklayın.",
          c: "Yazma eserlerin altın ve çeşitli renklerle süslenmesidir.",
          cozum: "Tezhip, özellikle Kur'an ve diğer yazma eserlerin kenarlarını ve sayfalarını geometrik veya bitkisel motiflerle süsleme sanatıdır.",
          unite: "Türk Sanatı",
        },
        {
          s: "Çocuk haklarından iki tanesini yazın.",
          c: "Eğitim hakkı, oyun oynama hakkı, korunma hakkı.",
          cozum: "Çocuk Hakları Sözleşmesi'ne göre her çocuk eğitim görme, oyun oynama, sağlıklı yaşama ve korunma hakkına sahiptir.",
          unite: "Hak ve Sorumluluklar",
        },
      ],
      matematik: [
        {
          s: "(-3) × (-4) + 5 işleminin sonucu kaçtır?",
          c: "17",
          cozum: "Önce çarpma yapılır: (-3) × (-4) = 12. Ardından 12 + 5 = 17 bulunur.",
          unite: "Sayılar ve Nicelikler (1)",
        },
        {
          s: "Bir sayının %25'i 18 ise bu sayı kaçtır?",
          c: "72",
          cozum: "Sayıya x dersek 0,25x = 18. x = 18 ÷ 0,25 = 72. Kontrol: 72'nin %25'i 18'dir.",
          unite: "Sayılar ve Nicelikler (2)",
        },
        {
          s: "Tabanı 8 cm, yüksekliği 5 cm olan üçgenin alanı kaç cm²'dir?",
          c: "20 cm²",
          cozum: "Üçgen alanı = (taban × yükseklik) ÷ 2 = (8 × 5) ÷ 2 = 20 cm².",
          unite: "Geometrik Nicelikler (1)",
        },
        {
          s: "2(x - 3) = 4x + 2 denklemini çözün.",
          c: "x = -4",
          cozum: "2x - 6 = 4x + 2 → -8 = 2x → x = -4. Yerine yazarsak iki taraf da -14 olur.",
          unite: "İşlemlerle Cebirsel Düşünme ve Değişimler",
        },
        {
          s: "Bir torbada 3 kırmızı, 2 mavi top vardır. Çekilen topun mavi olma olasılığı kaçtır?",
          c: "2/5",
          cozum: "Toplam 5 top, mavi top 2 tane olduğundan olasılık 2/5'tir.",
          unite: "Veriden Olasılığa",
        },
      ],
      "fen-bilimleri": [
        {
          s: "Yapay uyduların Dünya etrafında dönmesini sağlayan temel kuvvet nedir?",
          c: "Yerçekimi (kütle çekim kuvveti).",
          cozum: "Dünya'nın kütlesi uyduyu kendine çeker. Uydunun ileri hızı ile yerçekimi birleşince uydu yörüngede kalır.",
          unite: "Uzay Çağı",
        },
        {
          s: "Potansiyel enerji ile kinetik enerji farkını bir örnekle açıklayın.",
          c: "Yüksekten bırakılan cisim yukarıda potansiyel, düşerken kinetik enerji taşır.",
          cozum: "Potansiyel enerji konuma bağlıdır. Cisim düştükçe potansiyel enerjisi kinetik (hareket) enerjiye dönüşür.",
          unite: "Kuvvet ve Enerjiyi Keşfedelim",
        },
        {
          s: "Sindirim sisteminin temel görevi nedir?",
          c: "Besinleri parçalayıp emilebilir besin öğelerine dönüştürmektir.",
          cozum: "Ağızda başlayan sindirim, mide ve ince bağırsakta devam eder. Besinler küçük moleküllere ayrılır ve kana emilir.",
          unite: "Vücudumuzdaki Sistemler",
        },
        {
          s: "İçbükey (konkav) mercek hangi göz kusurunu düzeltir?",
          c: "Miyop (yakın görüşlülük).",
          cozum: "Miyop gözde uzaktaki cisimlerin görüntüsü retina önünde oluşur. Dağıtıcı olan içbükey mercek görüntüyü geriye, retina üzerine taşır.",
          unite: "Işığın Kırılması ve Mercekler",
        },
        {
          s: "Cam çubuk yün kumaşa sürtüldüğünde ne olur? Açıklayın.",
          c: "Cam negatif, yün pozitif yüklenir; aralarında çekim oluşur.",
          cozum: "Sürtünmeyle elektronlar yünden cama geçer. Cam fazla elektronla negatif, yün elektron kaybettiği için pozitif yüklenir; zıt yükler birbirini çeker.",
          unite: "Elektriklenme",
        },
      ],
      "sosyal-bilgiler": [
        {
          s: "Coğrafi konumun iklim üzerindeki etkisine bir örnek verin.",
          c: "Ekvatora yakın yerler sıcak, yüksek rakımlı yerler soğuk olur.",
          cozum: "Ekvator çevresinde Güneş ışınları daha dik gelir; kutuplara doğru eğiklik artar. Rakım arttıkça da sıcaklık düşer.",
          unite: "Evimiz Dünya",
        },
        {
          s: "Türkiye'nin en uzun nehri hangisidir?",
          c: "Kızılırmak.",
          cozum: "Kızılırmak yaklaşık 1 355 km uzunluğuyla Türkiye'nin en uzun nehridir; Karadeniz'e dökülür.",
          unite: "Evimiz Dünya",
        },
        {
          s: "TBMM hangi yıl açıldı? İlk başkanı kimdir?",
          c: "1920 yılında; ilk başkanı Mustafa Kemal Atatürk'tür.",
          cozum: "Türkiye Büyük Millet Meclisi 23 Nisan 1920'de Ankara'da açıldı. İlk başkan seçilen Mustafa Kemal Atatürk oldu.",
          unite: "Yaşayan Demokrasimiz",
        },
        {
          s: "Enflasyon nedir? Kısaca açıklayın.",
          c: "Fiyatların genel düzeyinin sürekli artması ve paranın alım gücünün azalmasıdır.",
          cozum: "Enflasyon artınca aynı miktar para ile daha az mal alınabilir. Bu durum özellikle sabit gelirlileri etkiler.",
          unite: "Hayatımızdaki Ekonomi",
        },
        {
          s: "Sosyal medyada güvenli olmak için üç kural yazın.",
          c: "Kişisel bilgileri paylaşmamak, yabancılarla görüşmemek, şüpheli bağlantılara tıklamamak.",
          cozum: "Adres, telefon ve okul gibi bilgiler gizli tutulmalı; tanınmayan kişilerin istekleri reddedilmeli, güvenilmeyen bağlantılar açılmamalıdır.",
          unite: "Teknoloji ve Sosyal Bilimler",
        },
      ],
      ingilizce: [
        {
          s: "Cümleyi tamamlayın: \"If it rains, we ___ at home.\"",
          c: "will stay",
          cozum: "Birinci tip koşul cümlelerinde \"if + şimdiki zaman\", ana cümlede \"will + yalın fiil\" kullanılır: If it rains, we will stay at home.",
          unite: "Life in Nature & Global Problems",
        },
        {
          s: "\"Good\" sözcüğünün karşılaştırmalı hâli (comparative) nedir?",
          c: "better",
          cozum: "\"Good\" düzensiz sıfattır: comparative \"better\", superlative \"the best\" olur.",
          unite: "Personal Life & Well-Being",
        },
        {
          s: "\"Bu kitap onunkinden daha ilginç.\" cümlesini İngilizceye çevirin.",
          c: "This book is more interesting than his/hers.",
          cozum: "İlginç (interesting) iki heceli bir sıfat olduğu için karşılaştırmada \"more interesting than\" yapısı kullanılır.",
          unite: "Classroom Life & Learning",
        },
        {
          s: "\"I have lived here ___ 2020.\" (for / since)",
          c: "since",
          cozum: "Belirli bir başlangıç noktası (2020 yılı) için \"since\" kullanılır. Süre ifadesi olsaydı \"for\" gelirdi: for five years.",
          unite: "Life in the Neighbourhood & City",
        },
        {
          s: "Üç çevre sorunu ve bir çözüm önerisi yazın.",
          c: "Hava kirliliği, su kirliliği, ormansızlaşma; çözüm: ağaç dikmek ve geri dönüşüm yapmak.",
          cozum: "Çevre sorunlarının azaltılması için enerji tasarrufu, geri dönüşüm, toplu taşıma kullanımı ve ağaçlandırma gibi bireysel ve toplumsal önlemler alınabilir.",
          unite: "Life in Nature & Global Problems",
        },
      ],
      almanca: [
        {
          s: "Cümleyi tamamlayın: \"Wenn es regnet, ___ ich zu Hause.\" (bleiben)",
          c: "bleibe",
          cozum: "Wenn'li cümlede fiil sona, ana cümlede özneden sonra gelir: Wenn es regnet, bleibe ich zu Hause.",
          unite: "Leben in der Natur",
        },
        {
          s: "\"Ich habe einen Hund.\" cümlesini Türkçeye çevirin.",
          c: "Bir köpeğim var.",
          cozum: "Ich habe = benim ... var, einen Hund = bir köpek. Hayvanlar Almancada \"Hund\" (köpek), \"Katze\" (kedi) gibi isimlerle anlatılır.",
          unite: "Familienleben & Zuhause",
        },
        {
          s: "Almancada \"Wie viel kostet das?\" sorusu ne anlama gelir?",
          c: "Bu ne kadar? / Fiyatı ne kadar?",
          cozum: "\"Wie viel\" ne kadar, \"kostet\" maliyeti olan anlamına gelir. Alışverişte fiyat sormak için kullanılır.",
          unite: "Leben in der Nachbarschaft & in der Stadt",
        },
        {
          s: "\"Der Zug fährt nach Ankara.\" cümlesinin anlamı nedir?",
          c: "Tren Ankara'ya gidiyor.",
          cozum: "\"der Zug\" tren, \"fahren\" gitmek/seyah etmek, \"nach Ankara\" Ankara'ya doğru anlamına gelir.",
          unite: "Leben in der Welt & Kultur",
        },
        {
          s: "\"umweltfreundlich\" sözcüğünün anlamı nedir?",
          c: "Çevre dostu.",
          cozum: "\"Umwelt\" çevre, \"freundlich\" dostane anlamına gelir. Birleşik sözcük çevreye zararı olmayan ürün ve davranışları tanımlar.",
          unite: "Leben in der Natur",
        },
      ],
      "din-kulturu": [
        {
          s: "Meleklerin görevlerinden birini yazın.",
          c: "Vahiy getirmek veya amelleri kaydetmek.",
          cozum: "Cebrail (a.s.) peygamberlere vahiy getirmiştir. Kiramen Kâtibin melekleri ise insanların yaptıklarını kaydeder.",
          unite: "Melek ve Ahiret İnancı",
        },
        {
          s: "Hac ile umre arasındaki temel farkı yazın.",
          c: "Hac Zilhicce ayında yapılır ve farzdır; umre yılın her zamanı yapılabilir.",
          cozum: "Hac, belirli aylarda Arafat'ta duruşu da içeren farz bir ibadettir. Umre ise Kabe'yi ziyaret ibadetidir, sünnettir ve her zaman yapılabilir.",
          unite: "Hac, Umre ve Kurban",
        },
        {
          s: "Kurban Bayramı hangi ayda kutlanır?",
          c: "Zilhicce ayında.",
          cozum: "Kurban Bayramı, hicri takvimin Zilhicce ayının 10. günü başlar ve dört gün sürer. Hac menâsiki de bu ayda yapılır.",
          unite: "Hac, Umre ve Kurban",
        },
        {
          s: "Hz. Muhammed'in (s.a.v.) peygamber olarak gönderilmesinin amacı nedir?",
          c: "İlahi mesajı iletmek ve insanları doğru yola çağırmaktır.",
          cozum: "Peygamberler Allah'ın emirlerini insanlara ulaştırır, onları güzel ahlaka ve doğru inanca davet eder.",
          unite: "Peygamber Olarak Hz. Muhammed",
        },
        {
          s: "Yaşayan dünya dinlerinden üçünün adını yazın.",
          c: "İslam, Hristiyanlık, Yahudilik.",
          cozum: "Dünyada yaygın olan dinler arasında İslam, Hristiyanlık, Yahudilik, Budizm ve Hinduizm sayılabilir.",
          unite: "Yaşayan Dünya Dinleri",
        },
      ],
    },

    8: {
      turkce: [
        {
          s: "\"Vatanını seven, onu geliştirmek için çalışır.\" cümlesinden çıkarılacak ana düşünce nedir?",
          c: "Vatan sevgisi sözle değil, çalışarak gösterilir.",
          cozum: "Cümlede sevginin somut bir eyleme (çalışmaya) bağlandığı vurgulanmıştır. Ana düşünce bu yargıdır.",
          unite: "Vatan Sevgisi",
        },
        {
          s: "Bir yazının giriş, gelişme ve sonuç bölümlerinden oluşmasına ne ad verilir?",
          c: "Metin yapısı (kompozisyon planı).",
          cozum: "Düşüncelerin düzenli sunulması için metin giriş, gelişme ve sonuç bölümlerine ayrılır. Buna metin yapısı veya kompozisyon planı denir.",
          unite: "Akademik Düşünme Dünyası",
        },
        {
          s: "Türk destanlarından üç tanesini yazın.",
          c: "Oğuz Kağan, Alp Er Tunga, Manas.",
          cozum: "Türk edebiyatında Oğuz Kağan, Alp Er Tunga, Manas gibi destanlar kahramanlık ve milli değerleri anlatır.",
          unite: "Türk Hikâye Geleneği ve Destanları",
        },
        {
          s: "Akademik bir metinde kaynak göstermenin amacı nedir?",
          c: "Bilginin kaynağını belirtmek, intihali önlemek ve okura güven vermektir.",
          cozum: "Kaynak göstermek, kullanılan bilginin nereden alındığını açıkça belirtir. Bu, bilimsel dürüstlüğün ve güvenilirliğin temelidir.",
          unite: "Akademik Düşünme Dünyası",
        },
        {
          s: "\"Doğayı korumak, geleceğe yatırımdır.\" sözünden hareketle bir çözüm önerisi yazın.",
          c: "Geri dönüşüm yapmak, ağaç dikmek, atıkları azaltmak.",
          cozum: "Doğal kaynakları korumak için atık azaltma, geri dönüşüm, yenilenebilir enerji kullanımı ve ağaçlandırma gibi adımlar atılabilir.",
          unite: "Doğa ve İnsan",
        },
      ],
      matematik: [
        {
          s: "√81 + 3² işleminin sonucu kaçtır?",
          c: "18",
          cozum: "√81 = 9, 3² = 9 olduğundan 9 + 9 = 18 bulunur.",
          unite: "Sayılar ve Nicelikler",
        },
        {
          s: "400 TL'lik bir ürün %20 indirimle satılıyor. Satış fiyatı kaç TL'dir?",
          c: "320 TL",
          cozum: "İndirim miktarı 400 × 0,20 = 80 TL. Satış fiyatı 400 - 80 = 320 TL (veya 400 × 0,80).",
          unite: "Cebirsel Düşünme ve Değişimler",
        },
        {
          s: "Köşegeni 10 cm, bir kenarı 6 cm olan dikdörtgenin diğer kenarı kaç cm'dir?",
          c: "8 cm",
          cozum: "Pisagor bağıntısında 6² + x² = 10² → 36 + x² = 100 → x² = 64 → x = 8 cm.",
          unite: "Geometrik Nicelikler",
        },
        {
          s: "x² - 5x + 6 = 0 denkleminin kökleri nelerdir?",
          c: "x = 2 ve x = 3",
          cozum: "x² - 5x + 6 = (x - 2)(x - 3) = 0. Çarpanlardan biri sıfır olacağından x = 2 veya x = 3.",
          unite: "Cebirsel Düşünme ve Değişimler",
        },
        {
          s: "Altı öğrencinin test puanları: 70, 80, 85, 90, 75, 80. Bu verilerin medyanı kaçtır?",
          c: "80",
          cozum: "Veriler sıralanır: 70, 75, 80, 80, 85, 90. Veri sayısı çift olduğundan ortadaki iki değerin ortalaması (80 + 80) ÷ 2 = 80'dir.",
          unite: "İstatistiksel Araştırma Süreci",
        },
      ],
      "fen-bilimleri": [
        {
          s: "Mevsimlerin oluşmasının temel nedeni nedir?",
          c: "Dünya ekseninin eğik olması ve Güneş etrafında dolanmasıdır.",
          cozum: "Dünya 23,5° eğik ekseniyle Güneş etrafında döner. Yılın farklı zamanlarında yarıkürelerin Güneş'e dönüklüğü değişir; mevsimler böyle oluşur.",
          unite: "Mevsimler ve İklim",
        },
        {
          s: "Bir kaldıracın kol uzunluğu artırılırsa gereken kuvvet nasıl değişir?",
          c: "Azalır; daha az kuvvetle aynı yük kaldırılır.",
          cozum: "Tork = kuvvet × kol uzunluğudur. Kol uzadıkça aynı torku oluşturmak için gereken kuvvet azalır.",
          unite: "Yaşamı Kolaylaştıran Kuvvet",
        },
        {
          s: "Mitoz ile mayoz bölünme arasındaki temel fark nedir?",
          c: "Mitozda kromozom sayısı korunur; mayozda yarıya iner.",
          cozum: "Mitozda iki özdeş vücut hücresi oluşur. Mayozda ise kromozom sayısı yarıya inen dört üreme hücresi oluşur.",
          unite: "Yaşamın Gizemi",
        },
        {
          s: "Yankının duyulabilmesi için sesi yansıtan engelin en az kaç metre uzakta olması gerekir?",
          c: "Yaklaşık 17 metre.",
          cozum: "Kulak iki sesi ayırt edebilmek için arada en az 0,1 saniye olmalıdır. Ses hızı yaklaşık 340 m/s olduğundan (340 × 0,1) ÷ 2 = 17 m bulunur.",
          unite: "Sesin Dünyası",
        },
        {
          s: "Periyodik tabloda aynı gruptaki elementlerin ortak özelliği nedir?",
          c: "Aynı sayıda değerlik elektronları vardır; benzer kimyasal özellik gösterirler.",
          cozum: "Gruplar dikey sütunlardır. Aynı gruptaki elementlerin son yörüngesindeki elektron sayısı aynı olduğundan tepkimeye girme biçimleri benzerdir.",
          unite: "Periyodik Tablo ve Maddenin Etkileşimi",
        },
      ],
      "inkilap-tarihi": [
        {
          s: "Mustafa Kemal Atatürk'ün doğum yeri ve yılı nedir?",
          c: "Selanik, 1881.",
          cozum: "Atatürk 1881'de Selanik'te doğdu. Ailesi daha sonra İstanbul'a taşındı; eğitimi burada devam etti.",
          unite: "Mustafa Kemal'in Hayatı",
        },
        {
          s: "I. Dünya Savaşı hangi yıllar arasında yapılmıştır?",
          c: "1914 - 1918 yılları arasında.",
          cozum: "Savaş 1914'te başladı, 1918'de imzalanan Mondros Ateşkes Antlaşması'yla sona erdi. Osmanlı Devleti savaşa dahil oldu.",
          unite: "Birinci Dünya Savaşı",
        },
        {
          s: "Sivas Kongresi hangi yıl toplanmış ve hangi örgüt kurulmuştur?",
          c: "1919'da; Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti.",
          cozum: "4-11 Eylül 1919'da toplanan Sivas Kongresi'nde bölgesel cemiyetler birleştirilerek Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti kuruldu.",
          unite: "Millî Mücadele",
        },
        {
          s: "Türkiye Cumhuriyeti hangi tarihte ilan edildi?",
          c: "29 Ekim 1923.",
          cozum: "29 Ekim 1923'te TBMM'de cumhuriyet ilan edildi ve Mustafa Kemal Atatürk ilk cumhurbaşkanı seçildi.",
          unite: "Türkiye Cumhuriyeti'nin Kuruluşu ve İnkılaplar",
        },
        {
          s: "Atatürk'ün yaptığı inkılapların amacını bir örnekle açıklayın.",
          c: "Toplumu çağdaşlaştırmaktır; örn. 1928'de Harf İnkılabı ile Latin alfabesine geçilmiştir.",
          cozum: "İnkılaplar, Osmanlı'dan kalan geri kalmışlığı aşıp modern, laik ve çağdaş bir toplum oluşturmayı hedefliyordu. Harf inkılabı okuryazarlığı kolaylaştırdı.",
          unite: "Türkiye Cumhuriyeti'nin Kuruluşu ve İnkılaplar",
        },
      ],
      ingilizce: [
        {
          s: "Cümleyi tamamlayın: \"I ___ never been to London.\"",
          c: "have",
          cozum: "Present perfect tense'de I öznesiyle \"have\" kullanılır: I have never been to London.",
          unite: "Life in the World & Culture",
        },
        {
          s: "\"They built this bridge in 1990.\" cümlesini edilgen (passive) yapıya çevirin.",
          c: "This bridge was built in 1990.",
          cozum: "Edilgen yapıda nesne özne olur, \"was/were + past participle\" kullanılır. Bridge tekil ve geçmiş zaman olduğu için \"was built\" gelir.",
          unite: "Classroom Life & Learning",
        },
        {
          s: "\"Sınavdan önce çalışmam gerekiyor.\" cümlesini İngilizceye çevirin.",
          c: "I need to study before the exam.",
          cozum: "\"need to + yalın fiil\" gereklilik bildirir. \"before the exam\" sınavdan önce anlamına gelir.",
          unite: "School Life & Education",
        },
        {
          s: "Cümleyi tamamlayın: \"By the time we arrived, the film ___.\" (start)",
          c: "had started",
          cozum: "Geçmişte bir olaydan önce gerçekleşen eylem için past perfect kullanılır: had started.",
          unite: "Life in the Universe & Future",
        },
        {
          s: "\"going to\" yapısını kullanarak gelecek için bir plan cümlesi yazın.",
          c: "Örnek: I am going to study medicine at university.",
          cozum: "\"be going to + yalın fiil\" önceden planlanmış gelecek eylemleri anlatır. Örneğin \"I am going to visit my grandparents.\"",
          unite: "Life in the Universe & Future",
        },
      ],
      almanca: [
        {
          s: "Cümleyi tamamlayın: \"Ich ___ einen Brief geschrieben.\" (haben / sein)",
          c: "habe",
          cozum: "Perfekt zamanında \"schreiben\" (yazmak) fiili \"haben\" ile çekimlenir: Ich habe einen Brief geschrieben (Bir mektup yazdım).",
          unite: "Klassenleben & Lernen",
        },
        {
          s: "\"Wenn ich mehr Zeit hätte, würde ich mehr lesen.\" cümlesinin anlamı nedir?",
          c: "Daha fazla zamanım olsaydı daha çok okurdum.",
          cozum: "Bu cümle gerçek dışı bir koşulu anlatır (Konjunktiv II). \"hätte\" sahip olsaydım, \"würde lesen\" okurdum anlamına gelir.",
          unite: "Leben im Universum & in der Zukunft",
        },
        {
          s: "Almancada \"die Zukunft\" ne anlama gelir?",
          c: "Gelecek.",
          cozum: "\"die Zukunft\" gelecek zaman anlamına gelir. \"in der Zukunft\" ise gelecekte demektir.",
          unite: "Leben im Universum & in der Zukunft",
        },
        {
          s: "\"Ich möchte Arzt werden.\" cümlesini Türkçeye çevirin.",
          c: "Doktor olmak istiyorum.",
          cozum: "\"möchte\" istiyorum, \"Arzt\" doktor, \"werden\" olmak anlamına gelir. Meslek hedeflerini bu yapıyla anlatabiliriz.",
          unite: "Schulleben & Bildung",
        },
        {
          s: "\"Die Sonne scheint.\" cümlesinin anlamı nedir?",
          c: "Güneş parlıyor (ışık saçıyor).",
          cozum: "\"die Sonne\" güneş, \"scheinen\" parlamak/ışık saçmak fiilidir. Die Sonne scheint = Güneş parlıyor.",
          unite: "Leben in der Natur",
        },
      ],
      "din-kulturu": [
        {
          s: "Kader inancı ne anlama gelir? Kısaca açıklayın.",
          c: "Her şeyin Allah'ın bilgi, irade ve yaratmasıyla gerçekleştiğine inanmaktır.",
          cozum: "Kader, Allah'ın her şeyi önceden bilmesi ve takdir etmesidir. Bu inanç, insanın sorumluluğunu ve özgür iradesini ortadan kaldırmaz; insan yaptıklarından sorumludur.",
          unite: "Kader İnancı",
        },
        {
          s: "Zekât ile sadaka arasındaki temel fark nedir?",
          c: "Zekât farz ve belli bir ölçüye bağlıdır; sadaka gönüllü ve miktarı serbesttir.",
          cozum: "Zekât, belirli bir servet sınırını (nisap) geçen Müslümanın vermekle yükümlü olduğu bir ibadettir. Sadaka ise kişinin gönüllü olarak verdiği yardımdır.",
          unite: "Zekât ve Sadaka",
        },
        {
          s: "Zekâtın farz olması için gereken altın miktarı (nisap) kaç gramdır?",
          c: "85 gram altın (veya karşılığı kadar mal).",
          cozum: "Nisap sınırı yaklaşık 85 gram altın veya bunun değerindeki maldır. Bu miktara sahip olan ve bir yılını dolduran kişi zekât verir.",
          unite: "Zekât ve Sadaka",
        },
        {
          s: "Kur'an-ı Kerim'in ilk indirilen ayetleri hangi surede yer alır?",
          c: "Alak Suresi'nde.",
          cozum: "Kur'an'ın ilk beş ayeti 96. sure olan Alak Suresi'nde indirilmiştir: \"Yaratan Rabbinin adıyla oku!\"",
          unite: "Kur'an ve İnsan",
        },
        {
          s: "Müslüman bilim insanlarından birini ve katkısını yazın.",
          c: "İbn-i Sina: tıp alanında \"el-Kanun fi't-Tıb\" adlı eseri yazmıştır.",
          cozum: "İbn-i Sina tıp, felsefe ve doğa bilimlerinde önemli eserler vermiştir. El-Ceziri'nin makineleri, İbn-i Heysem'in optik çalışmaları da örnek verilebilir.",
          unite: "Müslümanların Bilim ve Kültüre Katkısı",
        },
      ],
    },
  };

  function sinifSorulari(sinifId) {
    return SORULAR[String(sinifId)] || {};
  }

  function dersler(sinifId) {
    return Object.keys(sinifSorulari(sinifId));
  }

  function sorulariAl(sinifId, dersSlug) {
    const liste = sinifSorulari(sinifId)[dersSlug];
    return Array.isArray(liste) ? liste.slice() : [];
  }

  function soruSayisi(sinifId, dersSlug) {
    return sorulariAl(sinifId, dersSlug).length;
  }

  window.Yazili = {
    SORULAR: SORULAR,
    dersler: dersler,
    sorulariAl: sorulariAl,
    soruSayisi: soruSayisi,
  };
})();
