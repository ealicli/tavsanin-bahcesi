/* Tavşanın Bahçesi — konu içeriği.
   k: kartlar [başlık, metin, şekil?]
   q: test soruları [soru, DOĞRU, yanlış, yanlış, yanlış, açıklama]
   o: ayıklama oyunu (tur: ayir = kutulara ayır, es = eşini bul, sira = sıraya diz)
   y: yazılı tarzı açık uçlu [soru, [cevapta olması gerekenler]]
   Soru sırası kayıtlarda kimlik olarak kullanılır: yeni soruyu SONA ekle, aradan silme. */
const UNITE = ["Gökyüzündeki Komşularımız ve Biz", "Kuvveti Tanıyalım", "Canlıların Yapısına Yolculuk"];
const EVRE = ["Yeni Ay", "Hilal", "İlk Dördün", "Şişkin Ay", "Dolunay", "Şişkin Ay", "Son Dördün", "Hilal"];
const KONU = [
{ u: 0, kod: "FB.5.1.1", ad: "Güneş", k: [
  ["Güneş bir yıldızdır", "Kendi ısısını ve ışığını üretir. Dünya'ya en yakın yıldızdır; bu yüzden öteki yıldızlardan çok daha büyük ve parlak görünür.", "gunes"],
  ["Şekli ve yapısı", "Küreye benzer. Sıcak gazlardan oluşur; en çok hidrojen ve helyum bulunur. Ayakta durabileceğimiz katı bir yüzeyi yoktur."],
  ["Katman katman", "Dünya gibi Güneş de katmanlıdır. İçte çekirdek ve iç katmanlar, dışta ışık saçan yüzey ve onu saran dış katmanlar vardır. En sıcak yeri merkezidir."],
  ["Güneş de döner", "Kendi ekseni etrafında, saat yönünün tersine döner. Bunu Güneş lekelerinin yer değiştirmesinden anlarız. Gaz olduğu için her yeri aynı hızda dönmez: orta kuşağı, kutup bölgelerinden daha hızlı döner."],
  ["Gözünü koru", "Güneş'e çıplak gözle, dürbünle ya da teleskopla doğrudan bakılmaz. Göze kalıcı zarar verebilir."]],
 q: [
  ["Güneş için hangisi doğrudur?", "Orta büyüklükte bir yıldızdır", "En büyük gezegendir", "Dünya'nın uydusudur", "Işığını başka yıldızdan alan bir gök cismidir", "Güneş kendi ışığını üreten bir yıldızdır; evrende ondan büyük ve küçük yıldızlar vardır."],
  ["Güneş geceleri gördüğümüz yıldızlardan neden daha büyük görünür?", "Dünya'ya en yakın yıldız olduğu için", "Evrenin en büyük yıldızı olduğu için", "Diğer yıldızlar ışık üretmediği için", "Dünya'nın etrafında dolandığı için", "Yakın olan cisim büyük görünür. Güneş en büyük yıldız değildir, bize en yakın olandır."],
  ["Bir uzay aracı neden Güneş'in üzerine iniş yapamaz? (Sıcaklığı düşünme)", "Katı bir yüzeyi olmadığı için", "Çok küçük olduğu için", "Hiç dönmediği için", "Işık saçmadığı için", "Güneş gazlardan oluşur; üzerine konulacak katı bir zemin yoktur."],
  ["Bilim insanları Güneş'in döndüğünü en kolay neyi izleyerek anlamıştır?", "Güneş lekelerinin yer değiştirmesini", "Ay'ın evrelerini", "Gece ve gündüzü", "Bulutların hareketini", "Lekeler günler içinde yüzeyde kayar gibi görünür. Bu, Güneş'in kendi ekseni etrafında döndüğünü gösterir."],
  ["Güneş'in yapısında en çok hangi maddeler bulunur?", "Hidrojen ve helyum gazları", "Su ve buz", "Kaya ve toprak", "Demir ve bakır", "Güneş büyük oranda hidrojen ve helyumdan oluşur."],
  ["Güneş'in dönme yönü nasıldır?", "Saat yönünün tersine", "Saat yönünde", "Yukarıdan aşağıya", "Her gün değişir", "Güneş de Dünya ve Ay gibi saat yönünün tersine döner."],
  ["Güneş'in her bölgesinin aynı hızda dönmemesinin nedeni hangisidir?", "Gazlardan oluşması", "Dünya'ya yakın olması", "Işık üretmesi", "Lekelerinin olması", "Katı bir top gibi tek parça dönmez. Gaz yapıda olduğu için orta kuşağı daha hızlı döner."],
  ["Güneş'in en sıcak bölümü neresidir?", "Çekirdeği", "Lekeleri", "Görünen yüzeyi", "Kutupları", "Isı ve ışık çekirdekte üretilir; en sıcak yer merkezidir. Lekeler ise çevresine göre daha soğuktur."],
  ["“Güneş, Dünya ile benzer şekilde …” cümlesini hangisi doğru tamamlar?", "katmanlı bir yapıya sahiptir", "katı bir yüzeye sahiptir", "sıvı okyanuslarla kaplıdır", "bir gezegendir", "İkisi de katmanlıdır ve küreye benzer. Ama Güneş'in katı yüzeyi yoktur."]],
 o: [{ t: "ayir", ad: "Güneş mi, Dünya mı, ikisi de mi?", c: ["Güneş", "Dünya", "İkisi de"], i: [["Kendi ışığını üretir", 0], ["Katı bir yüzeyi vardır", 1], ["Küreye benzer", 2], ["Bir gezegendir", 1], ["Bir yıldızdır", 0], ["Katmanlı bir yapısı vardır", 2], ["Kendi ekseni etrafında döner", 2], ["Büyük oranda hidrojen ve helyumdan oluşur", 0], ["Üzerinde canlılar yaşar", 1]] }],
 y: [
  ["Güneş'in yapısıyla ilgili dört özellik yazınız.", ["Yıldızdır, ısı ve ışık üretir", "Sıcak gazlardan oluşur (hidrojen, helyum)", "Küreye benzer", "Katmanlıdır ya da katı yüzeyi yoktur"]],
  ["Bir öğrenci Güneş lekelerini on gün boyunca çiziyor ve lekelerin hep aynı yöne kaydığını görüyor. Bu gözlemden nasıl bir sonuç çıkarır? Nedenini açıklayınız.", ["Güneş kendi ekseni etrafında döner", "Lekeler Güneş'in üzerinde olduğu için onunla birlikte yer değiştirir"]],
  ["“Güneş gökyüzündeki en büyük yıldızdır.” cümlesindeki hatayı bulup düzeltiniz.", ["Güneş en büyük yıldız değildir, orta büyüklüktedir", "Bize en yakın yıldız olduğu için büyük görünür"]]] },

{ u: 0, kod: "FB.5.1.2", ad: "Ay ve hareketleri", k: [
  ["Dünya'nın tek doğal uydusu", "Ay küreye benzer ve katı bir yüzeyi vardır. Işık üretmez; Güneş'ten aldığı ışığı yansıtır.", "ay"],
  ["Krater dolu bir yüz", "Gök taşlarının çarpmasıyla oluşan çukurlara krater denir. Ay'da rüzgâr ve yağmur olmadığından kraterler uzun zaman bozulmadan kalır."],
  ["Atmosferi yok denecek kadar ince", "Bu yüzden hava olayları görülmez, ses yayılmaz ve gece ile gündüz arasında sıcaklık farkı çok büyüktür."],
  ["Dönme ve dolanma", "Dönme: kendi ekseni etrafındaki hareket. Dolanma: başka bir gök cisminin etrafındaki hareket. Ay hem kendi ekseninde döner hem Dünya'nın çevresinde dolanır; Dünya ile birlikte Güneş'in çevresinde de dolanır."],
  ["Neden hep aynı yüzü?", "Ay'ın dönmesi de Dünya çevresinde dolanması da yaklaşık 27 gün sürer. Süreler eşit olduğu için Dünya'dan hep aynı yüzünü görürüz. İki hareket de saat yönünün tersinedir."]],
 q: [
  ["Dünya'dan Ay'ın hep aynı yüzünü görmemizin nedeni hangisidir?", "Dönme ve dolanma sürelerinin eşit olması", "Ay'ın kendi ekseni etrafında dönmemesi", "Ay'ın atmosferinin çok ince olması", "Ay'ın Dünya'dan küçük olması", "Ay döner! Ama bir dönüşü ile bir dolanışı aynı sürede (yaklaşık 27 gün) bittiği için hep aynı yüzü bize bakar."],
  ["Ay geceleri neden parlak görünür?", "Güneş'in ışığını yansıttığı için", "Kendi ışığını ürettiği için", "Dünya'nın ışığını emdiği için", "Yüzeyi çok sıcak olduğu için", "Ay ışık kaynağı değildir, bir ayna gibi Güneş ışığını yansıtır."],
  ["Bir astronotun Ay'da bıraktığı ayak izi neden çok uzun süre bozulmaz?", "Rüzgâr ve yağmur olmadığı için", "Ay hiç dönmediği için", "Ay'ın yüzeyi gaz olduğu için", "Ay ışık yansıttığı için", "Atmosfer yok denecek kadar ince olduğundan izi silecek hava olayı yoktur."],
  ["Ay'ın yüzeyindeki kraterler nasıl oluşmuştur?", "Gök taşlarının çarpmasıyla", "Yağmur sularının oymasıyla", "Rüzgârın aşındırmasıyla", "Astronotların kazmasıyla", "Kraterler, uzaydan gelen gök taşlarının çarpma izleridir."],
  ["Ay'ın kendi ekseni etrafındaki bir turu yaklaşık ne kadar sürer?", "27 gün", "24 saat", "7 gün", "365 gün", "Dönme de dolanma da yaklaşık 27 gündür. 24 saat Dünya'nın dönme süresidir."],
  ["“Dolanma” hareketine örnek hangisidir?", "Ay'ın Dünya'nın çevresinde tur atması", "Ay'ın kendi ekseni etrafındaki hareketi", "Topacın olduğu yerde dönmesi", "Dünya'nın kendi ekseni etrafındaki hareketi", "Dolanmada bir cisim başka bir cismin çevresinde tur atar."],
  ["Ay'da gece ile gündüz arasındaki sıcaklık farkı neden çok büyüktür?", "Isıyı tutacak kalın bir atmosferi olmadığı için", "Güneş'e Dünya'dan çok daha yakın olduğu için", "Kendi ısısını ürettiği için", "Yüzeyi suyla kaplı olduğu için", "Atmosfer bir battaniye gibi ısıyı tutar. Ay'ın böyle bir battaniyesi yoktur."],
  ["Ay kaç farklı hareket yapar?", "Üç: kendi ekseninde döner, Dünya'nın ve Güneş'in çevresinde dolanır", "Bir: yalnızca Dünya'nın çevresinde dolanır", "Bir: yalnızca kendi ekseninde döner", "Hiç: Ay olduğu yerde durur, biz hareket ederiz", "Ay Dünya'ya eşlik ettiği için Dünya ile birlikte Güneş'in çevresinde de dolanır."],
  ["Hangisi Ay ile ilgili YANLIŞ bir bilgidir?", "Kalın bir atmosferi vardır", "Yüzeyinde kraterler vardır", "Küreye benzer", "Dünya'nın uydusudur", "Ay'ın atmosferi yok denecek kadar incedir."]],
 o: [{ t: "ayir", ad: "Dönme mi, dolanma mı?", c: ["Dönme", "Dolanma"], i: [["Ay'ın kendi ekseni etrafındaki hareketi", 0], ["Ay'ın Dünya çevresindeki turu", 1], ["Topacın olduğu yerde hareketi", 0], ["Dünya'nın Güneş çevresindeki turu", 1], ["Güneş'in kendi ekseni etrafındaki hareketi", 0], ["Atletin sahanın çevresinde koşması", 1]] },
     { t: "ayir", ad: "Ay için doğru mu, yanlış mı?", c: ["Doğru", "Yanlış"], i: [["Işığını kendisi üretir", 1], ["Katı bir yüzeyi vardır", 0], ["Rüzgâr ve yağmur görülür", 1], ["Dönmesi yaklaşık 27 gün sürer", 0]] }],
 y: [
  ["Ay'ın dönme ve dolanma sürelerini yazınız. Bu sürelerin sonucunda Dünya'dan bakınca ne gözlemleriz?", ["Dönme süresi yaklaşık 27 gün", "Dolanma süresi yaklaşık 27 gün", "Süreler eşit olduğu için hep aynı yüzünü görürüz"]],
  ["Ay'ın yüzeyindeki kraterler milyonlarca yıldır bozulmadan duruyor. Dünya'da ise eski kraterlerin çoğu silinmiştir. Bu farkın nedenini açıklayınız.", ["Ay'ın atmosferi yok denecek kadar incedir", "Rüzgâr, yağmur gibi hava olayları olmadığı için aşınma çok azdır", "Dünya'da hava olayları yüzeyi aşındırır"]],
  ["Ay'ın yaptığı üç hareketi yazınız.", ["Kendi ekseni etrafında döner", "Dünya'nın çevresinde dolanır", "Dünya ile birlikte Güneş'in çevresinde dolanır"]]] },

{ u: 0, kod: "FB.5.1.3", ad: "Ay'ın evreleri", k: [
  ["Ay'ın şekli değişmez", "Ay hep küredir ve yarısı hep aydınlıktır. Dünya'nın çevresinde dolandıkça aydınlık yarısının bize görünen kısmı değişir. Bu farklı görünümlere Ay'ın evreleri denir.", "evreler"],
  ["Dört ana evre", "Yeni Ay, İlk Dördün, Dolunay, Son Dördün. İki ana evre arası yaklaşık 1 haftadır. Yeni Ay'dan sonraki Yeni Ay'a yaklaşık 29,5 gün geçer."],
  ["Ara evreler", "Hilal ve Şişkin Ay ara evredir. Her biri bir döngüde iki kez görülür: Ay büyürken ve küçülürken."],
  ["Sağ mı, sol mu?", "Ülkemizden bakınca ışık önce sağdan büyür. İlk Dördün'de sağ yarı, Son Dördün'de sol yarı aydınlıktır.", "dordun"],
  ["Nerede duruyor?", "Yeni Ay'da Ay, Güneş ile Dünya arasındadır; bize karanlık yüzü bakar. Dolunay'da Dünya, Güneş ile Ay arasındadır; aydınlık yüzünün tamamını görürüz."]],
 q: [
  ["Ay'ın evrelerinin oluşmasının nedeni hangisidir?", "Ay'ın Dünya çevresinde dolanması", "Ay'ın şeklinin değişmesi", "Bulutların Ay'ı kapatması", "Güneş'in ışığının azalması", "Ay dolandıkça aydınlık yarısını farklı açılardan görürüz. Şekli hiç değişmez."],
  ["İlk Dördün'den yaklaşık bir hafta sonra hangi ana evre görülür?", "Dolunay", "Yeni Ay", "Son Dördün", "Hilal", "Sıra: Yeni Ay → İlk Dördün → Dolunay → Son Dördün. Aralar yaklaşık birer hafta."],
  ["Bu gece Dolunay varsa, yaklaşık iki hafta sonra hangi ana evre olur?", "Yeni Ay", "İlk Dördün", "Dolunay", "Son Dördün", "1. hafta Son Dördün, 2. hafta Yeni Ay."],
  ["Yeni Ay evresinde Ay'ı neden göremeyiz?", "Bize karanlık yüzü baktığı için", "Dünya'nın arkasına saklandığı için", "Güneş battığı için", "Çok uzaklaştığı için", "Ay, Güneş ile Dünya arasındadır; aydınlık yarısı Güneş'e, karanlık yarısı bize bakar."],
  ["Dolunay'da gök cisimlerinin dizilişi nasıldır?", "Güneş – Dünya – Ay", "Güneş – Ay – Dünya", "Dünya – Güneş – Ay", "Ay – Güneş – Dünya", "Dünya ortadadır; Ay'ın aydınlık yüzünün tamamını görürüz."],
  ["Hangisi ara evredir?", "Şişkin Ay", "Dolunay", "Son Dördün", "Yeni Ay", "Ara evreler Hilal ve Şişkin Ay'dır."],
  ["Bir döngüde Hilal kaç kez görülür?", "2", "1", "4", "7", "Bir kez Yeni Ay'dan sonra, bir kez Son Dördün'den sonra."],
  ["3 Ocak'ta Son Dördün gözlendi. Bir sonraki Yeni Ay yaklaşık hangi gündür?", "10 Ocak", "6 Ocak", "17 Ocak", "24 Ocak", "Son Dördün'den sonraki ana evre Yeni Ay'dır ve arası yaklaşık 7 gündür: 3 + 7 = 10."],
  ["Sınıfta lamba, büyük top ve küçük top ile evre modeli yapılıyor. Küçük topu büyük topun çevresinde dolaştıran öğrenci neyi canlandırır?", "Ay'ın Dünya çevresinde dolanmasını", "Dünya'nın kendi ekseninde dönmesini", "Güneş'in dönmesini", "Dünya'nın Güneş çevresinde dolanmasını", "Lamba Güneş, büyük top Dünya, küçük top Ay'dır."],
  ["Aynı evrenin yeniden görülmesi yaklaşık kaç gün sürer?", "29,5 gün", "7 gün", "24 gün", "365 gün", "Dolanma yaklaşık 27 gündür; ama bu sürede Dünya da ilerlediği için aynı evre 29,5 günde tekrarlanır."]],
 g: "evre",
 o: [{ t: "sira", ad: "Yeni Ay'dan başlayarak evreleri sırala", i: ["Yeni Ay", "Hilal (sağdan)", "İlk Dördün", "Şişkin Ay (sağ dolu)", "Dolunay", "Şişkin Ay (sol dolu)", "Son Dördün", "Hilal (soldan)"], ay: 1 },
     { t: "ayir", ad: "Ana evre mi, ara evre mi?", c: ["Ana evre", "Ara evre"], i: [["Dolunay", 0], ["Hilal", 1], ["Yeni Ay", 0], ["Şişkin Ay", 1], ["Son Dördün", 0], ["İlk Dördün", 0]] }],
 y: [
  ["Ay'ın dört ana evresini, Yeni Ay'dan başlayarak sırayla yazınız. Art arda iki ana evre arasında yaklaşık kaç gün vardır?", ["Yeni Ay, İlk Dördün, Dolunay, Son Dördün (sıra doğru)", "Yaklaşık 7 gün (1 hafta)"]],
  ["Ece, Ay'ı bir ay boyunca gözlüyor ve “Ay'ın şekli sürekli değişiyor.” diyor. Ece'nin yanılgısını açıklayınız.", ["Ay'ın şekli değişmez, hep küreye benzer", "Ay, Dünya'nın çevresinde dolanır", "Aydınlık yarısının Dünya'dan görünen kısmı değişir"]],
  ["Yeni Ay ve Dolunay evrelerinde Güneş, Dünya ve Ay'ın dizilişini yazınız. Her iki evrede Ay'ı nasıl gördüğümüzü belirtiniz.", ["Yeni Ay: Güneş – Ay – Dünya", "Yeni Ay'da karanlık yüzü bize bakar, göremeyiz", "Dolunay: Güneş – Dünya – Ay", "Dolunay'da aydınlık yüzünün tamamını görürüz"]],
  ["Lamba, basketbol topu ve tenis topuyla Ay'ın evreleri modeli hazırlayacaksınız. Hangi malzeme neyi temsil eder? Evreleri göstermek için ne yaparsınız?", ["Lamba Güneş'i temsil eder", "Basketbol topu Dünya'yı, tenis topu Ay'ı temsil eder", "Tenis topunu basketbol topunun çevresinde dolandırıp aydınlık kısmına bakarım"]]] },

{ u: 0, kod: "FB.5.1.4", ad: "Güneş, Dünya ve Ay birlikte", k: [
  ["Büyüklük sırası", "Güneş > Dünya > Ay. Güneş'in çapı Dünya'nın yaklaşık 109 katı, Dünya'nın çapı Ay'ın yaklaşık 4 katıdır.", "boy"],
  ["Ay neden Güneş kadar görünür?", "Güneş çok büyük ama çok uzak; Ay küçük ama yakındır. Bu yüzden gökyüzünde neredeyse aynı büyüklükte görünürler."],
  ["Kim kimin çevresinde?", "Ay, Dünya'nın çevresinde; Dünya, Ay ile birlikte Güneş'in çevresinde dolanır. Üçü de kendi ekseni etrafında döner.", "yorunge"],
  ["Süreler", "Dünya'nın dönmesi 24 saat (1 gün), Güneş çevresinde dolanması 365 gün 6 saat (1 yıl). Ay'ın dönmesi ve dolanması yaklaşık 27 gün."],
  ["Hep aynı yön", "Üçünün dönmesi de dolanma hareketleri de saat yönünün tersinedir."]],
 q: [
  ["Güneş, Dünya ve Ay'ın büyükten küçüğe sıralanışı hangisidir?", "Güneş – Dünya – Ay", "Güneş – Ay – Dünya", "Dünya – Güneş – Ay", "Ay – Dünya – Güneş", "En büyük Güneş, en küçük Ay'dır."],
  ["Gökyüzünde Ay ile Güneş neredeyse aynı büyüklükte görünür. Neden?", "Ay bize çok daha yakın olduğu için", "Gerçekte aynı büyüklükte oldukları için", "Ay Güneş'ten büyük olduğu için", "Dünya döndüğü için", "Uzaktaki cisimler küçük görünür. Güneş çok uzakta olduğu için gerçek büyüklüğünü fark edemeyiz."],
  ["Bir modelde Güneş için basketbol topu, Dünya için küçük bir boncuk kullanılıyor. Ay için hangisi en uygundur?", "Toplu iğne başı", "Tenis topu", "Futbol topu", "Portakal", "Ay, Dünya'dan küçük olmalı. Boncuktan küçük tek seçenek toplu iğne başıdır."],
  ["Dünya'nın Güneş çevresindeki bir turu ne kadar sürer?", "365 gün 6 saat", "24 saat", "27 gün", "29,5 gün", "Bu süreye 1 yıl denir."],
  ["Hangi hareketin süresi 24 saattir?", "Dünya'nın kendi ekseni etrafında dönmesi", "Ay'ın Dünya çevresinde dolanması", "Ay'ın kendi ekseni etrafında dönmesi", "Dünya'nın Güneş çevresinde dolanması", "24 saatte gece ve gündüz yaşanır: Dünya'nın dönmesi."],
  ["Modelde Güneş ortada sabit duruyor. Ay'ı tutan öğrenci ne yapmalıdır?", "Dünya'nın çevresinde dolanıp onunla birlikte Güneş'in çevresinde ilerlemeli", "Dünya'dan uzakta, tek başına Güneş'in çevresinde dolanmalı", "Güneş ile Dünya'nın arasında durup hiç hareket etmemeli", "Dünya'yı bırakıp yalnızca kendi ekseninde dönmeli", "Ay, Dünya'nın uydusudur; ona eşlik ederek Güneş'in çevresinde dolanır."],
  ["Üç gök cisminin ORTAK özelliği hangisidir?", "Kendi ekseni etrafında dönmeleri", "Kendi ışığını üretmeleri", "Güneş'in çevresinde dolanmaları", "Yüzeylerinde krater bulunması", "Güneş, Dünya ve Ay'ın üçü de kendi ekseni etrafında döner ve küreye benzer."],
  ["Dünya Güneş'in çevresinde 1 tur atınca Ay, Dünya'nın çevresinde yaklaşık kaç tur atmış olur?", "13", "1", "4", "365", "365 ÷ 27 yaklaşık 13'tür."],
  ["Hangisi doğrudur?", "Ay, Dünya ile birlikte Güneş'in çevresinde dolanır", "Güneş, Dünya'nın çevresinde dolanır", "Dünya, Ay'ın çevresinde dolanır", "Ay, Dünya'dan büyüktür", "Küçük olan büyüğün çevresinde dolanır: Ay Dünya'nın, Dünya Güneş'in çevresinde."]],
 o: [{ t: "ayir", ad: "Bu süre hangi hareketin?", c: ["24 saat", "Yaklaşık 27 gün", "365 gün 6 saat"], i: [["Dünya'nın dönmesi", 0], ["Ay'ın dönmesi", 1], ["Dünya'nın Güneş çevresinde dolanması", 2], ["Ay'ın Dünya çevresinde dolanması", 1], ["Bir gece ile bir gündüzün toplamı", 0], ["Bir yıl", 2]] },
     { t: "ayir", ad: "Hangi gök cismi?", c: ["Güneş", "Dünya", "Ay"], i: [["Üçünün en büyüğü", 0], ["Üçünün en küçüğü", 2], ["Canlıların yaşadığı yer", 1], ["Işık kaynağı", 0], ["Bir uydu", 2], ["Bir gezegen", 1]] }],
 y: [
  ["Güneş, Dünya ve Ay modeli için elinizde bir nohut, bir plaj topu ve bir mercimek var. Hangisini hangi gök cismi için kullanırsınız? Nedenini yazınız.", ["Plaj topu Güneş, nohut Dünya, mercimek Ay", "Büyükten küçüğe sıralama Güneş – Dünya – Ay olduğu için"]],
  ["Dünya'nın iki hareketini, sürelerini de yazarak açıklayınız.", ["Kendi ekseni etrafında döner: 24 saat (1 gün)", "Güneş'in çevresinde dolanır: 365 gün 6 saat (1 yıl)"]],
  ["Ay, Güneş'ten çok küçük olduğu hâlde gökyüzünde neredeyse Güneş kadar görünür. Nedenini günlük yaşamdan bir örnekle açıklayınız.", ["Ay Dünya'ya yakın, Güneş ise çok uzaktır", "Örnek: uzaktaki otobüs, yakındaki oyuncak arabadan küçük görünebilir"]]] },

{ u: 1, kod: "FB.5.2.1", ad: "Kuvvet ve dinamometre", k: [
  ["Kuvvet: itme ya da çekme", "Duran cismi hareket ettirir, hareketli cismi hızlandırır, yavaşlatır ya da durdurur; yönünü ve şeklini değiştirir."],
  ["Birimi newton", "Kuvvetin büyüklüğü newton ile ölçülür ve N harfiyle gösterilir. Kuvvetin bir büyüklüğü ve bir yönü vardır."],
  ["Dinamometre", "Kuvveti ölçen alettir. İçindeki esnek yay, uygulanan kuvvet arttıkça daha çok uzar.", "dina"],
  ["Doğru aleti seç", "Her dinamometrenin ölçebileceği en büyük değer vardır. Daha büyük kuvvet uygulanırsa yayın esnekliği bozulur. İnce yaylı olan küçük kuvvetleri duyarlı ölçer, kalın yaylı olan büyük kuvvetleri ölçer."],
  ["Kendi dinamometren", "Paket lastiği, karton, ataş ve cetvelle model yapılabilir. Lastik, yayın görevini görür. Lastiğin uzaması kuvvetin büyüklüğünü gösterir."]],
 q: [
  ["Kuvvetin birimi hangisidir?", "Newton (N)", "Kilogram (kg)", "Metre (m)", "Litre (L)", "Kuvvet newton ile, kütle kilogram ile ölçülür."],
  ["Dinamometrenin çalışması yayın hangi özelliğine dayanır?", "Esnekliğine", "Rengine", "Parlaklığına", "Isıyı iletmesine", "Yay kuvvetle uzar, kuvvet kalkınca eski hâline döner. Buna esneklik denir."],
  ["Hangisinde kuvvet cismin ŞEKLİNİ değiştirmiştir?", "Oyun hamurunu sıkmak", "Kapıyı itmek", "Duran topa vurup göndermek", "Market arabasını çekmek", "Hamurun şekli değişir; diğerlerinde hareket değişir."],
  ["Kaleci hızla gelen topu tuttu. Kuvvetin etkisi hangisidir?", "Hareketli cismi durdurmak", "Duran cismi hareket ettirmek", "Cismin kütlesini artırmak", "Cismi hızlandırmak", "Top hareketliydi, kalecinin uyguladığı kuvvetle durdu."],
  ["En çok 10 N ölçen bir dinamometreye 25 N'luk yük asılırsa ne olabilir?", "Yayın esnekliği bozulabilir", "Dinamometre 25 N gösterir", "Yükün ağırlığı 10 N'a düşer", "Yay kısalır", "Ölçme sınırı aşılınca yay eski hâline dönemeyebilir ve ölçüm yanlış olur."],
  ["Küçük kuvvetleri duyarlı ölçmek için hangi dinamometre seçilir?", "İnce yaylı olan", "Kalın yaylı olan", "Yaysız olan", "En ağır olan", "İnce yay küçük kuvvette bile belirgin uzar."],
  ["2 N'luk yük asılınca yay 3 cm uzuyor. 4 N'luk yük asılınca kaç cm uzar? (Sınır aşılmıyor)", "6 cm", "3 cm", "5 cm", "12 cm", "Kuvvet 2 katına çıkınca uzama da 2 katına çıkar: 3 × 2 = 6 cm."],
  ["Paket lastiğiyle yapılan dinamometre modelinde lastik hangi parçanın yerini tutar?", "Yayın", "Ölçeğin", "Kancanın", "Gövdenin", "Esnek olan ve uzayan parça yaydır."],
  ["Hangisi çekme kuvvetine örnektir?", "Halat yarışında ipi asılmak", "Zile basmak", "Topa ayakla vurmak", "Pedala basmak", "Cismi kendimize doğru getirmek çekmedir."]],
 g: "dina",
 o: [{ t: "ayir", ad: "İtme mi, çekme mi?", c: ["İtme", "Çekme"], i: [["Çekmeceyi açmak", 1], ["Zile basmak", 0], ["Bebek arabasını önden sürmek", 0], ["Halat yarışı", 1], ["Kuyudan kovayı çıkarmak", 1], ["Topa vurmak", 0]] },
     { t: "ayir", ad: "Kuvvet neyi değiştirdi?", c: ["Hareketini", "Şeklini"], i: [["Süngeri sıktım", 1], ["Salıncağı ittim", 0], ["Kâğıdı buruşturdum", 1], ["Bisikletin frenine bastım", 0], ["Kili yoğurdum", 1], ["Tenis topunu raketle karşıladım", 0]] }],
 y: [
  ["Kuvveti tanımlayınız. Kuvvetin birimini ve kuvveti ölçen aleti yazınız.", ["Kuvvet: cisimlerin hareketini ya da şeklini değiştiren itme veya çekme", "Birimi newton (N)", "Ölçme aleti dinamometre"]],
  ["Bir dinamometreye sırayla 1 N, 2 N ve 3 N'luk yükler asılıyor; yay 2 cm, 4 cm ve 6 cm uzuyor. Bu verilerden nasıl bir sonuç çıkar? 5 N'luk yük asılırsa uzama kaç cm olur?", ["Kuvvet arttıkça yayın uzaması da artar", "Her 1 N için 2 cm uzar, 5 N'da 10 cm uzar"]],
  ["Elif, paket lastiği ile dinamometre yaptı. Çok ağır bir yük asınca lastik uzadı ve eski hâline dönmedi. Bunun nedenini yazıp Elif'e bir öneride bulununuz.", ["Lastiğin esneklik sınırı aşıldı, esnekliği bozuldu", "Öneri: daha kalın lastik ya da yay kullanmalı veya sınırı aşmayan yük asmalı"]]] },

{ u: 1, kod: "FB.5.2.3", ad: "Kütle ve ağırlık", k: [
  ["Kütle", "Bir cisimdeki değişmeyen madde miktarıdır. Eşit kollu terazi ile ölçülür. Birimi gram (g) ve kilogramdır (kg). Nereye gidersen git aynı kalır."],
  ["Ağırlık", "Cisme etki eden yer çekimi kuvvetidir. Dinamometre ile ölçülür. Birimi newton (N)'dur. Yönü yerin merkezine doğrudur."],
  ["Dünya'dan Ay'a", "Ay'ın çekimi Dünya'nınkinin yaklaşık altıda biridir. Kütlen Ay'da değişmez, ağırlığın yaklaşık altıda birine düşer.", "tarti"],
  ["Kütle artarsa ağırlık da artar", "Aynı yerde, kütlesi 2 kat olan cismin ağırlığı da 2 kattır. Dünya'da 1 kg'lık cismin ağırlığı yaklaşık 10 N'dur."],
  ["Günlük dil tuzağı", "Pazarda “ağırlığı 2 kilo” deriz ama kilogram kütle birimidir. Fen dersinde doğrusu: “kütlesi 2 kg, ağırlığı yaklaşık 20 N”."]],
 q: [
  ["Dünya'dan Ay'a giden bir astronot için hangisi doğrudur?", "Kütlesi aynı kalır, ağırlığı azalır", "Kütlesi azalır, ağırlığı aynı kalır", "İkisi de azalır", "İkisi de aynı kalır", "Madde miktarı değişmez. Ay'ın çekimi daha az olduğu için ağırlık azalır."],
  ["Kütle hangi aletle ölçülür?", "Eşit kollu terazi", "Dinamometre", "Termometre", "Cetvel", "Terazi kütleyi, dinamometre ağırlığı (kuvveti) ölçer."],
  ["“Bir karpuzun ağırlığı 5 kilogramdır.” cümlesinde hangi hata vardır?", "Kilogram kütle birimidir, ağırlık newton ile söylenir", "Karpuzun ağırlığı ölçülemez", "Ağırlık gram ile söylenir", "Hata yoktur", "Doğrusu: kütlesi 5 kg ya da ağırlığı yaklaşık 50 N."],
  ["Dünya'da ağırlığı 60 N olan bir çanta Ay'da yaklaşık kaç N gelir?", "10 N", "60 N", "6 N", "360 N", "Ay'da ağırlık yaklaşık altıda bire iner: 60 ÷ 6 = 10 N."],
  ["Dünya'da kütlesi 12 kg olan bir cismin Ay'daki kütlesi kaç kg'dır?", "12 kg", "2 kg", "6 kg", "72 kg", "Tuzak! Kütle her yerde aynıdır. Altıda bire inen ağırlıktır."],
  ["Ağırlık için hangisi YANLIŞTIR?", "Eşit kollu terazi ile ölçülür", "Bir kuvvettir", "Birimi newtondur", "Bulunulan yere göre değişebilir", "Eşit kollu terazi kütle ölçer."],
  ["Yer çekimi kuvvetinin yönü nasıldır?", "Dünya'nın merkezine doğru", "Gökyüzüne doğru", "Hep kuzeye doğru", "Cismin hareket ettiği yöne", "Bu yüzden Dünya'nın her yerinde cisimler yere düşer."],
  ["Aynı dinamometreye önce 1, sonra 3 özdeş kitap asılıyor. Hangisi olur?", "Gösterdiği değer 3 katına çıkar", "Gösterdiği değer değişmez", "Gösterdiği değer yarıya iner", "Kitapların kütlesi azalır", "Kütle 3 katına çıkınca aynı yerde ağırlık da 3 katına çıkar."],
  ["Bir cismin Dünya'da ve Ay'da ölçümleri: 1. ölçüm 30 N ve 5 N, 2. ölçüm 3 kg ve 3 kg. Hangisi doğrudur?", "1. ölçüm ağırlık, 2. ölçüm kütledir", "1. ölçüm kütle, 2. ölçüm ağırlıktır", "İkisi de kütledir", "İkisi de ağırlıktır", "Değişen ve N ile yazılan ağırlık; değişmeyen ve kg ile yazılan kütledir."],
  ["Astronotlar Ay'da neden Dünya'dakinden daha yükseğe zıplayabilir?", "Ay'ın çekimi daha az olduğu için", "Kütleleri azaldığı için", "Ay daha sıcak olduğu için", "Kasları güçlendiği için", "Onları aşağı çeken kuvvet daha küçüktür; kütleleri ise aynıdır."]],
 g: "aykutle",
 o: [{ t: "ayir", ad: "Kütle mi, ağırlık mı?", c: ["Kütle", "Ağırlık"], i: [["Birimi newton", 1], ["Birimi kilogram", 0], ["Dinamometre ile ölçülür", 1], ["Eşit kollu terazi ile ölçülür", 0], ["Ay'da da değişmez", 0], ["Ay'da azalır", 1], ["Bir kuvvettir", 1], ["Madde miktarıdır", 0], ["Yönü yerin merkezine doğrudur", 1], ["250 g", 0], ["40 N", 1]] }],
 y: [
  ["Kütle ile ağırlık arasındaki üç farkı yazınız.", ["Kütle madde miktarı, ağırlık yer çekimi kuvvetidir", "Kütle kg/g, ağırlık N ile ifade edilir", "Kütle eşit kollu terazi, ağırlık dinamometre ile ölçülür (ya da kütle değişmez, ağırlık yere göre değişir)"]],
  ["Bir astronotun kütlesi Dünya'da 60 kg, ağırlığı yaklaşık 600 N'dur. Ay'da kütlesi ve ağırlığı yaklaşık kaç olur? Nedenini açıklayınız.", ["Kütlesi 60 kg kalır, madde miktarı değişmez", "Ağırlığı yaklaşık 100 N olur", "Ay'ın çekimi Dünya'nınkinin yaklaşık altıda biri olduğu için"]],
  ["Manav “Bu kavunun ağırlığı 3 kilogram.” diyor. Bu cümleyi fen dersine uygun iki farklı biçimde düzeltiniz.", ["Kavunun kütlesi 3 kilogramdır", "Kavunun ağırlığı yaklaşık 30 newtondur"]],
  ["Dünya'da ve Ay'da aynı elma önce eşit kollu terazi, sonra dinamometre ile ölçülüyor. Hangi aletin sonucu değişir? Neden?", ["Dinamometrenin sonucu değişir, Ay'da daha az gösterir", "Dinamometre çekim kuvvetini (ağırlığı) ölçer, Ay'da çekim azdır", "Terazinin sonucu değişmez, kütle aynıdır"]]] },

{ u: 1, kod: "FB.5.2.4", ad: "Sürtünme kuvveti", k: [
  ["Harekete zıt bir kuvvet", "Sürtünme, birbirine dokunan yüzeyler arasında oluşur. Yönü harekete terstir; cismi yavaşlatır ya da durdurur.", "surt"],
  ["Yüzeye göre değişir", "Yüzey pürüzlendikçe sürtünme artar. Halıda itilen kutu, cam üzerindekinden daha çabuk durur. Cismin ağırlığı artınca da sürtünme artar."],
  ["Hava ve su direnci", "Hava ve su da harekete zıt kuvvet uygular. Paraşüt hava direncini artırır; sivri burunlu uçaklar, gemiler ve balıklar direnci azaltan şekle sahiptir."],
  ["Artırırız", "Kışın yola tuz ve kum dökmek, lastiklere zincir takmak, ayakkabı tabanını tırtıklı yapmak, haltercinin eline pudra sürmesi, frene basmak."],
  ["Azaltırız", "Menteşe ve zinciri yağlamak, eşyanın altına tekerlek koymak, kayak takımını cilalamak, yüzücünün bone takması. Sürtünme hiç olmasaydı yürüyemez, kalem tutamazdık!"]],
 q: [
  ["Aynı oyuncak araba aynı hızla dört yüzeye bırakılıyor. Hangisinde en KISA yolu alır?", "Halı", "Cam", "Buz", "Cilalı mermer", "En pürüzlü yüzey halıdır; sürtünme büyük, alınan yol kısadır."],
  ["Hangisi sürtünmeyi ARTIRMAK için yapılır?", "Kışın araba lastiğine zincir takmak", "Bisiklet zincirini yağlamak", "Bavula tekerlek takmak", "Yüzerken bone takmak", "Zincir, lastiğin buzda kaymasını önler."],
  ["Hangisi sürtünmeyi AZALTIR?", "Gıcırdayan menteşeyi yağlamak", "Ayakkabı tabanını tırtıklı yapmak", "Banyoya kaymaz paspas koymak", "Buzlu yola kum dökmek", "Yağ, yüzeylerin birbiri üzerinde kolay kaymasını sağlar."],
  ["Sağa doğru kayan bir kutuya etki eden sürtünme kuvvetinin yönü nasıldır?", "Sola doğru", "Sağa doğru", "Yukarı doğru", "Yönü yoktur", "Sürtünme harekete zıttır."],
  ["Paraşütle atlayan kişinin yavaş inmesini sağlayan nedir?", "Hava direnci", "Su direnci", "Kütlesinin azalması", "Yer çekiminin yok olması", "Paraşütün geniş yüzeyi hava direncini artırır."],
  ["Balıkların vücudu ve gemilerin burnu neden benzer şekildedir?", "Su direncini azaltmak için", "Su direncini artırmak için", "Ağırlaşmak için", "Hava direncini artırmak için", "Öne doğru sivrilen şekil suyu kolay yarar."],
  ["Deniz, kutuyu dinamometreyle yavaşça çekiyor: buzda 2 N, tahtada 6 N, halıda 11 N okuyor. Bu veriden ne çıkarılır?", "Yüzey pürüzlendikçe sürtünme artar", "Kutunun kütlesi yüzeye göre değişir", "Buzda sürtünme en büyüktür", "Sürtünme her yüzeyde aynıdır", "Kutu aynı, değişen yüzeydir. En pürüzlü yüzeyde en büyük değer okunmuştur."],
  ["Aynı masada boş koli kolay, dolu koli zor itiliyor. Nedeni hangisidir?", "Ağırlık arttıkça sürtünmenin artması", "Dolu kolinin yüzeyinin değişmesi", "Masanın pürüzünün azalması", "Hava direncinin yok olması", "Yüzey aynı; ağırlık artınca sürtünme kuvveti büyür."],
  ["Sürtünme hiç olmasaydı hangisini yapabilirdik?", "Buzda kayar gibi durmadan ilerlemeyi", "Yürümeyi", "Kalemle yazmayı", "Fren yapıp durmayı", "Yürümek, yazmak ve durmak için sürtünme gerekir."],
  ["Kâğıt buruşturulup bırakılınca, düz hâline göre yere daha çabuk düşer. Neden?", "Hava direnci azaldığı için", "Kütlesi arttığı için", "Yer çekimi arttığı için", "Hava direnci arttığı için", "Yüzeyi küçülünce hava ona daha az direnç gösterir. Kütlesi aynıdır."],
  ["Bir deneyde yüzeyin sürtünmeye etkisi araştırılacak. Hangisi DEĞİŞTİRİLMELİDİR?", "Yalnızca yüzeyin cinsi", "Yalnızca cismin kütlesi", "Hem yüzey hem kütle", "Hem yüzey hem cisim", "Araştırdığımız şeyi değiştirir, diğerlerini aynı tutarız."]],
 o: [{ t: "ayir", ad: "Sürtünmeyi artırır mı, azaltır mı?", c: ["Artırır", "Azaltır"], i: [["Lastiğe zincir takmak", 0], ["Menteşeyi yağlamak", 1], ["Yola kum dökmek", 0], ["Bavula tekerlek takmak", 1], ["Kaleci eldiveni giymek", 0], ["Kayağı cilalamak", 1], ["Merdivene kaymaz bant yapıştırmak", 0], ["Masa altına keçe yapıştırıp kaydırmak", 1]] },
     { t: "ayir", ad: "Hava direnci mi, su direnci mi?", c: ["Hava direnci", "Su direnci"], i: [["Paraşüt", 0], ["Yunusun vücut şekli", 1], ["Bisikletçinin öne eğilmesi", 0], ["Geminin sivri burnu", 1]] }],
 y: [
  ["Bir oyuncak araba aynı eğik düzlemden bırakılıyor. Halıda 40 cm, tahtada 90 cm, camda 150 cm gidiyor. Yüzeyleri sürtünmesi en büyük olandan en küçük olana sıralayıp nedenini yazınız.", ["Sıra: halı – tahta – cam", "Sürtünme büyüdükçe araba daha kısa yol alır (pürüzlü yüzeyde sürtünme fazladır)"]],
  ["Günlük yaşamda sürtünmeyi artırdığımız iki, azalttığımız iki durum yazınız.", ["Artırma örneği 1 (ör. lastiğe zincir)", "Artırma örneği 2 (ör. yola kum dökmek)", "Azaltma örneği 1 (ör. zinciri yağlamak)", "Azaltma örneği 2 (ör. tekerlek kullanmak)"]],
  ["Aynı boyda iki kâğıttan biri düz, diğeri buruşturulmuş olarak aynı yükseklikten bırakılıyor. Hangisi önce düşer? Hangi kuvvetle açıklarsınız?", ["Buruşturulmuş kâğıt önce düşer", "Hava direnci: düz kâğıdın yüzeyi büyük olduğu için ona etki eden hava direnci fazladır"]],
  ["Sürtünme kuvveti olmasaydı günlük yaşamda karşılaşacağımız iki sorunu yazınız.", ["Birinci sorun (ör. yürüyemez, kayardık)", "İkinci sorun (ör. araçlar duramaz, kalem tutulamazdı)"]],
  ["Mert, ağırlığın sürtünmeye etkisini araştırmak istiyor. Deneyinde neyi değiştirmeli, neyi aynı tutmalı? Sonucu tahmin ediniz.", ["Cismin ağırlığını değiştirmeli", "Yüzeyi aynı tutmalı", "Ağırlık arttıkça sürtünme kuvveti artar"]]] },

{ u: 2, kod: "FB.5.3.1", ad: "Bitki ve hayvan hücresi", k: [
  ["Canlının en küçük yapı taşı", "Hücre, canlıların canlılık özelliği gösteren en küçük birimidir. Çoğu gözle görülmez, mikroskopla incelenir."],
  ["Üç temel kısım", "Hücre zarı: hücreyi çevreler, madde giriş çıkışını denetler. Sitoplazma: içini dolduran yumuşak, akışkan kısım; organeller burada bulunur. Çekirdek: hücreyi yönetir."],
  ["Bitki ve hayvan hücresi", "Bitki hücresi köşelidir; hücre duvarı ve kloroplastı vardır, kofulu az sayıda ve büyüktür. Hayvan hücresi ovaldir; hücre duvarı ve kloroplastı yoktur, kofulları küçük ve çoktur.", "hucre"],
  ["Organeller ne iş yapar?", "Mitokondri enerji üretir. Koful su, besin ve atık depolar. Kloroplast ışıkla besin ve oksijen üretir. Ribozom protein üretir."],
  ["Bir ekip daha", "Endoplazmik retikulum hücre içinde madde taşır. Golgi cisimciği maddeleri paketler ve salgılar. Lizozom sindirim yapar. Sentrozom hücre bölünmesinde görevlidir."]],
 q: [
  ["Hangisi yalnızca bitki hücresinde bulunur?", "Kloroplast", "Mitokondri", "Çekirdek", "Hücre zarı", "Kloroplast ve hücre duvarı bitki hücresine özgüdür; öteki yapılar ikisinde de vardır."],
  ["Mikroskopta köşeli, duvarlı ve büyük kofullu bir hücre görüyorsun. Bu hangisi olabilir?", "Yaprak hücresi", "Ağız içi hücresi", "Tavşanın kas hücresi", "İnsan deri hücresi", "Köşeli şekil, hücre duvarı ve büyük koful bitki hücresini gösterir."],
  ["Hücrenin yaşamsal olaylarını yöneten kısım hangisidir?", "Çekirdek", "Hücre zarı", "Koful", "Sitoplazma", "Çekirdek hücrenin yönetim merkezidir."],
  ["Hücreye madde giriş ve çıkışını denetleyen kısım hangisidir?", "Hücre zarı", "Hücre duvarı", "Çekirdek", "Mitokondri", "Hücre zarı seçici bir kapı gibidir. Hücre duvarı ise bitkide sağlamlık verir."],
  ["Enerji santraline benzetilen organel hangisidir?", "Mitokondri", "Koful", "Ribozom", "Kloroplast", "Mitokondri hücrenin enerjisini üretir."],
  ["Koşucunun bacak kası hücrelerinde hangi organelin çok olması beklenir?", "Mitokondri", "Kloroplast", "Koful", "Hücre duvarı", "Çok enerji harcayan hücrede enerji üreten organel çok olur."],
  ["Soğan zarı hücresinde kloroplast görülmez. En doğru açıklama hangisidir?", "Yeşil olmayan bitki kısımlarında kloroplast bulunmayabilir", "Soğan bir hayvandır", "Soğan hücresinin duvarı yoktur", "Soğan canlı değildir", "Soğan toprak altında, ışık almayan bir kısımdır. Yine de bitki hücresidir, duvarı vardır."],
  ["Bitki ve hayvan hücresinin ORTAK özelliği hangisidir?", "Çekirdeklerinin olması", "Köşeli olmaları", "Hücre duvarlarının olması", "Kloroplastlarının olması", "Hücre zarı, sitoplazma ve çekirdek ikisinde de vardır."],
  ["Hayvan hücresinin kofulları için hangisi doğrudur?", "Küçük ve çok sayıdadır", "Büyük ve az sayıdadır", "Hiç yoktur", "Yeşil renklidir", "Bitkide büyük ve az, hayvanda küçük ve çoktur."],
  ["Protein üreten organel hangisidir?", "Ribozom", "Lizozom", "Koful", "Sentrozom", "Ribozom protein üretir; lizozom sindirim yapar."],
  ["Hücre maketinde küçük bir çuval “su, besin ve atık deposu” olarak kullanılmış. Bu hangi organeldir?", "Koful", "Çekirdek", "Mitokondri", "Ribozom", "Depo görevi kofulundur."]],
 o: [{ t: "ayir", ad: "Hangi hücrede?", c: ["Yalnız bitki", "Yalnız hayvan", "İkisi de"], i: [["Hücre duvarı", 0], ["Kloroplast", 0], ["Mitokondri", 2], ["Çekirdek", 2], ["Büyük ve az sayıda koful", 0], ["Küçük ve çok sayıda koful", 1], ["Sitoplazma", 2], ["Oval görünüm", 1], ["Hücre zarı", 2], ["Köşeli görünüm", 0]] },
     { t: "es", ad: "Bu görev kimin?", i: [["Enerji üretir", "Mitokondri"], ["Protein üretir", "Ribozom"], ["Işıkla besin ve oksijen üretir", "Kloroplast"], ["Su, besin ve atık depolar", "Koful"], ["Hücreyi yönetir", "Çekirdek"], ["Maddeleri paketler ve salgılar", "Golgi cisimciği"], ["Hücre içinde madde taşır", "Endoplazmik retikulum"], ["Sindirim yapar", "Lizozom"]] }],
 y: [
  ["Bitki ve hayvan hücresi arasındaki üç farkı yazınız.", ["Hücre duvarı: bitkide var, hayvanda yok", "Kloroplast: bitkide var, hayvanda yok", "Koful bitkide büyük ve az, hayvanda küçük ve çok (ya da bitki köşeli, hayvan oval)"]],
  ["Hücrenin üç temel kısmını ve görevlerini yazınız.", ["Hücre zarı: madde giriş çıkışını denetler", "Sitoplazma: organelleri bulundurur, içini doldurur", "Çekirdek: hücreyi yönetir"]],
  ["Mikroskopta iki hücre görülüyor. 1. hücre köşeli ve yeşil tanecikli, 2. hücre oval ve küçük kofullu. Hangisi bitki, hangisi hayvan hücresidir? Kanıtlarınızı yazınız.", ["1. hücre bitki hücresidir", "Kanıt: köşeli olması ve yeşil tanecikler (kloroplast)", "2. hücre hayvan hücresidir", "Kanıt: oval olması ve kofullarının küçük olması"]],
  ["Hücreyi bir okula benzetelim. Müdür odası, güvenlik kapısı ve depo hangi hücre yapılarına benzer? Nedenlerini yazınız.", ["Müdür odası – çekirdek: yönetir", "Güvenlik kapısı – hücre zarı: giriş çıkışı denetler", "Depo – koful: depolar"]]] },

{ u: 2, kod: "FB.5.3.2", ad: "Hücreden organizmaya", k: [
  ["Küçükten büyüğe", "Hücre → doku → organ → sistem → organizma. Her basamak bir öncekilerin birleşmesiyle oluşur.", "zincir"],
  ["Doku", "Benzer yapı ve görevdeki hücreler bir araya gelir. Örnek: kas hücreleri kas dokusunu oluşturur."],
  ["Organ", "Dokular birleşerek organı oluşturur. Örnek: kalp, mide, göz; bitkide kök, gövde, yaprak."],
  ["Sistem", "Aynı amaç için birlikte çalışan organlar sistemi oluşturur. Örnek: sindirim sistemi; destek ve hareket sistemi."],
  ["Organizma", "Sistemlerin uyum içinde çalıştığı canlı bireydir: sen, bir tavşan, bir havuç bitkisi. Bazı canlılar ise tek hücreden oluşur."]],
 q: [
  ["Basitten karmaşığa doğru sıralama hangisidir?", "Hücre – doku – organ – sistem – organizma", "Doku – hücre – organ – sistem – organizma", "Hücre – organ – doku – sistem – organizma", "Organizma – sistem – organ – doku – hücre", "En küçük hücre, en büyük organizmadır. Son seçenek karmaşıktan basite gider."],
  ["Kas hücreleri bir araya gelerek neyi oluşturur?", "Kas dokusunu", "Kalbi", "Hareket sistemini", "Organizmayı", "Benzer hücreler dokuyu oluşturur."],
  ["Hangisi organdır?", "Mide", "Kas dokusu", "Sindirim sistemi", "Tavşan", "Mide, farklı dokuların birleşmesiyle oluşan bir organdır."],
  ["Mide, bağırsaklar ve yemek borusu birlikte çalışır. Bu birliktelik hangi basamaktır?", "Sistem", "Doku", "Organ", "Hücre", "Birlikte çalışan organlar sistemi oluşturur."],
  ["Bahçedeki tavşanımız hangi basamağa örnektir?", "Organizma", "Sistem", "Organ", "Doku", "Tavşan, bütün sistemleriyle birlikte bir canlı bireydir."],
  ["Harf → kelime → cümle → paragraf → kitap benzetmesinde “kelime” neyin karşılığıdır?", "Dokunun", "Hücrenin", "Organın", "Sistemin", "Harf hücre, kelime doku, cümle organ, paragraf sistem, kitap organizma."],
  ["Hangisi yanlıştır?", "Sistemler birleşerek dokuyu oluşturur", "Dokular birleşerek organı oluşturur", "Organlar birleşerek sistemi oluşturur", "Hücreler birleşerek dokuyu oluşturur", "Sistemler organizmayı oluşturur."],
  ["Bir bitkinin yaprağı hangi basamağa örnektir?", "Organ", "Hücre", "Sistem", "Organizma", "Kök, gövde ve yaprak bitkinin organlarıdır."],
  ["Bir şemada sıra şöyle: sinir hücresi → ? → beyin. Soru işaretine ne gelmelidir?", "Sinir dokusu", "Sinir sistemi", "İnsan", "Kas dokusu", "Hücre ile organ arasındaki basamak dokudur."]],
 o: [{ t: "sira", ad: "Küçükten büyüğe diz", i: ["Hücre", "Doku", "Organ", "Sistem", "Organizma"] },
     { t: "ayir", ad: "Hangi basamak?", c: ["Doku", "Organ", "Sistem", "Organizma"], i: [["Kalp", 1], ["Kas dokusu", 0], ["Sindirim sistemi", 2], ["Tavşan", 3], ["Yaprak", 1], ["Göz", 1], ["Destek ve hareket sistemi", 2], ["Kemik dokusu", 0], ["Ayçiçeği", 3]] }],
 y: [
  ["Hücre, doku, organ, sistem ve organizma kavramları arasındaki ilişkiyi açıklayınız.", ["Hücreler dokuları oluşturur", "Dokular organları oluşturur", "Organlar sistemleri oluşturur", "Sistemler organizmayı oluşturur"]],
  ["Hücreden organizmaya giden yolu günlük yaşamdan bir benzetmeyle anlatınız. (Örnek: tuğla ve ev)", ["En küçük parça hücreye benzetilmiş", "Ara basamaklar doğru sırada (doku, organ, sistem)", "Bütün yapı organizmaya benzetilmiş"]],
  ["Kas hücresi, tavşan, kalp, kas dokusu, dolaşım sistemi. Bu örnekleri basitten karmaşığa sıralayıp her birinin hangi basamak olduğunu yazınız.", ["Kas hücresi (hücre), kas dokusu (doku)", "Kalp (organ), dolaşım sistemi (sistem)", "Tavşan (organizma) en sonda"]]] },

{ u: 2, kod: "FB.5.3.3–4", ad: "Destek ve hareket sistemi", k: [
  ["Ekip üyeleri", "İskelet (kemik, kıkırdak, eklem) ve kaslar. Vücuda şekil verir, dik durmamızı ve hareketi sağlar, iç organları korur."],
  ["Kemik çeşitleri", "Uzun kemik: kol ve bacak. Kısa kemik: el ve ayak bileği. Yassı kemik: kafatası, göğüs kemiği, kaburga, kürek kemiği. Kıkırdak ise kemikten yumuşak ve esnektir: burun ucu, kulak kepçesi.", "kemik"],
  ["Eklem çeşitleri", "Oynar eklem: omuz, dirsek, diz. Yarı oynar eklem: omurga. Oynamaz eklem: kafatası kemikleri arası."],
  ["Kas çeşitleri", "Çizgili kas: iskelete bağlıdır, isteğimizle çalışır, çabuk yorulur. Düz kas: mide, bağırsak gibi iç organlarda; isteğimiz dışında çalışır. Kalp kası: yalnız kalpte; isteğimiz dışında, ritmik çalışır."],
  ["Sağlığı için", "Süt, yoğurt, peynir gibi kalsiyumlu besinler ye, dengeli beslen, hareket et, dik otur, ağır çantayı tek omuzda taşıma, ekran başında uzun kalma. Kemik kırılırsa o bölge oynatılmaz, sağlık kuruluşuna gidilir."]],
 q: [
  ["Hangisi uzun kemiktir?", "Uyluk (bacak) kemiği", "Kafatası kemiği", "El bileği kemiği", "Kaburga", "Kol ve bacak kemikleri uzun kemiktir."],
  ["Kafatası kemikleri arasındaki eklem hangi çeşittir?", "Oynamaz eklem", "Oynar eklem", "Yarı oynar eklem", "Eklem yoktur", "Beyni korumak için hareketsiz birleşmişlerdir."],
  ["Kitap okurken bile mide kasların çalışır. Bu kaslar hangi çeşittir?", "Düz kas", "Çizgili kas", "Kalp kası", "Kıkırdak", "İç organlardaki düz kas isteğimiz dışında çalışır."],
  ["İsteğimizle çalışan ve çabuk yorulan kas hangisidir?", "Çizgili kas", "Düz kas", "Kalp kası", "Hiçbiri", "Koşarken yorulan bacak kasın çizgili kastır."],
  ["Kulak kepçesini büküp bırakınca eski hâline döner. Bunu hangi yapı sağlar?", "Kıkırdak", "Yassı kemik", "Kısa kemik", "Düz kas", "Kıkırdak esnektir."],
  ["Omurgada bulunan ve sınırlı harekete izin veren eklem hangisidir?", "Yarı oynar eklem", "Oynar eklem", "Oynamaz eklem", "Kıkırdaksız eklem", "Eğilip bükülebiliriz ama omuz kadar serbest değil."],
  ["Kapı menteşesi vücudumuzda en çok hangisine benzer?", "Dirsek eklemi", "Kafatası eklemi", "Kaburga", "Kulak kepçesi", "Dirsek oynar eklemdir; menteşe gibi açılıp kapanır."],
  ["Arkadaşın düştü ve kolunun kırıldığından şüpheleniyorsun. Hangisini yapmalısın?", "Kolunu oynatmamasını sağlayıp hemen bir yetişkin çağırmak", "Kolunu çekip düzeltmeye çalışmak", "Kolunu ovmak", "Oyuna devam etmesini söylemek", "Kırık şüphesinde bölge hareket ettirilmez, yardım istenir."],
  ["Hangisi kemik ve kas sağlığına ZARARLIDIR?", "Ağır çantayı hep aynı omuzda taşımak", "Süt ve yoğurt tüketmek", "Açık havada hareket etmek", "Dik oturmak", "Tek omuza binen yük omurgayı ve duruşu bozar."],
  ["Kalp kası ile çizgili kasın farkı hangisidir?", "Kalp kası isteğimiz dışında çalışır", "Kalp kası kemiklere bağlıdır", "Kalp kası çabuk yorulur", "Kalp kası bacakta bulunur", "Kalp ömür boyu, sen düşünmesen de ritmik çalışır."]],
 o: [{ t: "ayir", ad: "Kemikleri ayır", c: ["Uzun", "Kısa", "Yassı"], i: [["Kol kemiği", 0], ["Kafatası", 2], ["El bileği", 1], ["Bacak kemiği", 0], ["Göğüs kemiği", 2], ["Ayak bileği", 1]] },
     { t: "ayir", ad: "Eklemleri ayır", c: ["Oynar", "Yarı oynar", "Oynamaz"], i: [["Omuz", 0], ["Omurga", 1], ["Kafatası", 2], ["Diz", 0], ["Dirsek", 0]] },
     { t: "ayir", ad: "Kasları ayır", c: ["Çizgili kas", "Düz kas", "Kalp kası"], i: [["Bacak kası", 0], ["Bağırsak kası", 1], ["Kalpte bulunur", 2], ["Mide kası", 1], ["İsteğimizle çalışır", 0]] }],
 y: [
  ["Destek ve hareket sisteminin üç görevini yazınız.", ["Vücuda şekil verir, dik durmayı sağlar", "Hareketi sağlar", "İç organları korur"]],
  ["Üç kas çeşidini, bulunduğu yer ve isteğimizle çalışıp çalışmadığıyla birlikte yazınız.", ["Çizgili kas: iskelete bağlı, istekli", "Düz kas: iç organlarda, istek dışı", "Kalp kası: kalpte, istek dışı"]],
  ["Merih ağır çantasını tek omzunda taşıyor, saatlerce eğik oturup tablet oynuyor. Merih'e nedenleriyle iki öneri yazınız.", ["Çantasını hafifletip iki omzunda taşımalı, omurgası zorlanmasın", "Dik oturmalı, ekran süresini azaltıp hareket etmeli, kasları güçlensin"]]] }
];
/* 1. dönem 2. yazılı: senaryolarda konu başına soru sayısı (konu sırasıyla) */
const SENARYO = [[0,0,0,1,1,2,2,2,1,0],[0,0,2,0,0,2,2,0,1,0],[0,0,1,1,0,2,1,2,1,0],[0,1,1,0,1,1,2,2,0,0],[0,1,0,0,1,2,3,0,0,0]];
/* Günlük plan sırası: önce yazılıda çıkabilecek konular, sonda yalnızca AGİS ve genel tekrar için olanlar */
const PLAN = [4, 5, 6, 7, 8, 1, 2, 3, 0, 9];
