/* Bütün rakamlar proje notlarından alındı (kaynak listesi her ürünün altında).
   Derleme: 7 Aralık 2026. Test sayıları, notta yazan o günkü koşu sonuçlarıdır. */
window.VERI = {
  genelOzet: 'Her sayı, o gün koşulmuş testin ya da yapılmış denetimin kaydından geliyor. Tıkla, ürünün bütün turlarını gör.',
  yontem: [
    ['0', 'kırık testle yayın', 'Bir ürün kırmızı testle çıkmıyor. Saker 21 Ekim, Defter 20 Ekim tam koşusunda kırık sıfır.'],
    ['35 / 8 / 0', 'onay, düzeltme, red', 'Saker gece turunda Baş Denetçi her bulguyu kendisi yeniden denedi.'],
    ['6', 'gerçek reklamla sınav', 'Kestly, gerçek bir müşterinin geçmiş 6 reklamı üzerinde geriye dönük sınandı.'],
    ['40 / 40', 'gizli testli sınav', 'Defter, kendi geçmişindeki 10 gerçek hatayla, çözümü görmeden sınandı.']
  ],
  yol: [
    ['24 Eylül', 'saker', 'Saker\'in ilk sürümü: giriş, iki adımlı doğrulama, portföy'],
    ['26 Eylül', 'saker', 'İlk denetim 2 kritik buldu; aynı gün iki düzeltme sürümü'],
    ['30 Eylül', 'saker', 'Dört ajanlı test ekibi ve güvenlik denemesi'],
    ['7 Ekim', 'kestly', 'Reklam denetim motoru 11/11 testle canlı'],
    ['12 Ekim', 'defter', 'Defter doğdu: 10.698 test aktarıldı, 211 kırık sıfırlandı'],
    ['12-13 Ekim', 'saker', 'Gece turları: 35 onay, 8 düzeltme, 0 red'],
    ['16-20 Ekim', 'defter', 'Üç gece otopilot turu; 9.930 test geçti, 0 kırık'],
    ['21 Ekim', 'saker', 'En geniş koşu: 909 Node + 621 Python testi'],
    ['4 Kasım', 'kestly', 'İlk gerçek müşteri hesabının raporu'],
    ['6-7 Kasım', 'defter', 'Gizli testli kod sınavı: 40 denemenin 40\'ı geçti'],
    ['16-17 Kasım', 'kestly', 'Kaynaklı karar motoru, 789 test'],
    ['19 Kasım', 'kestly', 'Gerçek reklamlarla sınav: kötü 3 reklamın 3\'ü yakalandı']
  ],
  urunler: {
    saker: {
      ad: 'Saker',
      kisa: 'Kendi sitesinden satan mağazaları bulur, kanıtlarıyla değerlendirir, ilk mesajı hazırlar.',
      ana: [['909', 'Node testi, 21 Ekim, kırık 0'], ['35 / 0', 'denetçi onayı / red, 12 Ekim'], ['81 → 92', 'telefon hız puanı']],
      ozet: 'Müşteri avı ve satış portföyü sistemi. Her sabah aday bulur, sorunlarını kanıtıyla çıkarır, getiriyi hesaplar, mesaj taslağını onaya koyar. Gönder düğmesine sen basarsın.',
      kunye: [['İlk sürüm', '24 Eylül 2026'], ['Son masaüstü sürümü', '0.1.22.29'], ['Kayıtlı değişiklik', '532'], ['Çalıştığı yer', 'Mac, Windows, web']],
      seritler: [['33 → 909', 'Node testi, 5 → 21 Ekim'], ['621', 'Python testi, 21 Ekim'], ['14', 'kayıtlı denetim turu'], ['0', 'kırık test, 21 Ekim']],
      cizelge: [
        ['24 Eylül', 'İlk sürüm: giriş, iki adımlı doğrulama, portföy'],
        ['26 Eylül', 'İlk denetim 2 kritik buldu; aynı gün 0.1.1 ve 0.1.2'],
        ['30 Eylül', '0.1.5: dört ajanlı test ekibi ve güvenlik denemesi'],
        ['4 Ekim', 'Canlı site denetimi, erişilebilirlik ihlali 0'],
        ['6 Ekim', 'Mesaj taslakları için hakem bağlandı'],
        ['8 Ekim', 'Bağımsız denetim; yüksek riskli paket 3 → 0'],
        ['12-13 Ekim', 'İki gece turu: 35 onay, 8 düzeltme, 0 red'],
        ['21 Ekim', 'En geniş test koşusu ve 71 bulguluk derin tarama'],
        ['27 Ekim', 'Son masaüstü sürümü 0.1.22.29']
      ],
      grafik: {
        baslik: 'Test sayısı nasıl büyüdü',
        aciklama: 'Node/JS testleri, o gün koşulan sonuç. Hepsinde kalan test sıfır.',
        tur: 'cubuk',
        satirlar: [['5 Ekim', 33], ['8 Ekim', 314], ['12 Ekim', 577], ['13 Ekim', 693], ['14 Ekim', 712], ['16 Ekim', 834], ['19 Ekim', 885], ['21 Ekim', 909]]
      },
      testler: {
        baslik: 'Testlerin tamamı',
        aciklama: 'Her satır o gün koşulan testlerin sonucu. Hepsinde kalan test sıfır.',
        basliklar: ['Tarih', 'Geçen test', 'Not'],
        sayi: [1],
        satirlar: [
          ['5 Ekim', '33 Node + 79 Python', 'hata avı sonrası'],
          ['8 Ekim', '314 JS + 41 SQL + 266 veri + 105 Sake', 'bağımsız denetim onarımı'],
          ['12 Ekim', '577', 'sürüm 0.1.22.14'],
          ['13 Ekim', '693', 'sürüm 0.1.22.16'],
          ['14 Ekim', '712', 'sürüm 0.1.22.17'],
          ['16 Ekim', '834 + Python', 'gece turu'],
          ['19 Ekim', '885 + 50', 'birleşik prova'],
          ['21 Ekim', '909 Node + 621 Python + 50 masaüstü', 'en geniş koşu']
        ]
      },
      denetim: {
        aciklama: 'Kodu yazan değil, ayrı bir denetçi ajan baktı. Bulgular önem derecesine göre.',
        basliklar: ['Tarih', 'Kim baktı', 'Ne buldu', 'Sonuç'],
        satirlar: [
          ['26 Eylül', 'Denetçi ajan', '2 kritik, 9 önemli, 26 küçük', 'çoğu iki gün içinde kapandı'],
          ['28 Eylül', 'Denetçi ajan', '0 kritik, 1 gerçek hata', '—'],
          ['30 Eylül', 'Güvenlik denemesi', '0 kritik, 0 yüksek, 1 orta, 4 düşük', 'saldırı denemelerinin hepsi sağlam'],
          ['30 Eylül', 'Son denetim 0.1.5', '4 küçük hata', '4 düzeltildi'],
          ['4 Ekim', 'Canlı site taraması', '0 kritik, 5 orta, 9 düşük', 'erişilebilirlik ihlali 0'],
          ['≈6 Ekim', 'Dört kollu denetim', 'arayüzde 2 kritik', 'kritiklerin ve önemlilerin hepsi düzeltildi'],
          ['8 Ekim', 'Bağımsız denetim', '0 kritik, 4 önemli, 5 küçük', 'yüksek riskli paket 3 → 0'],
          ['12 Ekim', 'Altı ajan + Baş Denetçi', '43 iş incelendi', '35 onay, 8 düzeltme, 0 red'],
          ['13 Ekim', 'Baş Denetçi, 2 tur', '4 düzeltme', 'hepsi düzeltildi'],
          ['19 Ekim', 'Güvenlik + masaüstü + site', '0 kritik, 0 yüksek, 2 orta', 'iki orta düzeltildi; 34 sayfa iki genişlikte'],
          ['21 Ekim', 'Derin hata taraması', '7 yüksek, 34 orta, 30 düşük', '0.1.22.27 ile kapatıldı'],
          ['21 Ekim', 'Güvenlik denetimi', '0 kritik, 0 yüksek', 'veri erişim kuralı 44 tablonun hepsinde açık']
        ]
      },
      olcumler: [
        { ad: 'Telefon hız puanı (ana sayfa)', deger: '81 → 92', yuzde: 92, not: 'Açılış 4,0 sn → 2,8 sn, 16 Ekim ölçümü' },
        { ad: 'Canlı sitede açılan sayfa', deger: '54 / 54', yuzde: 100, not: 'Kırık bağlantı yok, 12 Ekim' },
        { ad: 'Erişilebilirlik ihlali', deger: '0', not: 'Otomatik erişilebilirlik taraması, 4 Ekim' },
        { ad: 'Veri erişim kuralı açık tablo', deger: '44 / 44', yuzde: 100, not: '21 Ekim güvenlik denetimi' },
        { ad: 'Kişisel veri temizliği', deger: '136 hatalı eşleşme yakalandı', vurgu: true, not: 'Kimlik numarasının telefon sanıldığı 136 kayıt, gerçek silmeden önce durduruldu (21 Ekim)' }
      ],
      kaynaklar: ['Saker/README.md', 'hata-avi-2026-10-05.md', 'denetim-2026-09-26.md', 'denetim-2026-09-28.md', 'guvenlik-deneme-2026-09-30.md', 'son-denetim-0.1.5.md', 'denetim-site-2026-10-04/rapor.md', 'denetim-0121/', 'jev-hakem-2026-10-06.md', 'denetim-2026-10-08/onarim.md', 'gece-2026-10-12/SABAH-RAPORU.md', 'gece-2026-10-13/denetim.md', 'yayin-012214.md … yayin-012217.md', 'gun-2026-10-16/GECE-OZETI.md', 'gece-2026-10-19/SABAH-OZETI.md', 'arastirma-2026-10-21/SABAH-RAPORU.md', 'depo kaydı (git)']
    },

    kestly: {
      ad: 'Kestly',
      kisa: 'Reklam hesabını okur, boşa giden bütçeyi bulur, her öneriyi kanıtına bağlar.',
      ana: [['3 / 3', 'kötü reklam erken yakalandı'], ['0', 'yanlış alarm'], ['11 → 809', 'test, 7 Ekim → 19 Kasım']],
      ozet: 'Instagram ve Facebook reklamlarını yöneten iç araç. Reklam öncesi karneyle başlar, hesabı okur, boşa giden bütçeyi gösterir; her öneri kanıtına bağlıdır.',
      kunye: [['İlk canlı', '7 Ekim 2026'], ['Adı Kestly oldu', '8 Ekim'], ['Son yayın', '19 Kasım'], ['İşletme türü', '5']],
      seritler: [['809', 'test geçti, 19 Kasım'], ['3 / 3', 'kötü reklam yakalandı'], ['0', 'iyi reklamda yanlış alarm'], ['9', 'kayıtlı denetim turu']],
      cizelge: [
        ['7 Ekim', 'Reklam denetim motoru 11/11 test, güvenlik denetimi, canlı'],
        ['8 Ekim', 'Adı Kestly; ilk gerçek veriyle deneme'],
        ['11 Ekim', 'Beş işletme türüyle canlı'],
        ['12 Ekim', '3 yüksek hata bulundu, aynı gün kapandı'],
        ['14 Ekim', 'Yedi kontrollü onay kapısı canlıda'],
        ['30 Ekim', 'Yedi sayfalık tanıtım sitesi'],
        ['4 Kasım', 'İlk gerçek müşteri hesabının raporu'],
        ['11 Kasım', 'Derin denetim sonrası 3 tur düzeltme'],
        ['16-17 Kasım', 'Meta kaynaklı karar motoru, 789 test'],
        ['19 Kasım', 'Deney hafızası, gerçek reklamlarla sınav, 809 test']
      ],
      grafik: {
        baslik: 'Kötü reklam kaçıncı günde yakalandı',
        aciklama: 'İlk 14 gün. Nokta, Kestly\'nin "durdur" dediği gün.',
        tur: 'iz', en: 14,
        satirlar: [['Kötü reklam 1', 8, '%94 güven'], ['Kötü reklam 2', 12, '%90 güven'], ['Kötü reklam 3', 10, '%91 güven']]
      },
      testler: {
        baslik: 'Gerçek reklamlarla sınav',
        aciklama: 'Gerçek bir müşterinin geçmiş 6 reklamı, sonucu bilinmiyormuş gibi gün gün yeniden oynatıldı. Kestly kötü olanı kaçıncı günde fark etti?',
        basliklar: ['Reklam', 'Kestly ne dedi', 'Hangi gün', 'Güven'],
        sayi: [2, 3],
        satirlar: [
          ['Kötü reklam 1', 'durdur', '8. gün', '%94'],
          ['Kötü reklam 2', 'durdur', '12. gün', '%90'],
          ['Kötü reklam 3', 'durdur', '10. gün', '%91'],
          ['İyi reklam 1-3', 'devam', '—', 'yanlış alarm 0']
        ]
      },
      denetim: {
        aciklama: 'Her yayından önce ayrı bir denetçi ajan baktı; bulunanlar düzeltilmeden çıkılmadı.',
        basliklar: ['Tarih', 'Kim baktı', 'Ne buldu', 'Sonuç'],
        satirlar: [
          ['7 Ekim', 'Güvenlik denetimi', '0 kritik, 1 yüksek', 'yayından önce düzeltildi'],
          ['7 Ekim', 'Baş Denetçi (tanıtım metni)', '4 yanıltıcı ifade', '4 düzeltildi'],
          ['12 Ekim', 'Kontrol ajanı + Baş Denetçi', '3 yüksek', 'aynı gün canlıda kapandı'],
          ['13 Ekim', 'Baş Denetçi', '1 yeni hata', 'düzeltildi'],
          ['20-21 Ekim', 'Derin tarama', '2 yüksek rakam hatası + 2 güvenlik', '0.1.22.27 ile kapandı'],
          ['10 Kasım', 'Derin kod denetimi', 'güvenlik 22 (0 kritik), doğruluk 25', '3 turda düzeltildi, 11 Kasım canlı'],
          ['16 Kasım', 'Bağımsız denetçi', '5 kod + 7 tasarım bulgusu', 'hepsi kapandı'],
          ['16-17 Kasım', 'Bağımsız denetçi, 2 tur', '2 yüksek, 6 orta', 'hepsi kapandı'],
          ['19 Kasım', 'Bağımsız denetçi, 2 tur', '1 yüksek, 5 orta', 'düzeltildi, test eklendi']
        ]
      },
      olcumler: [
        { ad: 'Kötü reklamı erken yakalama', deger: '3 / 3', yuzde: 100, not: 'Gerçek reklamlarla geriye dönük sınav, 19 Kasım' },
        { ad: 'İyi reklamda yanlış alarm', deger: '0 / 3', yuzde: 0, not: 'Aynı sınav' },
        { ad: 'Boşa gitmeyebilecek bütçe', deger: '≈ 1.055 TL', vurgu: true, not: '≈460 TL (Ağustos) + ≈595 TL (Ekim), aynı sınav' },
        { ad: 'Eski motorun güveni (aynı reklamlar)', deger: 'en çok %89', yuzde: 89, not: 'Yeni motor %90 üstüne çıkınca karar verdi' },
        { ad: 'Doğrulanan doğruluk bulgusu', deger: '15 / 25', yuzde: 60, not: '10 Kasım denetimi: 25 bulgunun 15’i gerçekten çalıştırılarak yeniden üretildi' }
      ],
      kaynaklar: ['Saker/ads/README.md', 'ads/plan.md', 'ads/SABAH-OZETI-2026-10-07.md', 'ads/guvenlik-denetimi-uygulama-2026-10-07.md', 'ads/gercek-rapor-1/sonuc.md', 'gece-2026-10-12/kestly-yazilim-kontrol.md', 'gece-2026-10-13/denetim.md', 'arastirma-2026-10-20/SABAH-RAPORU.md', 'arastirma-2026-10-21/SABAH-RAPORU.md', 'ads/derin-arastirma-2026-11-10/RAPOR.md', 'ads/DEVIR-2026-11-11.md', 'ads/denetim-2026-11-16-kod-tasarim.md', 'ads/karar-motoru-2026-11-16.md', 'ads/deney-hafizasi-2026-11-19.md', 'çalışma günlüğü (19 Kasım)']
    },

    defter: {
      ad: 'Defter',
      kisa: 'Yapay zekâ kodlama ajanının "bitti" demesini kanıta bağlar. Kontrol geçmeden iş kapanmaz.',
      ana: [['40 / 40', 'gizli testli kod sınavı'], ['9.930', 'test geçti, kırık 0'], ['30 → 1', 'izin sorusu']],
      ozet: 'Claude Code ve Codex gibi ajanlar için iş defteri. Her işe önceden bir kontrol yazılır; kontrol geçmeden iş kapanmaz. Her şey kendi bilgisayarında çalışır.',
      kunye: [['Başlangıç', '12 Ekim 2026'], ['Kayıtlı değişiklik', '135'], ['Sürüm', '0.1.0'], ['Temel', 'açık kaynak RADAR']],
      seritler: [['40 / 40', 'kod sınavı, 4. tur'], ['9.930', 'test geçti, 20 Ekim'], ['0', 'kanıtsız kapanan iş'], ['30 / 30', 'kararsız test üst üste geçti']],
      cizelge: [
        ['12 Ekim', 'Açık kaynak RADAR\'dan türetildi; 10.698 test aktarıldı, 211 kırık düzeltildi'],
        ['12 Ekim', 'İlk otopilot: 3 iş kapandı, kasıtlı yanlış iş reddedildi'],
        ['14-15 Ekim', 'Otopilot 2. ve 3. tur'],
        ['16-20 Ekim', 'Üç gece turu; 9.930 geçti, 0 kırık'],
        ['20 Ekim', 'Masaüstü uygulaması ve panel'],
        ['4 Kasım', 'İlk gerçek iş Defter üzerinden, 207/207 test'],
        ['6-7 Kasım', 'Kod sınavı: 4. turda 40/40']
      ],
      grafik: {
        baslik: 'Aynı 10 hata, dört yol: ne kadar sürdü',
        aciklama: 'Dört yol da 10/10 geçti. Çubuk, işin dakika olarak süresi.',
        tur: 'cubuk', birim: ' dk',
        satirlar: [['Yalnız Codex', 13], ['Defter + Codex', 31], ['Defter + Claude', 71], ['Yalnız Claude', 93]]
      },
      testler: {
        baslik: 'Kod sınavı',
        aciklama: 'Defter\'in kendi geçmişinden 10 gerçek hata. Ajan çözümü ve gizli testi görmeden düzeltti. Dört yol yan yana, 4. tur.',
        basliklar: ['Yol', 'Geçen', 'Süre', 'İzin sorusu'],
        sayi: [1],
        satirlar: [
          ['Defter + Codex', '10 / 10', '31 dk', '—'],
          ['Defter + Claude', '10 / 10', '71 dk', '1 (önce 30)'],
          ['Yalnız Codex', '10 / 10', '13 dk', '—'],
          ['Yalnız Claude', '10 / 10', '93 dk', '—']
        ]
      },
      denetim: {
        baslik: 'Otopilot ve denetim turları',
        aciklama: 'İşi Codex ya da başka bir model yaptı; kabul kontrolünü ayrı ajan yeniden koştu. Kabul dosyaları işçinin göremediği yerde durdu.',
        basliklar: ['Tarih', 'Tur', 'Sonuç'],
        satirlar: [
          ['12 Ekim', 'Test aktarımı', '211 kırık → 0, 7 gerçek hata düzeltildi'],
          ['12 Ekim', 'İlk otopilot', '3 iş kapandı, kasıtlı yanlış iş reddedildi, ≈9 dk'],
          ['14 Ekim', 'Otopilot 2. tur', '6 sorundan 4’ü kapandı'],
          ['16 Ekim', '1. gece', '4 düzeltme, hepsi geçti'],
          ['19 Ekim', '2. gece', '5 düzeltme, beşi de ilk denemede'],
          ['20 Ekim', '3. gece', 'atlanan 800 testin hiçbiri yanlışlıkla atlanmamış'],
          ['21 Ekim', 'Durum değerlendirmesi', '34 iş bitti, kanıtsız kapanan 0'],
          ['6-7 Kasım', 'Sınav denetçisi', '1. turdaki 24 geçişin 24’ü gerçek']
        ]
      },
      olcumler: [
        { ad: 'Kod sınavı (4. tur)', deger: '40 / 40', yuzde: 100, not: 'Görev dışı dosyaya dokunma 0, çökme 0' },
        { ad: 'Tam test koşusu', deger: '9.930 geçti, 0 kırık', yuzde: 100, not: '20 Ekim. Testlerin çoğu RADAR\'dan geldi; Defter için yazılanlar ayrıca sayılmadı' },
        { ad: 'İzin sorusu (Defter + Claude)', deger: '30 → 1', vurgu: true, yuzde: 3, not: 'Ajan aynı işi neredeyse hiç sormadan yaptı' },
        { ad: 'Kanıtsız kapanan iş', deger: '0 / 34', yuzde: 0, not: '3 gündüz + 3 gece turu, 21 Ekim' },
        { ad: 'Gerçek müşteri denemesi', deger: 'henüz yok', not: '21 Ekim itibarıyla' }
      ],
      kaynaklar: ['Defter/README.md', 'testler-2026-10-12.md', 'otopilot-deneme-2026-10-12.md', 'otopilot-tur2-2026-10-14.md', 'otopilot-tur3-2026-10-15.md', 'SABAH-RAPORU-2026-10-16.md', 'SABAH-RAPORU-2026-10-19.md', 'SABAH-RAPORU-2026-10-20.md', 'durum-degerlendirmesi-2026-10-21.md', 'kod-sinavi-tur1-2026-11-06.md', 'çalışma günlüğü (4 Kasım)', 'çalışma günlüğü (7 Kasım)']
    }
  }
};
