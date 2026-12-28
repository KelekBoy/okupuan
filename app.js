const READING_TEXTS = {
    tr: [
        // 1. Sınıf (~60 kelime)
        {
            id: "ali",
            level: "1. Sınıf",
            title: "Ali'nin Güzel Günü",
            text: "Ali sabah erkenden uyandı. Yüzünü yıkadı ve kahvaltısını yaptı. Çantasını alıp okuluna gitti. Sınıfta öğretmeniyle selamlaştı. Teneffüste arkadaşlarıyla bahçede top oynadı. Sıra okuma saatine gelince kitabını açtı. İlk satırları ağır ağır ve dikkatle okudu. Zil çalınca evine döndü. Annesine gününü anlattı. Akşam yemeğinden sonra dişlerini fırçaladı. Mutlu bir şekilde yatağına girdi. Yarın için yeni bir kitap seçti."
        },
        {
            id: "kedi-pamuk",
            level: "1. Sınıf",
            title: "Minik Kedi Pamuk",
            text: "Pamuk bembeyaz tüylü minik bir kediydi. Pencerenin önünde güneşin doğuşunu izledi. Mutfaktan gelen sesle kulaklarını dikti. Tabağındaki sütü yavaşça içti. Sonra yumuşak halının üstünde yuvarlandı. Kırmızı ip yumağını kovaladı. Koltuğun altına saklanıp bekledi. Efe onu bulunca ikisi de güldü. Akşam olunca sepetine kıvrıldı. Mırıldanarak derin bir uykuya daldı. Rüyasında kelebekler gördü."
        },
        {
            id: "kirmizi-balon",
            level: "1. Sınıf",
            title: "Kırmızı Balon",
            text: "Ece parkta kırmızı bir balon aldı. İpini bileğine sıkıca bağladı. Salıncakta sallanırken balon da yükseldi. Rüzgâr esince hafifçe sağa sola döndü. Bankta oturan dedesine el salladı. Birden ip gevşedi ve kaydı. Balon bulutlara doğru uçtu. Ece önce biraz üzüldü. Sonra gökyüzünde parlamasını izledi. Eve dönünce resmi defterine çizdi. Güzel bir anı kaldı."
        },
        {
            id: "minik-tohum",
            level: "1. Sınıf",
            title: "Saksıdaki Tohum",
            text: "Can küçük bir saksıya tohum ekti. Toprağı nazikçe örttü ve suladı. Her gün pencere önüne koydu. Güneş ışığı saksıyı ısıttı. Bir hafta sonra yeşil bir filiz çıktı. Can sevinçle kardeşini çağırdı. Yapraklar büyüdükçe gövde güçlendi. Küçük bir çiçek tomurcuğu belirdi. Sabahları suyunu hiç unutmadı. Bahar gelince oda mis gibi koktu."
        },
        {
            id: "yagmurlu-gun",
            level: "1. Sınıf",
            title: "Yağmurlu Gün",
            text: "Bulutlar gökyüzünü griye boyadı. Camlara ince damlalar vurdu. Mert sarı yağmurluğunu giydi. Çizmelerini ayağına geçirdi. Şemsiyesini açıp kapıdan çıktı. Su birikintilerinin kenarından yürüdü. Ağaçların yaprakları yıkandı. Sokak kedisi saçak altında bekledi. Mert ona biraz mama bıraktı. Eve girince sıcak çorba içti. Kurulanıp kitabını aldı."
        },
        // 2. Sınıf (~90 kelime)
        {
            id: "orman",
            level: "2. Sınıf",
            title: "Ormandaki Dostlar",
            text: "Küçük sincap ormanda fındık topladı. Sepeti dolunca tavşanın yanına koştu. Tavşan ona yardım etti ve birlikte dere kenarında mola verdiler. Soğuk sudan içip serinlediler. Yukarıdaki dallarda kuşlar neşeyle ötüyordu. İki dost yeni bir patika keşfetti. Çimenlerin arasında papatyalar açmıştı. Güneş batarken gökyüzü turuncuya döndü. Sincap kalan fındıkları kovuğuna taşıdı. Tavşan da kendi yuvasına yöneldi. Ertesi gün yeniden buluşmak için sözleştiler. Orman sessizliğe büründü. Ay ışığı yaprakların arasından süzüldü."
        },
        {
            id: "uzay",
            level: "2. Sınıf",
            title: "Yıldız Yolculuğu",
            text: "Defne teleskopla gökyüzüne baktı. Karanlık gecede parlayan yıldızları saydı. Merakla yeni gezegenler ve uydular hayal etti. Defterine gördüğü şekilleri özenle çizdi. Babası ona takımyıldızların isimlerini anlattı. Kutup Yıldızı'nı bulunca çok sevindi. Bir gün astronot olup Ay'a inmeyi düşündü. Camdan esen serin rüzgâr perdeleri kıpırdattı. Defne notlarının altına bir soru ekledi. Işıkları kapatıp yatağına uzandı. Uykuya dalarken yıldızlar hâlâ parlıyordu."
        },
        {
            id: "mavi-bisiklet",
            level: "2. Sınıf",
            title: "Mavi Bisiklet",
            text: "Kaan doğum gününde mavi bir bisiklet kazandı. İlk gün biraz tedirgin oldu. Babası selenin arkasından tutarak destek verdi. Kısa sürede dengeyi kurmayı öğrendi. Mahalle yolunda pedalları ritimle çevirdi. Zilini çalarak komşulara selam verdi. Parktaki düz yolda hızını artırdı. Frenleri yumuşakça sıkmayı unutmadı. Akşamüstü eve dönerken lastikleri tozlanmıştı. Bisikleti bezle silip yerine koydu. Yarınki tur için plan yaptı."
        },
        {
            id: "arilar-vadisi",
            level: "2. Sınıf",
            title: "Çalışkan Arılar",
            text: "Vadi boyunca rengârenk çiçekler açmıştı. Arılar sabahın ilk ışıklarıyla yola çıktı. Her biri farklı bir çiçeğe kondu. Polenleri dikkatle toplayıp sepetlerine doldurdu. Kovana döndüklerinde bal petekleri parlıyordu. Kraliçe arının etrafında düzenli bir telaş vardı. Akşamüstü rüzgâr serinleyince uçuş azaldı. Kapıdaki nöbetçiler girişi korudu. Doğanın bu uyumu herkesi hayran bıraktı. Tatlı bir emek günü geride kaldı."
        },
        {
            id: "kucuk-ressam",
            level: "2. Sınıf",
            title: "Küçük Ressam",
            text: "Selin suluboya kutusunu masaya yaydı. Fırçasını temiz suya batırdı. Kâğıda önce geniş bir deniz çizdi. Uzakta yelkenli bir tekne göründü. Kıyıya martılar ve kayalar ekledi. Gökyüzünde bulutları açık maviyle taradı. Boyalar kurudukça tablo canlandı. Annesi resmi görünce gülümsedi. Mutfak dolabının kapağına astılar. Selin yeni bir manzara daha denemek istedi."
        },
        // 3. Sınıf (~120 kelime)
        {
            id: "kutuphane",
            level: "3. Sınıf",
            title: "Gizemli Kitaplık",
            text: "Mahalledeki kütüphane bugün çok kalabalıktı. Öğrenciler tarih, doğa ve bilim kitapları seçti. Rafların arasında sessizce dolaştılar. Görevli abla aradıkları ansiklopediyi hemen buldu. Masalara oturup notlar almaya başladılar. Bilmedikleri kelimeleri sözlükten kontrol ettiler. Sessizce okudukça yeni fikirler öğrendiler. Bir grup arkadaş proje için kaynak topladı. Defterlerine özetler çıkarıp tarih attılar. Saat ilerleyince ödünç aldıkları kitapları kaydettiler. Kapıdan çıkarken yüzlerinde merak vardı. Evde okumaya devam edeceklerdi. Kütüphane her gün yeni bir kapı açıyordu."
        },
        {
            id: "bahce",
            level: "3. Sınıf",
            title: "Okul Bahçesi İmecesi",
            text: "Sınıfça bahçeye fidan dikmek için toplandık. Öğretmenimiz çalışma planını tahtaya yazdı. Toprağı küreklerle kazdık ve taşları ayıkladık. Fidanları çukurlara dikkatle yerleştirdik. Can suyunu verdik ve etrafını taşlarla çevirdik. Küçük etiketlere ağaçların türünü yazdık. Rüzgârda devrilmemeleri için destek çubukları çaktık. İş bitince ellerimizi yıkayıp su içtik. Baharda çiçek açmasını sabırsızlıkla bekliyoruz. Her öğrenci bir ağacın sorumluluğunu aldı. Okul bahçesi daha canlı göründü. Emek paylaşmanın değerini anladık."
        },
        {
            id: "saat-kulesi",
            level: "3. Sınıf",
            title: "Eski Saat Kulesi",
            text: "Meydandaki eski saat kulesi yıllardır ayaktaydı. Taş duvarlarında geçmişin izleri görünüyordu. Çarşı esnafı zamanı çoğu zaman ona bakarak ölçerdi. Usta bir saatçi bakıma geldiğinde çocuklar toplandı. Dişlilerin nasıl döndüğünü merakla izlediler. Yağlanan miller sessizce çalışmaya başladı. Çan ilk vuruşunu yaptığında yankı yayıldı. Herkes başını kaldırıp yelkovanı takip etti. Küçük bir tamir bile düzeni korumuştu. Şehir meydanı yeniden canlandı."
        },
        {
            id: "deniz-feneri",
            level: "3. Sınıf",
            title: "Kıyıdaki Fener",
            text: "Dalgalar kayalıklara köpükler bırakarak çarpıyordu. Sis çöktüğünde limandaki tekneler yönünü şaşırdı. Fener bekçisi ışığı düzenli aralıklarla yaktı. Dönen mercek karanlığı delip denize uzandı. Uzaktaki balıkçılar güvenli rotayı fark etti. Kıyıya yaklaşırken motorların sesi netleşti. Sabaha karşı fırtına yavaşça dindi. Limana bağlanan tekneler yükünü boşalttı. Fener bir geceyi daha güvenle tamamladı."
        },
        {
            id: "bilim-senligi",
            level: "3. Sınıf",
            title: "Okul Bilim Şenliği",
            text: "Spor salonu rengârenk stantlarla doldu. Her grup kendi deneyini ziyaretçilere anlattı. Basit bir su filtresi en çok ilgiyi çekti. Kirli suyun katmanlardan geçip berraklaşması alkış aldı. Başka bir masada rüzgâr türbini modeli döndü. Öğrenciler sorulara sabırla yanıt verdi. Veliler notlar alarak gezdi. Jüri emeği ve sunumu değerlendirdi. Gün sonunda herkes yeni şeyler öğrenmişti."
        },
        // 4. Sınıf (~150 kelime)
        {
            id: "nehir-yolculugu",
            level: "4. Sınıf",
            title: "Dağdan Denize Nehir",
            text: "Yüksek dağların zirvesinde eriyen karlar ince bir dere oluşturdu. Kayaların arasından süzülen su vadilere indikçe güçlendi. Kenarındaki söğütler rüzgârda eğilip suya selam verdi. Köprülerin altından geçerken şehrin gürültüsünü taşıdı. Tarlalardaki ekinlere bereket, kuşlara serinlik oldu. Baraj gölünde bir süre dinlenip enerjiye dönüştü. Aşağıdaki ovalarda kıvrılarak ilerledi. Balıkçılar sabah sisinde ağlarını suyla buluşturdu. Sulak alanlarda sazlıklar rüzgârla hışırdadı. Sonunda tuzlu sularla kucaklaşıp denize karıştı. Her damla binlerce kilometrelik bir yolculuğun parçasıydı. Doğa sabırla şekil vermeye devam ediyordu. Kıyıda yürüyenler bu döngüyü hayretle izledi."
        },
        {
            id: "harita-avcisi",
            level: "4. Sınıf",
            title: "Eski Haritanın İzinde",
            text: "Dedemin sandığından sararmış bir kasaba haritası çıktı. Kenarındaki notlar yıllar öncesine ait yürüyüş rotalarını gösteriyordu. Pusulayı kontrol edip kuzey yönünü belirledik. Adımlarımızı sayarak ilk işaret taşına ulaştık. Kurumuş çeşmenin yanındaki oymalı taş dikkatimizi çekti. Defterimize yükseklik ve mesafe tahminlerini kaydettik. Gölgelerin uzamasıyla dönüş vaktinin geldiğini anladık. Kaybolmamak için geçtiğimiz kavşakları not ettik. Acele etmeden aynı patikadan geri döndük. Evde haritayı cam çerçeveye yerleştirdik. Keşfetmek kadar planlı hareket etmek de önemliydi."
        },
        {
            id: "geri-donusum",
            level: "4. Sınıf",
            title: "Atölyede Dönüşüm",
            text: "Tasarım kulübü bu ay atık malzemelere odaklandı. Kâğıt, cam ve metal kutular türlerine göre ayrıldı. Eski kartonlardan sağlam kitaplık bölmeleri üretildi. Plastik kapaklardan renkli mozaik panolar hazırlandı. Her parçanın bir sonraki kullanım alanı tartışıldı. Gereksiz tüketimi azaltmanın en etkili yolu üretimi planlamaktı. Sergi açıldığında ziyaretçiler malzemelerin önceki halini tanıyamadı. Öğrenciler kendi tasarımlarını sunarken özgüven kazandı. Küçük bir alışkanlık büyük bir fark yaratabilirdi."
        },
        {
            id: "gokyuzu-gozlemi",
            level: "4. Sınıf",
            title: "Yaylada Gökyüzü Gözlemi",
            text: "Şehir ışıklarından uzak yaylada gökyüzü tertemizdi. Kamp alanına kurulan dürbünler sırayla ayarlandı. Samanyolu kuşağı bulutsuz gecede net biçimde seçildi. Meteor yağmuru başladığında kısa ışık çizgileri belirdi. Gözlem defterine saat ve yön bilgileri işlendi. Soğuyan havada sıcak bitki çayları dağıtıldı. Gece boyunca sessizlik ve merak hâkimdi. Sabah güneşi doğarken ekipmanlar toplandı. Doğa bilimi sabırla bakmayı öğretiyordu."
        },
        {
            id: "zaman-kapsulu",
            level: "4. Sınıf",
            title: "Sınıfın Zaman Kapsülü",
            text: "Dönem sonunda metal bir kutunun içine mektuplar koyduk. Herkes beş yıl sonraki kendisine bir tavsiye yazdı. En sevdiğimiz kitapların listesini de ekledik. Kutunun kapağını mühürleyip okul arşivine teslim ettik. Tarihini ve sınıf adını üzerine kazıdık. Gelecekteki mezunların bu satırları okuyacağını düşündük. Bugünkü hayallerimiz zamanla dönüşecekti. Hatıraları korumak geçmişle bağ kurmayı kolaylaştırıyordu. O gün hepimiz için unutulmazdı."
        }
    ],
    en: [
        // Grade 1 (~60 words)
        {
            id: "en-g1-1",
            level: "1. Sınıf",
            title: "Sam's Morning",
            text: "Sam woke up early in the morning. He washed his face and ate toast. He packed his small blue bag. Then he walked to school with his dad. At recess he played ball with friends. The sun shone bright in the clear sky. After class he read a short story. At home he shared a snack. Soon it was time for bed."
        },
        {
            id: "en-g1-2",
            level: "1. Sınıf",
            title: "The Red Kite",
            text: "Mia held a bright red kite. The wind blew across the green hill. Her kite rose high above the trees. She smiled and pulled the string gently. A bird flew past in the distance. Mia waved to her little brother. Clouds drifted slowly overhead. When evening came she rolled the string. It was a fun day."
        },
        {
            id: "en-g1-3",
            level: "1. Sınıf",
            title: "Puppy in the Yard",
            text: "Max is a happy brown puppy. He loves to chase soft leaves. In the yard he found a stick. He brought it right to his owner. Water splashed in his metal bowl. After a nap he barked at a snail. The gate clicked open as guests arrived. Max wagged his tail fast."
        },
        {
            id: "en-g1-4",
            level: "1. Sınıf",
            title: "Baking Cookies",
            text: "Leo and Mom mixed flour and sugar. They added warm butter and two eggs. Dough felt soft on their hands. Leo shaped stars and round moons. The oven glowed inside the kitchen. Soon a sweet smell filled the room. They waited for the tray to cool. Each cookie tasted warm and crisp."
        },
        {
            id: "en-g1-5",
            level: "1. Sınıf",
            title: "Rainy Boots",
            text: "Rain tapped softly on the window. Nora put on her yellow boots. She opened a wide umbrella outside. Puddles reflected the gray clouds above. She jumped carefully near the curb. Ducks quacked near the small pond. Wet leaves shone under street lamps. Inside she dried her coat."
        },
        // Grade 2 (~90 words)
        {
            id: "en-g2-1",
            level: "2. Sınıf",
            title: "Forest Helpers",
            text: "A little squirrel gathered acorns in the woods. His basket grew heavy before noon. Rabbit arrived and helped carry the load. They rested beside a cool stream and drank fresh water. Birds sang from tall pine branches. Together they found a quiet path filled with daisies. As sunset painted the sky orange, shadows stretched across the grass. Squirrel stored the nuts inside a hollow trunk. Rabbit hopped back toward the burrow. Both friends promised to meet again tomorrow."
        },
        {
            id: "en-g2-2",
            level: "2. Sınıf",
            title: "Starry Notebook",
            text: "Chloe pointed her telescope at the night sky. Bright stars blinked like tiny lanterns. She imagined distant planets and icy moons. In her notebook she sketched each shape carefully. Her grandfather named the constellations one by one. Finding the North Star made her beam with pride. Cool air moved the curtains by the window. She wrote one new question below her notes. Lights clicked off as dreams began."
        },
        {
            id: "en-g2-3",
            level: "2. Sınıf",
            title: "The Blue Bike",
            text: "Owen received a blue bike for his birthday. At first he felt a little nervous. His father held the seat for two blocks. Soon Owen kept his balance all by himself. He rang the brass bell along the park lane. Brakes stopped the wheels smoothly near the bench. Dust covered the tires by late afternoon. He wiped the frame with a clean cloth."
        },
        {
            id: "en-g2-4",
            level: "2. Sınıf",
            title: "Busy Garden Bees",
            text: "Wildflowers bloomed across the sunny meadow. Bees left the hive at dawn. Each insect visited clover and lavender blossoms. Golden pollen filled their tiny baskets. Inside the wooden box honeycombs glistened. Guards watched the entrance as breezes cooled. Nature worked in quiet harmony all day."
        },
        {
            id: "en-g2-5",
            level: "2. Sınıf",
            title: "Watercolor Bay",
            text: "Hannah opened her travel paint box on the deck. Clean water rinsed the bristles of her brush. Broad blue strokes formed a calm harbor. A white sailboat rested near the pier. Seagulls circled above dark coastal rocks. Once dry the painting looked bright and alive."
        },
        // Grade 3 (~120 words)
        {
            id: "en-g3-1",
            level: "3. Sınıf",
            title: "Inside the Library",
            text: "The neighborhood library was lively all afternoon. Students picked history, nature, and science books. They walked between tall shelves without making noise. The librarian found a thick atlas in seconds. At wooden tables readers copied important facts. Unfamiliar words were checked in a dictionary. Reading carefully helped everyone learn new ideas. One group gathered sources for a class poster. Dates and summaries filled their notebooks. Before leaving they checked out two stories. Each visit opened a fresh door."
        },
        {
            id: "en-g3-2",
            level: "3. Sınıf",
            title: "Schoolyard Planting",
            text: "Our class gathered to plant young trees. The teacher drew a clear plan on the board. We dug into rich soil and cleared loose stones. Roots were placed gently inside each hole. Fresh water soaked the earth around the trunks. Wooden tags listed every species in neat letters. Stakes kept the saplings steady during gusts. Afterward we washed our hands and shared water. Spring blossoms will reward our teamwork."
        },
        {
            id: "en-g3-3",
            level: "3. Sınıf",
            title: "The Clock Tower",
            text: "The old tower stood above the market square. Stone walls carried marks from many decades. Shopkeepers often checked its hands during busy hours. When a watchmaker arrived, children gathered nearby. Gears turned smoothly after a drop of oil. Chimes echoed across rooftops at noon. Careful maintenance kept the whole town in rhythm."
        },
        {
            id: "en-g3-4",
            level: "3. Sınıf",
            title: "Harbor Lighthouse",
            text: "Waves crashed against dark cliffs during heavy fog. Fishing boats struggled to judge the channel. The keeper switched on the rotating beam. Bright light cut through mist toward open water. Captains adjusted course and reached the pier safely. Morning breeze cleared the harbor at last."
        },
        {
            id: "en-g3-5",
            level: "3. Sınıf",
            title: "Science Fair Day",
            text: "The gym filled with colorful project tables. Teams explained experiments to curious visitors. A simple sand filter drew big crowds. Dirty water turned clear layer by layer. Wind turbines spun beside solar models. Judges praised clear notes and teamwork."
        },
        // Grade 4 (~150 words)
        {
            id: "en-g4-1",
            level: "4. Sınıf",
            title: "From Peak to Sea",
            text: "Melting snow on high ridges formed a narrow stream. Tumbling over granite boulders, the water gained strength. Willows along the banks bowed toward the current. Bridges carried city traffic above its steady flow. Farmlands drank deeply while herons hunted along reeds. Inside a reservoir quiet water turned into clean power. Winding across flat valleys, the river broadened. Fishermen cast nets through silver morning mist. Marsh grasses whispered in the coastal breeze. At last fresh water met the open ocean. Every drop belonged to a long journey. Walkers paused to admire the cycle."
        },
        {
            id: "en-g4-2",
            level: "4. Sınıf",
            title: "Trail of the Map",
            text: "A faded town map rested inside Grandfather's trunk. Pencil marks traced old trails across nearby hills. Using a compass we confirmed true north. Counting steps brought us to the first boundary stone. Carved symbols near a dry fountain caught our attention. Distance estimates went straight into our field log. Lengthening shadows reminded us to turn back early. Staying on marked paths kept everyone safe."
        },
        {
            id: "en-g4-3",
            level: "4. Sınıf",
            title: "Workshop Redesign",
            text: "The design club focused on discarded materials this month. Paper, glass, and aluminum were sorted carefully. Sturdy bookshelves grew out of shipping cardboard. Bottle caps formed bright mosaics on display boards. Students debated practical uses before cutting anything. Thoughtful planning reduced waste across the entire school."
        },
        {
            id: "en-g4-4",
            level: "4. Sınıf",
            title: "Highland Skywatch",
            text: "Far from city glare the highland sky looked crisp. Binoculars were focused one turn at a time. The Milky Way arched clearly above silent tents. Brief streaks appeared during the meteor shower. Observers logged exact times and directions. Warm tea helped everyone through chilly hours."
        },
        {
            id: "en-g4-5",
            level: "4. Sınıf",
            title: "The Time Capsule",
            text: "At term's end we sealed letters inside a steel box. Each student wrote advice for five years ahead. Favorite book titles joined the collection. School archives stored the labeled capsule safely. Future readers would discover our hopes and questions."
        }
    ]
};

const STORAGE_KEYS = {
    bestScore: "okupuan_best_score",
    totalReads: "okupuan_total_reads",
    settings: "okupuan_settings"
};

const UI_TEXT = {
    tr: {
        homeTitle: "Okuma Atölyesi",
        homeSubtitle: "Dilini ve sınıfını seç, ayarlarını kontrol et, metne geç.",
        settingsBtn: "Ayarlar",
        startBtn: "Okumaya Başla",
        recordStart: "Kaydı Başlat",
        recordStop: "Kaydı Bitir ve Analiz Et",
        backHome: "Seçim Ekranı",
        statusReady: "Hazır olduğunda kaydı başlat.",
        statusListening: "Dinleniyor: ",
        statusRead: "Metni sesli oku...",
        resultTitle: "Okuma Analizi",
        retryBtn: "Tekrar Oku",
        pickAnother: "Metin Seç",
        okLegend: "Doğru",
        badLegend: "Tekrar",
        wordsSuffix: "kelime",
        bestPrefix: "En Yüksek",
        totalPrefix: "Tamamlanan",
        heardPrefix: "Sistemin duyduğu"
    },
    en: {
        homeTitle: "Reading Studio",
        homeSubtitle: "Choose language and grade, check options, then start.",
        settingsBtn: "Settings",
        startBtn: "Start Reading",
        recordStart: "Start Recording",
        recordStop: "Stop & Analyze",
        backHome: "Selection",
        statusReady: "Press start when ready to read.",
        statusListening: "Listening: ",
        statusRead: "Read the passage aloud...",
        resultTitle: "Reading Analysis",
        retryBtn: "Read Again",
        pickAnother: "Choose Text",
        okLegend: "Correct",
        badLegend: "Retry",
        wordsSuffix: "words",
        bestPrefix: "Best",
        totalPrefix: "Completed",
        heardPrefix: "Heard"
    }
};

const startButton = document.getElementById("startButton");
const home = document.getElementById("home");
const reading = document.getElementById("reading");
const resultSection = document.getElementById("result");
const readingTextEl = document.getElementById("readingText");
const activeTitleEl = document.getElementById("activeTitle");
const activeLevelTagEl = document.getElementById("activeLevelTag");
const wordCountBadgeEl = document.getElementById("wordCountBadge");
const textListEl = document.getElementById("textList");
const wordResultsEl = document.getElementById("wordResults");
const scoreTextEl = document.getElementById("scoreText");
const metaStatsEl = document.getElementById("metaStats");
const starsBoxEl = document.getElementById("starsBox");
const progressBarEl = document.getElementById("progressBar");
const timerBadgeEl = document.getElementById("timerBadge");
const bestScoreBadgeEl = document.getElementById("bestScoreBadge");
const totalReadsBadgeEl = document.getElementById("totalReadsBadge");
const selectedSummaryEl = document.getElementById("selectedSummary");
const langBadgeEl = document.getElementById("langBadge");
const toggleSettingsBtn = document.getElementById("toggleSettingsBtn");
const settingsPanel = document.getElementById("settingsPanel");
const langSelect = document.getElementById("langSelect");
const fontSizeSelect = document.getElementById("fontSizeSelect");
const toleranceSelect = document.getElementById("toleranceSelect");
const saveAudioCheck = document.getElementById("saveAudioCheck");
const retryButton = document.getElementById("retryButton");
const backHomeButton = document.getElementById("backHomeButton");
const resultHomeButton = document.getElementById("resultHomeButton");
const recordButton = document.getElementById("recordButton");
const recordStatus = document.getElementById("recordStatus");
const audioBox = document.getElementById("audioBox");

let settings = {
    lang: "tr",
    fontSize: "large",
    tolerance: "lenient",
    saveAudio: true
};

let activeLevel = "1. Sınıf";
let selectedText = READING_TEXTS.tr[0];
let timerInterval = null;
let elapsedSeconds = 0;

function loadSettings() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.settings) || "{}");
        settings = { ...settings, ...saved };
    } catch (_) {}
    langSelect.value = settings.lang;
    fontSizeSelect.value = settings.fontSize;
    toleranceSelect.value = settings.tolerance;
    saveAudioCheck.checked = Boolean(settings.saveAudio);
    applyFontSize();
}

function saveSettings() {
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
}

function applyFontSize() {
    [readingTextEl, wordResultsEl].forEach((el) => {
        el.classList.remove("font-normal", "font-large", "font-xlarge");
        el.classList.add(`font-${settings.fontSize}`);
    });
}

function countWords(text) {
    return text.trim().split(/\s+/).filter(Boolean).length;
}

function loadStats() {
    const t = UI_TEXT[settings.lang];
    const best = Number(localStorage.getItem(STORAGE_KEYS.bestScore) || 0);
    const total = Number(localStorage.getItem(STORAGE_KEYS.totalReads) || 0);
    bestScoreBadgeEl.textContent = `${t.bestPrefix}: %${best}`;
    totalReadsBadgeEl.textContent = `${t.totalPrefix}: ${total}`;
}

function saveStats(percent) {
    const prevBest = Number(localStorage.getItem(STORAGE_KEYS.bestScore) || 0);
    const prevTotal = Number(localStorage.getItem(STORAGE_KEYS.totalReads) || 0);
    localStorage.setItem(STORAGE_KEYS.bestScore, String(Math.max(prevBest, percent)));
    localStorage.setItem(STORAGE_KEYS.totalReads, String(prevTotal + 1));
    loadStats();
}

function applyUILanguage() {
    const t = UI_TEXT[settings.lang];
    document.documentElement.lang = settings.lang;
    langBadgeEl.textContent = settings.lang.toUpperCase();
    document.getElementById("homeTitle").textContent = t.homeTitle;
    document.getElementById("homeSubtitle").textContent = t.homeSubtitle;
    toggleSettingsBtn.textContent = t.settingsBtn;
    startButton.textContent = t.startBtn;
    backHomeButton.textContent = t.backHome;
    document.getElementById("resultTitle").textContent = t.resultTitle;
    retryButton.textContent = t.retryBtn;
    resultHomeButton.textContent = t.pickAnother;
    document.getElementById("lblOk").textContent = t.okLegend;
    document.getElementById("lblBad").textContent = t.badLegend;
    if (!isRecording) {
        recordButton.textContent = t.recordStart;
    }
    loadStats();
}

function renderTextCards() {
    const t = UI_TEXT[settings.lang];
    const pool = READING_TEXTS[settings.lang] || READING_TEXTS.tr;
    const filtered = pool.filter((item) => item.level === activeLevel);

    if (!filtered.some((item) => item.id === selectedText.id)) {
        selectedText = filtered[0] || pool[0];
    }

    textListEl.innerHTML = "";
    filtered.forEach((item) => {
        const wc = countWords(item.text);
        const card = document.createElement("div");
        card.className = "text-option" + (item.id === selectedText.id ? " selected" : "");
        card.innerHTML = `
            <div class="text-option-meta">
                <span>${item.level}</span>
                <span>${wc} ${t.wordsSuffix}</span>
            </div>
            <div class="text-option-title">${item.title}</div>
            <div class="text-option-preview">${item.text}</div>
        `;
        card.addEventListener("click", () => {
            selectedText = item;
            applySelectedText();
            renderTextCards();
        });
        textListEl.appendChild(card);
    });
    applySelectedText();
}

function applySelectedText() {
    const t = UI_TEXT[settings.lang];
    const wc = countWords(selectedText.text);
    activeTitleEl.textContent = selectedText.title;
    activeLevelTagEl.textContent = `${selectedText.level.toUpperCase()} • ${settings.lang.toUpperCase()}`;
    wordCountBadgeEl.textContent = `${wc} ${t.wordsSuffix}`;
    readingTextEl.textContent = selectedText.text;
    selectedSummaryEl.textContent = `${selectedText.level} · ${selectedText.title} (${wc} ${t.wordsSuffix})`;
}

function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
}

function startTimer() {
    stopTimer();
    elapsedSeconds = 0;
    timerBadgeEl.textContent = "00:00";
    timerInterval = setInterval(() => {
        elapsedSeconds++;
        timerBadgeEl.textContent = formatTime(elapsedSeconds);
    }, 1000);
}

function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

toggleSettingsBtn.addEventListener("click", () => {
    settingsPanel.classList.toggle("hidden");
});

langSelect.addEventListener("change", () => {
    settings.lang = langSelect.value;
    saveSettings();
    applyUILanguage();
    renderTextCards();
});

fontSizeSelect.addEventListener("change", () => {
    settings.fontSize = fontSizeSelect.value;
    saveSettings();
    applyFontSize();
});

toleranceSelect.addEventListener("change", () => {
    settings.tolerance = toleranceSelect.value;
    saveSettings();
});

saveAudioCheck.addEventListener("change", () => {
    settings.saveAudio = saveAudioCheck.checked;
    saveSettings();
});

document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
        document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        activeLevel = chip.dataset.level;
        renderTextCards();
    });
});

function showHome() {
    stopRecordingIfActive();
    stopTimer();
    reading.classList.add("hidden");
    resultSection.classList.add("hidden");
    home.classList.remove("hidden");
}

startButton.addEventListener("click", () => {
    applySelectedText();
    home.classList.add("hidden");
    resultSection.classList.add("hidden");
    reading.classList.remove("hidden");
    progressBarEl.style.width = "0%";
    timerBadgeEl.textContent = "00:00";
    audioBox.innerHTML = "";
    recordStatus.textContent = UI_TEXT[settings.lang].statusReady;
});

backHomeButton.addEventListener("click", showHome);
resultHomeButton.addEventListener("click", showHome);

retryButton.addEventListener("click", () => {
    resultSection.classList.add("hidden");
    reading.classList.remove("hidden");
    progressBarEl.style.width = "0%";
    timerBadgeEl.textContent = "00:00";
    audioBox.innerHTML = "";
    recordButton.textContent = UI_TEXT[settings.lang].recordStart;
    recordButton.classList.remove("recording");
    recordStatus.textContent = UI_TEXT[settings.lang].statusReady;
});

function normalizeWord(word) {
    return word
        .toLowerCase()
        .replace(/[.,!?;:"'’“”()\-]/g, "")
        .trim();
}

function wordsMatch(targetClean, spokenClean) {
    if (!targetClean || !spokenClean) return false;
    if (targetClean === spokenClean) return true;
    if (settings.tolerance === "strict") return false;
    const minLen = Math.min(targetClean.length, spokenClean.length);
    if (minLen >= 4) {
        const prefixLen = Math.max(4, Math.floor(minLen * 0.72));
        if (targetClean.slice(0, prefixLen) === spokenClean.slice(0, prefixLen)) {
            return true;
        }
    }
    return false;
}

function compareReading(targetText, spokenText) {
    const t = UI_TEXT[settings.lang];
    const targetWords = targetText.trim().split(/\s+/).filter(Boolean);
    const spokenWords = spokenText.trim().split(/\s+/).map(normalizeWord).filter(Boolean);

    const usedSpokenIndexes = new Set();
    let correctCount = 0;

    wordResultsEl.innerHTML = "";

    targetWords.forEach((rawWord, idx) => {
        const clean = normalizeWord(rawWord);
        const span = document.createElement("span");
        span.textContent = rawWord + " ";

        let matchedIndex = -1;
        const winStart = Math.max(0, idx - 5);
        const winEnd = Math.min(spokenWords.length - 1, idx + 5);

        for (let i = winStart; i <= winEnd; i++) {
            if (!usedSpokenIndexes.has(i) && wordsMatch(clean, spokenWords[i])) {
                matchedIndex = i;
                break;
            }
        }
        if (matchedIndex === -1) {
            for (let i = 0; i < spokenWords.length; i++) {
                if (!usedSpokenIndexes.has(i) && wordsMatch(clean, spokenWords[i])) {
                    matchedIndex = i;
                    break;
                }
            }
        }

        if (matchedIndex !== -1) {
            usedSpokenIndexes.add(matchedIndex);
            span.className = "word-ok";
            correctCount++;
        } else {
            span.className = "word-bad";
        }

        wordResultsEl.appendChild(span);
    });

    const percent = targetWords.length
        ? Math.round((correctCount / targetWords.length) * 100)
        : 0;
    const minutes = Math.max(elapsedSeconds / 60, 1 / 60);
    const wpm = Math.round(spokenWords.length / minutes);

    starsBoxEl.textContent = percent >= 85 ? "★★★" : percent >= 60 ? "★★☆" : "★☆☆";
    scoreTextEl.textContent = `${correctCount} / ${targetWords.length} (%${percent})`;
    metaStatsEl.textContent = `${formatTime(elapsedSeconds)} · ~${wpm} ${t.wordsSuffix}/dk`;

    const heardText = spokenText.trim() || "-";
    const heardInfo = document.createElement("p");
    heardInfo.style.marginTop = "16px";
    heardInfo.style.fontSize = "14px";
    heardInfo.style.color = "#52525b";
    heardInfo.textContent = `${t.heardPrefix}: ${heardText}`;
    wordResultsEl.appendChild(heardInfo);

    saveStats(percent);

    reading.classList.add("hidden");
    resultSection.classList.remove("hidden");
}

// --- Mikrofon ve konuşma tanıma ---
const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;
let finalTranscript = "";
let isRecording = false;
let mediaRecorder = null;
let audioChunks = [];
let activeStream = null;
let recognitionEnded = false;
let stopRequested = false;

function releaseMicrophone() {
    if (activeStream) {
        activeStream.getTracks().forEach(track => track.stop());
        activeStream = null;
    }
}

function resetRecordButton() {
    isRecording = false;
    recordButton.textContent = UI_TEXT[settings.lang].recordStart;
    recordButton.classList.remove("recording");
}

function stopRecordingIfActive() {
    // Ekrandan çıkarken kaydı iptal et; sonuç ekranına geçme.
    stopRequested = false;
    if (recognition && isRecording) {
        try { recognition.stop(); } catch (_) {}
    }
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
        try { mediaRecorder.stop(); } catch (_) {}
    } else {
        releaseMicrophone();
    }
    resetRecordButton();
    stopTimer();
}

function finishAnalysis() {
    if (!stopRequested) return;
    stopRequested = false;
    resetRecordButton();
    stopTimer();
    progressBarEl.style.width = "100%";
    // onend olayı, son konuşma sonucunun gelmesi için beklenir.
    compareReading(readingTextEl.textContent, finalTranscript);
}

recordButton.addEventListener("click", async () => {
    const t = UI_TEXT[settings.lang];

    if (!SpeechRecognitionAPI) {
        recordStatus.textContent = "Bu tarayıcı konuşma tanımayı desteklemiyor. Güncel Google Chrome veya Microsoft Edge kullan. Android uygulamasında WebView desteği ayrıca gerekir.";
        return;
    }

    if (!isRecording) {
        if (!window.isSecureContext) {
            recordStatus.textContent = "Mikrofon için güvenli bağlantı gerekli. HTTPS veya localhost üzerinden aç.";
            return;
        }
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            recordStatus.textContent = "Bu ortam mikrofon erişimini desteklemiyor. HTTPS ve güncel Chrome/Edge kullan.";
            return;
        }

        finalTranscript = "";
        audioChunks = [];
        stopRequested = false;
        recognitionEnded = false;
        audioBox.innerHTML = "";
        progressBarEl.style.width = "0%";
        recordStatus.textContent = "Mikrofon izni bekleniyor...";

        try {
            // Mikrofon iznini doğrudan kullanıcı tıklaması sırasında al.
            activeStream = await navigator.mediaDevices.getUserMedia({
                audio: { echoCancellation: true, noiseSuppression: true }
            });

            if (settings.saveAudio && window.MediaRecorder) {
                const mimeType = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
                    ? "audio/webm;codecs=opus"
                    : "";
                mediaRecorder = new MediaRecorder(activeStream, mimeType ? { mimeType } : undefined);
                mediaRecorder.ondataavailable = event => {
                    if (event.data && event.data.size > 0) audioChunks.push(event.data);
                };
                mediaRecorder.onstop = () => {
                    if (audioChunks.length) {
                        const blob = new Blob(audioChunks, { type: mediaRecorder.mimeType || "audio/webm" });
                        const url = URL.createObjectURL(blob);
                        const link = document.createElement("a");
                        link.href = url;
                        link.download = "okupuan-okuma-kaydi.webm";
                        link.textContent = "Ses kaydını dinle / indir";
                        link.style.color = "#1d4ed8";
                        link.style.fontWeight = "700";
                        audioBox.replaceChildren(link);
                    }
                    releaseMicrophone();
                };
                mediaRecorder.start();
            }

            recognition = new SpeechRecognitionAPI();
            recognition.lang = settings.lang === "en" ? "en-US" : "tr-TR";
            recognition.continuous = true;
            recognition.interimResults = true;
            recognition.maxAlternatives = 1;

            recognition.onresult = event => {
                let interim = "";
                for (let i = event.resultIndex; i < event.results.length; i++) {
                    const result = event.results[i];
                    const transcript = result[0] ? result[0].transcript : "";
                    if (result.isFinal) finalTranscript += transcript + " ";
                    else interim += transcript;
                }
                const combined = (finalTranscript + interim).trim();
                recordStatus.textContent = t.statusListening + (combined || "...");
                const targetWordCount = Math.max(1, countWords(readingTextEl.textContent));
                const spokenCount = combined ? countWords(combined) : 0;
                const pct = Math.min(100, Math.round((spokenCount / targetWordCount) * 100));
                progressBarEl.style.width = `${pct}%`;
            };

            recognition.onerror = event => {
                const messages = {
                    "not-allowed": "Mikrofon izni engellendi. Tarayıcı/site izinlerinden mikrofonu etkinleştir.",
                    "service-not-allowed": "Tarayıcının konuşma tanıma servisine izin verilmiyor.",
                    "audio-capture": "Mikrofon bulunamadı veya başka bir uygulama kullanıyor.",
                    "network": "Konuşma tanıma için internet bağlantısını kontrol et.",
                    "no-speech": "Ses algılanmadı. Mikrofonu kontrol edip yeniden dene.",
                    "aborted": "Ses tanıma durduruldu."
                };
                recordStatus.textContent = messages[event.error] || `Ses tanıma hatası: ${event.error}`;
                if (!stopRequested) {
                    stopRequested = false;
                    resetRecordButton();
                    stopTimer();
                    if (mediaRecorder && mediaRecorder.state !== "inactive") mediaRecorder.stop();
                    else releaseMicrophone();
                }
            };

            recognition.onend = () => {
                recognitionEnded = true;
                if (stopRequested) {
                    if (mediaRecorder && mediaRecorder.state !== "inactive") mediaRecorder.stop();
                    finishAnalysis();
                } else if (isRecording) {
                    // Bazı tarayıcılar sessizlikte tanımayı kendiliğinden bitirir.
                    resetRecordButton();
                    stopTimer();
                    if (mediaRecorder && mediaRecorder.state !== "inactive") mediaRecorder.stop();
                    recordStatus.textContent = finalTranscript.trim()
                        ? "Ses tanıma tamamlandı. Analiz için Kaydı Bitir'e bas."
                        : "Ses tanıma sona erdi. Tekrar deneyebilirsin.";
                }
            };

            recognition.start();
            isRecording = true;
            startTimer();
            recordButton.textContent = t.recordStop;
            recordButton.classList.add("recording");
            recordStatus.textContent = t.statusRead;
        } catch (error) {
            console.error("Mikrofon / ses tanıma başlatma hatası:", error);
            recordStatus.textContent = error.name === "NotAllowedError"
                ? "Mikrofon izni verilmedi. Site ayarlarından mikrofon iznini aç."
                : error.name === "NotFoundError"
                    ? "Mikrofon bulunamadı."
                    : `Başlatılamadı: ${error.message || error.name}`;
            resetRecordButton();
            stopTimer();
            if (mediaRecorder && mediaRecorder.state !== "inactive") {
                try { mediaRecorder.stop(); } catch (_) { releaseMicrophone(); }
            } else releaseMicrophone();
        }
    } else {
        stopRequested = true;
        recordStatus.textContent = "Kayıt tamamlanıyor, analiz hazırlanıyor...";
        try { if (recognition) recognition.stop(); } catch (_) {}
        if (mediaRecorder && mediaRecorder.state !== "inactive") {
            try { mediaRecorder.stop(); } catch (_) { releaseMicrophone(); }
        }
        // onend normalde analizi başlatır; destekleyen bazı tarayıcılarda emniyet zaman aşımı.
        setTimeout(() => {
            if (stopRequested && recognitionEnded) finishAnalysis();
        }, 1200);
    }
});

// Ayarlar ve ilk ekran
loadSettings();
applyUILanguage();
renderTextCards();

// Service worker: yalnızca güvenli bağlamlarda etkinleştir.
if ("serviceWorker" in navigator && window.isSecureContext) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(error => {
            console.warn("Service worker kaydedilemedi:", error);
        });
    });
}
