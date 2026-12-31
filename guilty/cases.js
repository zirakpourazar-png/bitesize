/* Everything the court talks about: English|Turkish, one a line. */
const lines_=t=>t.split('\n').map(l=>l.split('|'));
const CRIMES=lines_(`Making a secret deal with the seagulls|Martılarla gizli anlaşma yapmak
Eating the last slice and blaming the dog|Son dilimi yiyip suçu köpeğe atmak
Pretending to be a doctor at a wedding|Düğünde kendini doktor diye tanıtmak
Stealing the neighbour’s Wi-Fi for nine years|Komşunun Wi-Fi’ını dokuz yıl çalmak
Leaving the group chat without saying goodbye|Gruptan vedalaşmadan çıkmak
Teaching a parrot to swear|Papağana küfür öğretmek
Selling the same bicycle four times|Aynı bisikleti dört kişiye satmak
Wearing a fake moustache at an exam|Sınava takma bıyıkla girmek
Kidnapping a garden gnome|Bahçe cücesi kaçırmak
Putting ketchup on baklava|Baklavaya ketçap sıkmak
Crying at a car advert and denying it|Araba reklamında ağlayıp inkâr etmek
Making the whole minibus wait for a selfie|Selfie için bütün dolmuşu bekletmek
Snoring in the cinema on purpose|Sinemada bilerek horlamak
Hiding the remote control since 2019|Kumandayı 2019’dan beri saklamak
Replacing the sugar with salt at a funeral|Cenazede şekerle tuzu değiştirmek
Running a black market for tea glasses|Kaçak çay bardağı ticareti yapmak
Dancing on the table and breaking it|Masada oynayıp masayı kırmak
Pretending not to see a friend in the street|Sokakta arkadaşını görmezden gelmek
Eating kebab at a vegetarian’s birthday|Vejetaryenin doğum gününde kebap yemek
Training pigeons to steal bread|Güvercinlere ekmek çalmayı öğretmek
Faking an injury to skip dishes|Bulaşık yıkamamak için sakatlık numarası yapmak
Reading everybody’s coffee cup and lying|Herkesin falına bakıp yalan söylemek
Sending “on my way” from the shower|Duştan “yoldayım” diye mesaj atmak
Spoiling the ending of a series|Dizinin sonunu herkese söylemek
Taking a goat into the metro|Metroya keçiyle binmek
Winning at okey with a tile from another set|Başka takımdan taşla okey kazanmak
Selling a haunted flat without a warning|Perili daireyi söylemeden satmak
Being too good-looking in an ID photo|Vesikalıkta fazla güzel çıkmak
Entering the sea right after lunch|Yemekten hemen sonra denize girmek
Opening somebody else’s birthday present|Başkasının doğum günü hediyesini açmak
Putting the empty milk back in the fridge|Boş süt kutusunu dolaba geri koymak
Starting a rumour about the moon|Ay hakkında dedikodu çıkarmak
Wearing slippers to a wedding|Düğüne terlikle gitmek
Impersonating a traffic light|Trafik lambası taklidi yapmak
Stealing the bride’s shoes and selling them|Gelinin ayakkabısını çalıp satmak
Drinking the soup straight from the pot|Çorbayı tencereden içmek
Taking twelve sauces from the kebab shop|Dönerciden on iki sos aşırmak
Naming a cat after an ex|Kediye eskisinin adını vermek
Winning a race in a taxi|Koşu yarışını taksiyle kazanmak
Fooling a bank with a blonde wig|Sarı perukla bankayı kandırmak
Whistling at a chess tournament|Satranç turnuvasında ıslık çalmak
Building an illegal swimming pool on the balcony|Balkona kaçak havuz yapmak`);
const PROOF=lines_(`A wet slipper|Islak bir terlik
A receipt from 03:14 at night|Gece 03.14 tarihli bir fiş
Half a sandwich with a bite mark|Isırılmış yarım sandviç
A photo of a very nervous cat|Çok gergin bir kedinin fotoğrafı
A one-way ticket to Bursa|Bursa’ya tek yön bilet
Eleven identical wigs|Birbirinin aynısı on bir peruk
A voice note that is only breathing|Sadece nefes sesi olan ses kaydı
A love letter to a fridge|Buzdolabına yazılmış aşk mektubu
A shovel with glitter on it|Üstü simli bir kürek
The diary of a goldfish|Bir balığın günlüğü
A search history full of “how to hide a goat”|“Keçi nasıl saklanır” dolu arama geçmişi
A lipstick mark on a watermelon|Karpuzun üstünde ruj izi
A broken umbrella on a sunny day|Güneşli günde kırılmış şemsiye
A mysterious puddle|Gizemli bir su birikintisi
A trumpet case with no trumpet|İçi boş trompet çantası
A bus card used 47 times in one day|Bir günde 47 kere basılmış otobüs kartı
A map drawn with mustard|Hardalla çizilmiş bir harita
A left sock with a phone number on it|Üstünde telefon numarası olan sol çorap
A video of someone running backwards|Geri geri koşan birinin videosu
A very small ladder|Çok küçük bir merdiven
A tattoo that says “it wasn’t me”|“Ben yapmadım” yazan dövme
Footprints on the ceiling|Tavandaki ayak izleri
A signed confession by a pigeon|Bir güvercinin imzalı itirafı
An alarm set for 04:04|04.04’e kurulmuş bir alarm
Twelve missed calls from mum|Anneden on iki cevapsız arama
A half-melted snowman|Yarı erimiş bir kardan adam
A disguise made of parsley|Maydanozdan yapılmış kılık
A mirror that was covered with a towel|Üstü havluyla örtülmüş ayna
A shopping list: rope, honey, balloons|Alışveriş listesi: ip, bal, balon
A strange smell of vanilla|Tuhaf bir vanilya kokusu
A key that fits every door in the building|Binadaki her kapıyı açan anahtar
A group photo with one face cut out|Bir yüzü kesilmiş grup fotoğrafı
A recording of evil laughter|Kötü adam kahkahası kaydı
A glove for a six-fingered hand|Altı parmaklı bir eldiven
A witness statement written in crayon|Pastel boyayla yazılmış ifade
A cake with a file inside|İçinden eğe çıkan pasta
A doctor’s note from a vet|Veterinerden alınmış rapor
A helmet full of rice|İçi pilav dolu kask
A chess board with only queens|Sadece vezirlerden oluşan satranç takımı
Three passports, all with moustaches|Üçü de bıyıklı üç pasaport
A singing birthday card|Şarkı söyleyen doğum günü kartı
A suitcase that is warm to the touch|Dokununca sıcak olan bavul
The smell of fried onions on a suit|Takım elbisede soğan kokusu
A toy crocodile with a real tooth|Gerçek dişli oyuncak timsah
A calendar with today circled in red|Bugünün kırmızıyla çevrildiği takvim
A teaspoon hidden in a shoe|Ayakkabının içine saklanmış çay kaşığı
A drawing of the crime, dated last week|Suçun geçen haftadan çizilmiş resmi
An empty jar labelled “patience”|Üstünde “sabır” yazan boş kavanoz
A parrot that keeps saying “run”|Sürekli “kaç” diyen papağan
A wedding invitation for nobody|Kimsenin adı yazmayan davetiye
A lottery ticket with one wrong number|Tek rakamla kaçan piyango bileti
A bath towel from a hotel that doesn’t exist|Var olmayan bir otelin havlusu
A pair of binoculars, still wet|Hâlâ ıslak bir dürbün
A text: “the eagle has eaten the börek”|“Kartal böreği yedi” yazan mesaj`);
const LINES=lines_(`I was on my balcony with my binoculars when I saw|Balkonda dürbünle bakıyordum, bir de ne göreyim
I didn’t want to say this, but that night|Söylemek istemezdim ama o gece
I know the accused very well, because we once|Sanığı çok iyi tanırım çünkü biz bir keresinde
I’m not saying it was love, but|Aşk mıydı bilemem ama
The dog told me everything. It said|Köpek bana her şeyi anlattı. Dedi ki
I was hiding in the wardrobe, for a good reason, when|Haklı bir sebeple dolapta saklanıyordum, o sırada
Everybody in the neighbourhood knows that|Mahallede herkes bilir ki
I sold them the shovel myself. They told me|Küreği ona ben sattım. Bana dedi ki
It was dark, but I would know that walk anywhere, because|Karanlıktı ama o yürüyüşü nerede görsem tanırım çünkü
I have a video, but my phone fell into|Videosu var ama telefonum düştü, hem de
They paid me to be quiet, but I can’t any more. The truth is|Susmam için para verdi ama artık dayanamıyorum. Gerçek şu ki
I followed the smell of onions and found|Soğan kokusunu takip ettim ve buldum
My grandmother saw it in the coffee cup:|Babaannem kahve falında gördü
I was only there to return a slipper, and suddenly|Ben sadece terliği geri vermeye gitmiştim, birden
Look at that face! The last time I saw it,|Şu yüze bakın! Onu en son gördüğümde
I heard a scream, then laughter, then|Önce bir çığlık duydum, sonra kahkaha, sonra da
There is a second person nobody has mentioned:|Kimsenin söylemediği ikinci bir kişi var
We were both in the same minibus when|İkimiz aynı dolmuştaydık, tam o anda`);
const PUNISH=lines_(`Whisper everything until the next case|Sonraki davaya kadar her şeyi fısıldayarak söyle
Bring everybody a drink|Herkese içecek getir
Speak like a pirate until the next case|Sonraki davaya kadar korsan gibi konuş
Give everybody here one honest compliment|Buradaki herkese birer samimi iltifat et
Sing one line of a song to the prosecutor|Savcıya bir şarkıdan tek satır söyle
Do your best chicken impression|En iyi tavuk taklidini yap
Say sorry to a pillow, like you mean it|Bir yastıktan içten bir özür dile
Laugh like a villain for ten seconds|On saniye kötü adam gibi gül
End every sentence with “your honour” until the next case|Sonraki davaya kadar her cümleni “sayın hâkim” diye bitir
Tell your most embarrassing story in 20 seconds|En utanç verici hikâyeni 20 saniyede anlat
Dance for fifteen seconds without music|Müziksiz on beş saniye dans et
Call yourself “the accused” until the next case|Sonraki davaya kadar kendinden “sanık” diye bahset
Stand up every time somebody says your name|Adın her söylendiğinde ayağa kalk
Present the weather like a TV host|Hava durumunu spiker gibi sun
Pose like a statue until everyone laughs|Herkes gülene kadar heykel gibi dur
Do the prosecutor’s voice for one minute|Bir dakika savcının sesiyle konuş
Praise the jury for twenty seconds|Yirmi saniye jüriyi öv
Say the alphabet backwards, as far as you can|Alfabeyi gidebildiğin yere kadar tersten say
Tell a joke. If nobody laughs, tell another|Bir fıkra anlat. Kimse gülmezse bir tane daha
Moonwalk, or at least try|Geri geri ay yürüyüşü yap, en azından dene`);
