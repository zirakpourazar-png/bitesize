/* One card a line. The word, then five words its explainer must not say. */
const WORDS_TR=`Yılbaşı:Aralık,Ocak,Gece,Parti,Kutlama
Tombala:Yılbaşı,Çinko,Kart,Sayı,Torba
Geri sayım:On,Dokuz,Sıfır,Yılbaşı,Roket
Havai fişek:Gökyüzü,Patlamak,Renkli,Kutlama,Gece
Noel Baba:Sakal,Kırmızı,Hediye,Geyik,Baca
Çam ağacı:Yılbaşı,Süs,Yeşil,Orman,Kozalak
Hindi:Tavuk,Yılbaşı,Kuş,Fırın,Glu glu
Piyango:Bilet,Zengin,Çekiliş,Para,Şans
Kestane:Soba,Kabuk,Kış,Sokak,Kebap
Kar topu:Kış,Beyaz,Atmak,Soğuk,Kardan adam
Hediye:Paket,Doğum günü,Vermek,Almak,Kurdele
Kaynana:Gelin,Damat,Anne,Evlilik,Kavga
Dolmuş:Minibüs,Şoför,Para,İnecek var,Sarı
Lahmacun:Kıyma,Limon,Maydanoz,Dürüm,Ayran
Çiğ köfte:Acı,Bulgur,Marul,Dürüm,Et
İskender:Bursa,Yoğurt,Döner,Tereyağı,Pide
Baklava:Tatlı,Fıstık,Antep,Şerbet,Yufka
Simit:Susam,Yuvarlak,Çay,Peynir,Martı
Rakı:Balık,Meze,Beyaz,Anason,Su
Turşu:Salatalık,Sirke,Kavanoz,Ekşi,Su
Menemen:Yumurta,Domates,Biber,Soğan,Kahvaltı
Kuru fasulye:Pilav,Turşu,Bakliyat,Gaz,Etli
Kokoreç:Bağırsak,Ekmek,Kuzu,Sokak,Baharat
Midye:Dolma,Limon,Deniz,Kabuk,Pirinç
Mangal:Et,Kömür,Piknik,Pazar,Ateş
Türk kahvesi:Fincan,Fal,Köpük,Cezve,Telve
Falcı:Kahve,Gelecek,Kart,Kader,Bakmak
Nazar boncuğu:Mavi,Göz,Takmak,Kötü,Bebek
Halay:Düğün,Davul,Oynamak,Mendil,El ele
Kına gecesi:Gelin,Düğün,Ağlamak,El,Kırmızı
Takı töreni:Altın,Düğün,Çeyrek,Gelin,Damat
Altın günü:Kadın,Komşu,Kısır,Börek,Para
Sünnet:Çocuk,Kesmek,Erkek,Kirve,Pelerin
Askerlik:Er,Komutan,Nöbet,Vatan,Kışla
Bayram harçlığı:Çocuk,Para,El öpmek,Şeker,Kurban
Pazarlık:İndirim,Fiyat,Ucuz,Satıcı,Pazar
Kapıcı:Apartman,Ekmek,Bina,Çöp,Merdiven
Muhtar:Mahalle,Köy,Seçim,İkametgâh,Başkan
Berber:Saç,Kesmek,Sakal,Makas,Ense
Hamam:Kese,Köpük,Tellak,Sıcak,Banyo
Terlik:Anne,Fırlatmak,Ayak,Ev,Ayakkabı
Çeyiz:Gelin,Evlenmek,Sandık,Dantel,Anne
Misafir:Ev,Gelmek,İkram,Kapı,Kahve
Düdüklü tencere:Yemek,Buhar,Patlamak,Mutfak,Hızlı
Çaydanlık:Çay,Demlik,Su,Kaynamak,Ocak
Buzdolabı:Soğuk,Mutfak,Yemek,Beyaz eşya,Kapak
Elektrikli süpürge:Temizlik,Toz,Halı,Çekmek,Gürültü
Çamaşır makinesi:Yıkamak,Kirli,Deterjan,Sıkmak,Kıyafet
Ütü:Kırışık,Gömlek,Sıcak,Buhar,Kıyafet
Kumanda:Televizyon,Kanal,Pil,Düğme,Açmak
Klima:Soğuk,Yaz,Sıcak,Hava,Oda
Asansör:Kat,Çıkmak,İnmek,Bina,Düğme
Tuvalet kâğıdı:Silmek,Rulo,Beyaz,Popo,Banyo
Diş fırçası:Macun,Ağız,Sabah,Temizlemek,Beyaz
Ayna:Bakmak,Yansıma,Cam,Yüz,Banyo
Yastık:Uyumak,Baş,Yatak,Yumuşak,Kılıf
Çalar saat:Uyanmak,Sabah,Alarm,Erken,Telefon
Şemsiye:Yağmur,Islanmak,Açmak,Kapatmak,Hava
Bavul:Seyahat,Kıyafet,Tatil,Tekerlek,Uçak
Merdiven:Basamak,Çıkmak,İnmek,Kat,Asansör
Mum:Işık,Yanmak,Pasta,Elektrik,Romantik
Anahtar:Kapı,Kilit,Açmak,Ev,Kaybetmek
Çorap:Ayak,Ayakkabı,Tek,Giymek,Koku
Kravat:Takım elbise,Boyun,Bağlamak,Gömlek,Düğün
Bikini:Deniz,Plaj,Mayo,Kadın,Yaz
Topuklu ayakkabı:Kadın,Yüksek,Ayak,Acımak,Düğün
Peruk:Saç,Takma,Kel,Baş,Sahte
Dövme:İğne,Mürekkep,Deri,Kalıcı,Çizim
Botoks:Yüz,Kırışık,İğne,Dudak,Estetik
Diyet:Kilo,Yemek,Zayıflamak,Pazartesi,Salata
Spor salonu:Kas,Ağırlık,Koşmak,Üyelik,Terlemek
Protein tozu:Kas,Süt,Shaker,Spor,İçmek
Şınav:Kol,Yer,Spor,Göğüs,Asker
Horlamak:Uyku,Gece,Ses,Burun,Gürültü
Hapşırmak:Çok yaşa,Burun,Toz,Nezle,Mendil
Hıçkırık:Su,Korkutmak,Ses,Nefes,Tutmak
Gıdıklamak:Gülmek,Ayak,Koltuk altı,El,Dokunmak
Osurmak:Koku,Gaz,Ses,Popo,Fasulye
Kabız:Tuvalet,Kayısı,Karın,Zor,Çıkmak
Ambulans:Hastane,Siren,Hasta,Acil,Beyaz
Ameliyat:Doktor,Hastane,Kesmek,Narkoz,Neşter
Aşı:İğne,Kol,Hastalık,Doktor,Çocuk
Alçı:Kol,Kırık,Bacak,Beyaz,Yazı
Dişçi:Diş,Doktor,Çürük,Korkmak,Ağız
Röntgen:Kemik,Film,Hastane,Çekmek,Işın
Hemşire:Hastane,Doktor,İğne,Beyaz,Hasta
Serum:Kol,Damar,Hastane,Sıvı,Takmak
Astronot:Uzay,Ay,Roket,Dünya,Kask
Dedektif:İpucu,Katil,Suç,Polis,Büyüteç
Korsan:Gemi,Kaptan,Deniz,Hazine,Göz bandı
Palyaço:Sirk,Burun,Kırmızı,Komik,Makyaj
Sihirbaz:Şapka,Tavşan,Numara,Kart,Asa
Vampir:Kan,Diş,Sarımsak,Gece,Yarasa
Zombi:Ölü,Isırmak,Beyin,Yürümek,Film
Mumya:Mısır,Piramit,Sargı,Ölü,Firavun
Hayalet:Beyaz,Çarşaf,Korkmak,Ölü,Perili
Deniz kızı:Balık,Kuyruk,Yüzmek,Kadın,Masal
Uzaylı:Gezegen,Yeşil,UFO,Dünya,Mars
Süper kahraman:Pelerin,Güç,Uçmak,Film,Kurtarmak
Prenses:Kral,Taç,Saray,Prens,Masal
Robot:Metal,Makine,İnsan,Yapay zekâ,Pil
Hakem:Düdük,Maç,Kart,Futbol,Saha
Penaltı:Kaleci,Gol,Top,Futbol,Vurmak
Ofsayt:Futbol,Hakem,Bayrak,Kural,Forvet
Kırmızı kart:Hakem,Futbol,Sarı,Atılmak,Oyun
Taraftar:Takım,Tribün,Futbol,Bağırmak,Forma
Kaleci:Top,Eldiven,Futbol,Gol,Tutmak
Teknik direktör:Takım,Futbol,Antrenman,Kulübe,Oyuncu
Boks:Yumruk,Eldiven,Ring,Dövüş,Maç
Güreş:Yağ,Pehlivan,Minder,Kırkpınar,Dövüş
Basketbol:Pota,Top,Uzun,Sayı,Zıplamak
Satranç:Şah,Mat,Taş,Vezir,Tahta
Tavla:Zar,Pul,Kapı,Kahvehane,Mars
Okey:Taş,Dört,Istaka,Kahvehane,Bitmek
Saklambaç:Ebe,Saymak,Bulmak,Çocuk,Sobe
Halat çekme:İp,Takım,Güç,Yarışma,El
Uçurtma:Rüzgâr,İp,Gökyüzü,Uçmak,Çocuk
Salıncak:Sallanmak,Park,Çocuk,Zincir,İtmek
Lunapark:Dönme dolap,Çarpışan araba,Eğlence,Jeton,Çocuk
Paraşüt:Uçak,Atlamak,Gökyüzü,Açılmak,Düşmek
Plaj:Deniz,Kum,Güneş,Şemsiye,Yaz
Cankurtaran:Boğulmak,Deniz,Havuz,Yüzmek,Kurtarmak
Güneş kremi:Yanmak,Sürmek,Plaj,Yaz,Koruma
Kapadokya:Balon,Peri bacası,Nevşehir,Taş,Turist
Pamukkale:Beyaz,Denizli,Su,Travertan,Turist
Ayasofya:Cami,İstanbul,Kubbe,Tarih,Müze
Kız Kulesi:İstanbul,Deniz,Boğaz,Yılan,Üsküdar
İzmir:Ege,Boyoz,Kordon,Gevrek,Şehir
Trafik:Araba,İstanbul,Kırmızı,Sıkışmak,Yol
Korna:Araba,Çalmak,Ses,Trafik,Direksiyon
Emniyet kemeri:Araba,Takmak,Kaza,Uçak,Güvenlik
Park cezası:Araba,Polis,Para,Yasak,Çekici
Navigasyon:Yol,Harita,Araba,Dönmek,Telefon
Otostop:Araba,Yol,Parmak,Durmak,Binmek
Metro:Yer altı,Tren,Ray,İstasyon,Makas
Vapur:Martı,Deniz,Çay,İskele,Karşı
Pasaport:Yurt dışı,Vize,Ülke,Uçak,Fotoğraf
Pilot:Uçak,Uçurmak,Kaptan,Gökyüzü,Hostes
Balayı:Evlenmek,Tatil,Düğün,Çift,Otel
Deve:Çöl,Hörgüç,Hayvan,Su,Cüce
Penguen:Kutup,Siyah,Beyaz,Buz,Kuş
Kaplumbağa:Yavaş,Kabuk,Tavşan,Hayvan,Deniz
Zürafa:Boyun,Uzun,Afrika,Hayvan,Benek
Kirpi:Diken,Batmak,Hayvan,Top,Küçük
Bukalemun:Renk,Değişmek,Dil,Hayvan,Sürüngen
Yarasa:Gece,Mağara,Kör,Uçmak,Baş aşağı
Ahtapot:Kol,Sekiz,Deniz,Mürekkep,Izgara
Sivrisinek:Isırmak,Kan,Kaşınmak,Yaz,Vızıltı
Hamam böceği:Mutfak,İğrenç,Ezmek,İlaç,Terlik
Papağan:Konuşmak,Kuş,Renkli,Taklit,Kafes
Köpek balığı:Diş,Deniz,Isırmak,Film,Yüzgeç
Kurbağa:Yeşil,Zıplamak,Prens,Göl,Vırak
Maymun:Muz,Ağaç,Hayvan,İnsan,Taklit
Selfie:Fotoğraf,Kendin,Telefon,Çubuk,Çekmek
Emoji:Mesaj,Yüz,Gülmek,Telefon,Sarı
Wi-Fi:İnternet,Şifre,Modem,Bağlanmak,Kablosuz
Şarj aleti:Telefon,Pil,Kablo,Priz,Bitmek
Ses kaydı:WhatsApp,Mesaj,Konuşmak,Dinlemek,Telefon
Stalk:Eski,Sosyal medya,Profil,Bakmak,Gizli
Fenomen:Instagram,Takipçi,Ünlü,Sosyal medya,Reklam
Kargo:Paket,İnternet,Sipariş,Kurye,Teslim
Spam:E-posta,Reklam,Mesaj,Gereksiz,Kutu
Yapay zekâ:Robot,Bilgisayar,İnsan,Sormak,Akıllı
Kahvaltı:Sabah,Yumurta,Peynir,Çay,Zeytin
Dondurma:Yaz,Soğuk,Külah,Maraş,Yalamak
Pizza:İtalya,Dilim,Peynir,Hamur,Yuvarlak
Suşi:Japon,Balık,Çiğ,Pirinç,Çubuk
Hamburger:Köfte,Ekmek,Patates,Kola,Amerika
Karpuz:Kırmızı,Çekirdek,Yaz,Yeşil,Peynir
Sarımsak:Koku,Vampir,Diş,Yoğurt,Soğan
Sakız:Çiğnemek,Balon,Nane,Yapışmak,Ağız
Patlamış mısır:Sinema,Film,Tuz,Yemek,Mikrodalga
Çikolata:Kakao,Tatlı,Kahverengi,Süt,Sevgili
İstifa:İş,Patron,Bırakmak,Ayrılmak,Dilekçe
Maaş:Para,İş,Ay,Zam,Yatmak
Zam:Maaş,Fiyat,Artmak,Pahalı,Para
Kira:Ev sahibi,Para,Ay,Ödemek,Daire
Toplantı:İş,Ofis,Patron,Konuşmak,Uzun
Trip atmak:Küsmek,Sevgili,Bir şey yok,Surat,Kızgın
Kıskançlık:Sevgili,Aldatmak,Mesaj,Kavga,Duygu
Dedikodu:Konuşmak,Arkasından,Komşu,Duymak,Anlatmak
Yalan:Doğru,Söylemek,Burun,Pinokyo,Kandırmak
Kopya:Sınav,Bakmak,Öğretmen,Ders,Kâğıt
Karne:Okul,Not,Öğretmen,Tatil,Zayıf
Sünger Bob:Deniz,Sarı,Çizgi film,Patrick,Ananas
Titanik:Gemi,Batmak,Buz dağı,Jack,Film
Survivor:Ada,Açlık,Acun,Yarışma,Parkur
Deprem:Sallanmak,Yer,Bina,Fay,Çanta
Dolunay:Ay,Gece,Kurt,Yuvarlak,Gökyüzü
Gökkuşağı:Renk,Yağmur,Güneş,Yedi,Altından geçmek
Volkan:Lav,Patlamak,Dağ,Sıcak,Kül
Çöl:Kum,Deve,Sıcak,Su,Sahra
Kaktüs:Diken,Çöl,Su,Saksı,Batmak`;
