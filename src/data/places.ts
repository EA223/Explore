import { Place, CategoryInfo } from '../types';

export const categories: CategoryInfo[] = [
  { id: 'mountains', label: { en: 'Mountains', ru: 'Горы', ky: 'Тоолор' }, icon: 'Mountain' },
  { id: 'lakes', label: { en: 'Lakes', ru: 'Озера', ky: 'Көлдөр' }, icon: 'Waves' },
  { id: 'parks', label: { en: 'National Parks', ru: 'Нацпарки', ky: 'Улуттук парктар' }, icon: 'Trees' },
  { id: 'restaurants', label: { en: 'Eat', ru: 'Еда', ky: 'Тамак-аш' }, icon: 'Utensils' },
  { id: 'hotels', label: { en: 'Stay', ru: 'Жилье', ky: 'Мейманканалар' }, icon: 'Hotel' },
];

export const places: Place[] = [
  {
    id: 'ala-archa',
    name: { en: 'Ala-Archa National Park', ru: 'Природный парк Ала-Арча', ky: 'Ала-Арча улуттук паркы' },
    category: 'parks',
    description: { 
      en: 'A stunning alpine national park in the Tian Shan mountains of Kyrgyzstan, located just 40km south of Bishkek.',
      ru: 'Потрясающий альпийский национальный парк в горах Тянь-Шаня, расположенный всего в 40 км к югу от Бишкека.',
      ky: 'Тянь-Шань тоолорундагы кереметтүү альпинисттик улуттук парк, Бишкектен 40 чакырым түштүктө жайгашкан.'
    },
    history: {
      en: 'Established in 1976, it encompasses over 20 glaciers and 50 peaks.',
      ru: 'Основан в 1976 году, включает более 20 ледников и 50 пиков.',
      ky: '1976-жылы негизделген, анын аймагында 20дан ашык мөңгү жана 50 чоку бар.'
    },
    images: ['https://eltr.kg/wp-content/uploads/2024/12/whatsapp_image_2024-12-12_at_16_28_42.730x0.jpeg', 'https://images.unsplash.com/photo-1544258908-725350901e9d?q=80&w=1000&auto=format&fit=crop'],
    rating: 4.8,
    reviewsCount: 1240,
    coordinates: { lat: 42.551, lng: 74.484 },
    twoGisId: '70000001019343750',
    price: { en: '80 KGS per car', ru: '80 сом за машину', ky: '80 сом автоунаага' },
    hours: { en: '24/7', ru: 'Круглосуточно', ky: 'Күнү-түнү' },
    bestTime: { en: 'June - September', ru: 'Июнь - Сентябрь', ky: 'Июнь - Сентябрь' },
  },
  {
    id: 'issyk-kul',
    name: { en: 'Issyk-Kul Lake', ru: 'Озеро Иссык-Куль', ky: 'Ысык-Көл' },
    category: 'lakes',
    description: { 
      en: 'The "Pearl of Central Asia", the second largest alpine lake in the world.',
      ru: '«Жемчужина Центральной Азии», второе по величине высокогорное озеро в мире.',
      ky: '«Орто Азиянын бермети», дүйнөдөгү экинчи чоң тоо көлү.'
    },
    history: {
      en: 'Known since ancient times, the Silk Road passed through its shores.',
      ru: 'Известно с древности, через его берега проходил Великий Шелковый путь.',
      ky: 'Байыртадан бери белгилүү, анын жээктери аркылуу Жибек жолу өткөн.'
    },
    images: ['https://aquarida-tour.kz/userfiles/upload/ozero/kapriz-na-ozere-issyk-kul.jpg', 'https://picsum.photos/seed/issykkul2/800/600'],
    rating: 4.9,
    reviewsCount: 5600,
    coordinates: { lat: 42.44, lng: 77.21 },
    twoGisId: '70000001019343751',
  },
  {
    id: 'burana',
    name: { en: 'Burana Tower', ru: 'Башня Бурана', ky: 'Бурана мунарасы' },
    category: 'history',
    description: { 
      en: 'A large minaret from the 11th century, part of the ancient city of Balasagun.',
      ru: 'Крупный минарет XI века, часть древнего города Баласагун.',
      ky: 'Баласагун байыркы шаарынын бир бөлүгү болгон XI кылымдагы чоң мунара.'
    },
    history: {
      en: 'Built by the Karakhanids, it originally stood 45 meters tall.',
      ru: 'Построена Караханидами, изначально высота составляла 45 метров.',
      ky: 'Караханиддер тарабынан курулган, башында бийиктиги 45 метр болгон.'
    },
    images: ['https://concept.kg/media/redactor/10_Iqw2Ngt.jpg', 'https://picsum.photos/seed/burana2/800/600'],
    rating: 4.7,
    reviewsCount: 850,
    coordinates: { lat: 42.74, lng: 75.25 },
    twoGisId: '70000001019343752',
  },
  {
    id: 'peak-pobedy',
    name: { en: 'Peak Victory', ru: 'Пик Победы', ky: 'Жеңиш чокусу' },
    category: 'mountains',
    description: {
      en: 'The highest mountain in the Tian Shan mountain system, located on the border with China.',
      ru: 'Самая высокая вершина в горной системе Тянь-Шань, расположенная на границе с Китаем.',
      ky: 'Кытай менен чектешкен жерде жайгашкан Тянь-Шань тоо системасындагы эң бийик чоку.'
    },
    history: {
      en: 'First climbed in 1938, it is considered one of the most challenging 7000m peaks to climb.',
      ru: 'Впервые покорен в 1938 году, считается одним из самых сложных для восхождения семитысячников.',
      ky: 'Алгач ирет 1938-жылы багындырылган, ал эң татаал жети миңдик чокулардын бири деп эсептелет.'
    },
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_lhm3tltuFCp0hYNJXjlwhegSufKb_gzR_g&s'],
    rating: 5.0,
    reviewsCount: 450,
    coordinates: { lat: 42.036, lng: 80.128 },
    price: { en: 'From 50,000 KGS (Expedition)', ru: 'От 50 000 сом (Экспедиция)', ky: '50 000 сомдон баштап (Экспедиция)' },
    hours: { en: 'Seasonal (July-August)', ru: 'Сезонно (Июль-Август)', ky: 'Сезондук (Июль-Август)' },
    bestTime: { en: 'July - August', ru: 'Июль - Август', ky: 'Июль - Август' },
  },
  {
    id: 'peak-uchitel',
    name: { en: 'Teacher Peak', ru: 'Пик Учитель', ky: 'Учитель чокусу' },
    category: 'mountains',
    description: {
      en: 'A popular peak for climbers, offering a relatively accessible ascent to over 4,500 meters.',
      ru: 'Популярная вершина для альпинистов, предлагающая относительно доступный подъем на высоту более 4500 метров.',
      ky: 'Алпинисттер үчүн популярдуу чоку, 4500 метрден ашык бийиктикке жетүү салыштырмалуу оңой.'
    },
    history: {
      en: 'Located in the Ala-Archa gorge, it is one of the most visited peaks in the region.',
      ru: 'Находится в ущелье Ала-Арча, является одной из самых посещаемых вершин в регионе.',
      ky: 'Ала-Арча капчыгайында жайгашкан, аймактагы эң көп барылган чокулардын бири.'
    },
    images: ['https://dwc.kg/wp-content/uploads/2023/10/image017-748x953.jpg'],
    rating: 4.9,
    reviewsCount: 320,
    coordinates: { lat: 42.53, lng: 74.53 },
    price: { en: 'From 5,000 KGS (Guided tour)', ru: 'От 5 000 сом (Тур с гидом)', ky: '5 000 сомдон баштап (Гид менен тур)' },
    hours: { en: 'Seasonal', ru: 'Сезонно', ky: 'Сезондук' },
    bestTime: { en: 'All year round', ru: 'Круглый год', ky: 'Жыл бою' },
  },
  {
    id: 'alamedin-gorge',
    name: { en: 'Alamedin Gorge', ru: 'Ущелье Аламедин', ky: 'Аламүдүн капчыгайы' },
    category: 'mountains',
    description: {
      en: 'A beautiful gorge near Bishkek, known for its hot springs, waterfalls, and scenic hiking trails.',
      ru: 'Красивое ущелье недалеко от Бишкека, известное своими горячими источниками, водопадами и живописными пешеходными тропами.',
      ky: 'Бишкектин жанындагы кооз капчыгай, өзүнүн ысык булактары, шаркыратмалары жана кооз сейилдөө жолдору менен белгилүү.'
    },
    history: {
      en: 'Historically a popular destination for health retreats due to the presence of mineral springs.',
      ru: 'Исторически популярное место для оздоровительного отдыха благодаря наличию минеральных источников.',
      ky: 'Минералдык булактардын болушуна байланыштуу тарыхый жактан ден соолукту чыңдоочу жай катары белгилүү.'
    },
    images: ['https://kyrgyzland.com/sites/default/files/1p6280153.jpg'],
    rating: 4.7,
    reviewsCount: 850,
    coordinates: { lat: 42.633, lng: 74.667 },
    price: { en: 'Free entry (Parking/Resort fees may apply)', ru: 'Вход свободный (возможна плата за парковку)', ky: 'Кирүү акысыз (парковка үчүн акы алынышы мүмкүн)' },
    hours: { en: '24/7', ru: 'Круглосуточно', ky: 'Күнү-түнү' },
    bestTime: { en: 'May - October', ru: 'Май - Октябрь', ky: 'Май - Октябрь' },
  },
  {
    id: 'boom-gorge',
    name: { en: 'Boom Gorge', ru: 'Боомское ущелье', ky: 'Боом капчыгайы' },
    category: 'mountains',
    description: {
      en: 'A dramatic mountain pass connecting the Chuy Valley to the Issyk-Kul region, famous for its red rock formations and white-water rafting opportunities.',
      ru: 'Захватывающий горный перевал, соединяющий Чуйскую долину с Иссык-Кульской областью, знаменитый своими красными скалами и возможностями для рафтинга.',
      ky: 'Чүй өрөөнүн Ысык-Көл облусу менен байланыштырган укмуштуудай тоо ашуусу. Ал өзүнүн кызыл аскалары жана рафтинг үчүн шарттары менен белгилүү.'
    },
    history: {
      en: 'A key transit point since ancient times, part of the Great Silk Road routes in the region.',
      ru: 'Важнейший транзитный пункт с древних времен, часть маршрутов Великого шелкового пути в регионе.',
      ky: 'Байыркы замандан бери маанилүү транзиттик пункт, аймактагы Улуу Жибек жолунун маршруттарынын бир бөлүгү.'
    },
    images: ['https://www.advantour.com/img/kyrgyzstan/nature/kyrgyzstan-nature-gorges-canyons-valleys.jpg'],
    rating: 4.6,
    reviewsCount: 1200,
    coordinates: { lat: 42.6, lng: 75.8 },
    price: { en: 'Free entry (Rafting tours from 3,000 KGS)', ru: 'Вход свободный (туры на рафтинг от 3 000 сом)', ky: 'Кирүү акысыз (рафтинг турлары 3 000 сомдон баштап)' },
    hours: { en: '24/7', ru: 'Круглосуточно', ky: 'Күнү-түнү' },
    bestTime: { en: 'June - September', ru: 'Июнь - Сентябрь', ky: 'Июнь - Сентябрь' },
  },
  {
    id: 'lenin-peak',
    name: { en: 'Lenin Peak', ru: 'Пик Ленина', ky: 'Ленин чокусу' },
    category: 'mountains',
    description: {
      en: 'One of the highest peaks in Central Asia and one of the most popular 7000m peaks in the world for mountaineers.',
      ru: 'Один из самых высоких пиков Центральной Азии и один из самых популярных семитысячников в мире для альпинистов.',
      ky: 'Борбордук Азиядагы эң бийик чокулардын бири жана дүйнөдөгү алпинисттер үчүн эң популярдуу жети миңдик чоку.'
    },
    history: {
      en: 'Discovered in 1871, it was originally named Mount Kaufman and renamed after Vladimir Lenin in 1928.',
      ru: 'Открыт в 1871 году, первоначально назывался пиком Кауфмана, а в 1928 году был переименован в честь Владимира Ленина.',
      ky: '1871-жылы ачылган, башында Кауфман чокусу деп аталган, ал эми 1928-жылы Владимир Лениндин урматына аталган.'
    },
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZxkqosM6viQTvr6UGmUVAdDFKoqU4pF327A&s'],
    rating: 5.0,
    reviewsCount: 2100,
    coordinates: { lat: 39.344, lng: 72.881 },
    price: { en: 'From 40,000 KGS (Expedition)', ru: 'От 40 000 сом (Экспедиция)', ky: '40 000 сомдон баштап (Экспедиция)' },
    hours: { en: 'Seasonal (July-August)', ru: 'Сезонно (Июль-Август)', ky: 'Сезондук (Июль-Август)' },
    bestTime: { en: 'July - August', ru: 'Июль - Август', ky: 'Июль - Август' },
  },
  {
    id: 'khan-tengri',
    name: { en: 'Khan-Tengri Peak', ru: 'Пик Хан-Тенгри', ky: 'Хан-Тенгри чокусу' },
    category: 'mountains',
    description: {
      en: 'Known as the "Lord of the Spirits", it is one of the most beautiful and legendary peaks in Central Asia, famous for its marble-like pink granite.',
      ru: 'Известный как «Властелин неба», это один из самых красивых и легендарных пиков Центральной Азии, знаменитый своим розовым гранитом, похожим на мрамор.',
      ky: '«Асман ээси» катары белгилүү болгон бул чоку Борбордук Азиядагы эң кооз жана легендарлуу чокулардын бири. Ал өзүнүн мраморго окшош кызгылт гранити менен белгилүү.'
    },
    history: {
      en: 'Mentioned in ancient myths as a sacred mountain, it was first officially reached in 1931 by Mikhail Pogrebetsky.',
      ru: 'Упоминаемый в древних мифах как священная гора, пик был впервые официально покорен в 1931 году Михаилом Погребецким.',
      ky: 'Байыркы мифтерде ыйык тоо катары айтылган бул чокуга биринчи жолу 1931-жылы Михаил Погребецкий расмий түрдө чыккан.'
    },
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGKEZoDezin7Dw2tvlqd3PcK7CJCX--SPmrQ&s'],
    rating: 5.0,
    reviewsCount: 1800,
    coordinates: { lat: 42.213, lng: 80.175 },
    price: { en: 'From 45,000 KGS (Expedition)', ru: 'От 45 000 сом (Экспедиция)', ky: '45 000 сомдон баштап (Экспедиция)' },
    hours: { en: 'Seasonal (July-August)', ru: 'Сезонно (Июль-Август)', ky: 'Сезондук (Июль-Август)' },
    bestTime: { en: 'July - August', ru: 'Июль - Август', ky: 'Июль - Август' },
  },
  {
    id: 'son-kul',
    name: { en: 'Son-Kul Lake', ru: 'Озеро Сон-Куль', ky: 'Соң-Көл көлү' },
    category: 'lakes',
    description: {
      en: 'A high-altitude alpine lake surrounded by lush pastures where nomadic shepherds graze their livestock during the summer.',
      ru: 'Высокогорное альпийское озеро, окруженное пышными пастбищами, где кочевые пастухи пасут свой скот в летний период.',
      ky: 'Жайкысын көчмөн малчылар малын жайлаган кооз жайлоолор менен курчалган бийик тоолуу альпинисттик көл.'
    },
    history: {
      en: 'A gathering place for nomadic tribes for centuries, known for its pristine beauty and traditional yurt camps.',
      ru: 'Место сбора кочевых племен на протяжении веков, известное своей первозданной красотой и традиционными юртовыми лагерями.',
      ky: 'Кылымдар бою көчмөн уруулардын чогулган жери, өзүнүн таза кооздугу жана салттуу боз үй лагерлери менен белгилүү.'
    },
    images: ['https://ru.kabar.kg/media/images/original_dstCJa7.width-800.jpg'],
    rating: 4.9,
    reviewsCount: 1500,
    coordinates: { lat: 41.833, lng: 75.117 },
    price: { en: 'From 4,500 KGS (Stay in Yurt)', ru: 'От 4 500 сом (Проживание в юрте)', ky: '4 500 сомдон баштап (Боз үйдө жашоо)' },
    hours: { en: 'Seasonal (June-Sept)', ru: 'Сезонно (Июнь-Сент)', ky: 'Сезондук (Июнь-Сент)' },
    bestTime: { en: 'June - September', ru: 'Июнь - Сентябрь', ky: 'Июнь - Сентябрь' },
  },
  {
    id: 'chatyr-kul',
    name: { en: 'Chatyr-Kul Lake', ru: 'Озеро Чатыр-Куль', ky: 'Чатыр-Көл көлү' },
    category: 'lakes',
    description: {
      en: 'One of the highest and most secluded lakes in Kyrgyzstan, located in the Tien-Shan mountains at over 3,500 meters.',
      ru: 'Одно из самых высокогорных и уединенных озер Кыргызстана, расположенное в горах Тянь-Шаня на высоте более 3500 метров.',
      ky: 'Кыргызстандагы эң бийик жана обочолонгон көлдөрдүн бири, Тянь-Шань тоолорунда 3500 метрден ашык бийиктикте жайгашкан.'
    },
    history: {
      en: 'A protected RAMSAR site, this lake is famous for its crystal clear water and as a stopping point for thousands of migratory birds.',
      ru: 'Охраняемое водно-болотное угодье международного значения (РАМСАР), озеро славится своей кристально чистой водой и является местом отдыха для тысяч перелетных птиц.',
      ky: 'Эл аралык маанидеги корголуучу аймак, көл өзүнүн тунук суусу менен белгилүү жана миңдеген келгин куштардын токтоочу жайы болуп саналат.'
    },
    images: ['https://dwc.kg/wp-content/uploads/2023/05/1647363922_10-vsegda-pomnim-com-p-ozero-chatir-kul-foto-11.jpg'],
    rating: 4.8,
    reviewsCount: 420,
    coordinates: { lat: 40.617, lng: 75.283 },
    price: { en: 'From 6,000 KGS (Expedition with Permit)', ru: 'От 6 000 сом (Экспедиция с разрешением)', ky: '6 000 сомдон баштап (Уруксаты менен экспедиция)' },
    hours: { en: 'Seasonal (June-August)', ru: 'Сезонно (Июнь-Август)', ky: 'Сезондук (Июнь-Август)' },
    bestTime: { en: 'July - August', ru: 'Июль - Август', ky: 'Июль - Август' },
  },
  {
    id: 'sary-chelek',
    name: { en: 'Sary-Chelek Lake', ru: 'Озеро Сары-Челек', ky: 'Сары-Челек көлү' },
    category: 'lakes',
    description: {
      en: 'A jewel of the Western Tien-Shan, this biosphere reserve lake is surrounded by diverse flora and fauna, including rare walnut and fruit forests.',
      ru: 'Жемчужина Западного Тянь-Шаня, это озеро в биосферном заповеднике окружено разнообразной флорой и фауной, включая редкие ореховые и плодовые леса.',
      ky: 'Батыш Тянь-Шандын бермети, биосфералык коруктагы бул көл ар түрдүү флора жана фауна, анын ичинде сейрек кездешүүчү жаңгак жана мөмө-жемиш токойлору менен курчалган.'
    },
    history: {
      en: 'Formed about 10,000 years ago by a massive landslide, it became a UNESCO World Biosphere Reserve in 1979.',
      ru: 'Образовалось около 10 000 лет назад в результате массивного оползня; в 1979 году озеро и прилегающая территория стали Всемирным биосферным заповедником ЮНЕСКО.',
      ky: 'Болжол менен 10 000 жыл мурун ири жер көчкүдөн улам пайда болгон. 1979-жылы ЮНЕСКОнун Дүйнөлүк биосфералык коругуна кирген.'
    },
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCO4FEdRCFrXcTAOQEy_vAUVxwpQsSsd3orQ&s'],
    rating: 4.9,
    reviewsCount: 1100,
    coordinates: { lat: 41.867, lng: 71.967 },
    price: { en: 'From 5,500 KGS (Tour including eco-fee)', ru: 'От 5 500 сом (Тур включая эко-сбор)', ky: '5 500 сомдон баштап (Тур, эко-жыйымдарды кошкондо)' },
    hours: { en: '08:00 - 20:00 (Daily)', ru: '08:00 - 20:00 (Ежедневно)', ky: '08:00 - 20:00 (Күн сайын)' },
    bestTime: { en: 'June - September', ru: 'Июнь - Сентябрь', ky: 'Июнь - Сентябрь' },
  },
  {
    id: 'kel-suu',
    name: { en: 'Kel-Suu Lake', ru: 'Озеро Кель-Суу', ky: 'Көл-Суу көлү' },
    category: 'lakes',
    description: {
      en: 'A relative recent discovery, this breathtaking lake is surrounded by sheer cliffs and accessible only via a rugged 4x4 journey.',
      ru: 'Относительно недавно открытое, это захватывающее дух озеро окружено отвесными скалами и доступно только в ходе сложного путешествия на внедорожниках.',
      ky: 'Салыштырмалуу жакында эле ачылган бул таң калыштуу көл тик аскалар менен курчалган жана ага жол тандабас унаалар менен гана барууга болот.'
    },
    history: {
      en: 'Formed by a massive landslide in the 1980s, keep in mind that the lake can sometimes "disappear" through underground channels.',
      ru: 'Образовалось в результате массивного оползня в 1980-х годах; имейте в виду, что озеро иногда может «исчезать» через подземные каналы.',
      ky: '1980-жылдары ири жер көчкүдөн улам пайда болгон. Көл кээде жер алдындагы каналдар аркылуу "жоголуп" кетиши мүмкүн экенин унутпаңыз.'
    },
    images: ['https://www.advantour.com/img/kyrgyzstan/lakes/kel-suu-lake.jpg'],
    rating: 5.0,
    reviewsCount: 680,
    coordinates: { lat: 40.651, lng: 76.386 },
    price: { en: 'From 8,000 KGS (Private 4x4 Tour)', ru: 'От 8 000 сом (Тур на внедорожнике)', ky: '8 000 сомдон баштап (Жол тандабас менен тур)' },
    hours: { en: 'Seasonal (June-August)', ru: 'Сезонно (Июнь-Август)', ky: 'Сезондук (Июнь-Август)' },
    bestTime: { en: 'July - August', ru: 'Июль - Август', ky: 'Июль - Август' },
  },
  {
    id: 'ala-kul',
    name: { en: 'Ala-Kul Lake', ru: 'Озеро Ала-Куль', ky: 'Ала-Көл көлү' },
    category: 'lakes',
    description: {
      en: 'A stunning turquoise alpine lake situated at an altitude of 3500m, famous for its incredible color and the challenging trek to reach it.',
      ru: 'Потрясающее бирюзовое высокогорное озеро, расположенное на высоте 3500 метров, знаменитое своим невероятным цветом и сложным треком для его достижения.',
      ky: '3500 метр бийиктикте жайгашкан таң калыштуу бирюза түстүү тоо көлү. Ал өзүнүн укмуштуудай түсү жана ага жетүү үчүн татаал жолу менен белгилүү.'
    },
    history: {
      en: 'Ala-Kul, which means "Variegated Lake", is known for changing its colors depending on the light and time of day.',
      ru: 'Ала-Куль, что означает «Пестрое озеро», известно тем, что меняет свои цвета в зависимости от освещения и времени суток.',
      ky: 'Ала-Көл "артүркүн түстүү көл" дегенди билдирет. Ал жарыкка жана күндүн убактысына жараша түсүн өзгерткөнү менен белгилүү.'
    },
    images: ['https://triptokyrgyzstan.com/sites/default/files/media/image/c_daniil_korjonov_2.jpg'],
    rating: 4.9,
    reviewsCount: 950,
    coordinates: { lat: 42.318, lng: 78.532 },
    price: { en: 'From 7,500 KGS (Multiday Trek)', ru: 'От 7 500 сом (Многодневный трек)', ky: '7 500 сомдон баштап (Көп күндүк трек)' },
    hours: { en: 'Seasonal (June-Sept)', ru: 'Сезонно (Июнь-Сент)', ky: 'Сезондук (Июнь-Сент)' },
    bestTime: { en: 'July - August', ru: 'Июль - Август', ky: 'Июль - Август' },
  },
  {
    id: 'chon-kemin',
    name: { en: 'Chon-Kemin National Park', ru: 'Национальный парк Чон-Кемин', ky: 'Чоң-Кемин улуттук паркы' },
    category: 'parks',
    description: {
      en: 'A unique natural complex with diverse landscapes, from semi-deserts to glaciers, known for its rich flora and fauna.',
      ru: 'Уникальный природный комплекс с разнообразными ландшафтами, от полупустынь до ледников, известный своей богатой флорой и фауной.',
      ky: 'Жартылай чөлдөрдөн мөңгүлөргө чейинки ар түрдүү ландшафттары бар, флорасы жана фаунасы бай уникалдуу жаратылыш комплекси.'
    },
    history: {
      en: 'Established in 1997 to preserve the unique ecosystem of the Chon-Kemin river valley.',
      ru: 'Основан в 1997 году для сохранения уникальной экосистемы долины реки Чон-Кемин.',
      ky: '1997-жылы Чоң-Кемин дарыясынын өрөөнүнүн уникалдуу экосистемасын сактоо максатында негизделген.'
    },
    images: ['https://dwc.kg/wp-content/uploads/2023/05/f4aaagjcqea-1920.jpg'],
    rating: 4.7,
    reviewsCount: 540,
    coordinates: { lat: 42.69, lng: 75.68 },
    price: { en: 'From 2,500 KGS (Day Tour)', ru: 'От 2 500 сом (Дневной тур)', ky: '2 500 сомдон баштап (Күндүк тур)' },
    hours: { en: '08:00 - 18:00', ru: '08:00 - 18:00', ky: '08:00 - 18:00' },
    bestTime: { en: 'May - October', ru: 'Май - Октябрь', ky: 'Май - Октябрь' },
  },
  {
    id: 'karakol-park',
    name: { en: 'Karakol National Park', ru: 'Национальный парк Каракол', ky: 'Каракол улуттук паркы' },
    category: 'parks',
    description: {
      en: 'A scenic national park located near the city of Karakol, famous for its dense forests, mountain rivers, and diverse wildlife, including the rare snow leopard.',
      ru: 'Живописный национальный парк, расположенный недалеко от города Каракол, знаменитый своими густыми лесами, горными реками и разнообразной дикой природой, включая редкого снежного барса.',
      ky: 'Каракол шаарына жакын жайгашкан кооз улуттук парк. Ал өзүнүн калың токойлору, тоо дарыялары жана сейрек кездешүүчү илбирс баштаган ар түрдүү жапайы жаратылышы менен белгилүү.'
    },
    history: {
      en: 'Established in 1997 to protect the unique biodiversity of the Karakol river valley.',
      ru: 'Основан в 1997 году для защиты уникального биоразнообразия долины реки Каракол.',
      ky: '1997-жылы Каракол дарыясынын өрөөнүнүн уникалдуу биологиялык ар түрдүүлүгүн коргоо максатында түзүлгөн.'
    },
    images: ['https://open.kg/uploads/posts/2018-08/1534477160_screenshot_8.webp'],
    rating: 4.8,
    reviewsCount: 720,
    coordinates: { lat: 42.42, lng: 78.50 },
    price: { en: 'Entry fee: 250 KGS', ru: 'Вход: 250 сом', ky: 'Кирүү акысы: 250 сом' },
    hours: { en: '08:00 - 18:00', ru: '08:00 - 18:00', ky: '08:00 - 18:00' },
    bestTime: { en: 'June - September', ru: 'Июнь - Сентябрь', ky: 'Июнь - Сентябрь' },
  },
  {
    id: 'arslanbob',
    name: { en: 'Arslanbob', ru: 'Арсланбоб', ky: 'Арстанбап' },
    category: 'parks',
    description: {
      en: 'Famous for its ancient walnut forest, the largest in the world, Arslanbob is a picturesque village nestled in the Babash-Ata mountains.',
      ru: 'Знаменитый своим древним ореховым лесом, крупнейшим в мире, Арсланбоб — это живописная деревня, расположенная в горах Бабаш-Ата.',
      ky: 'Дүйнөдөгү эң чоң жаңгак токою менен белгилүү болгон Арстанбап — Бабаш-Ата тоолорунда жайгашкан кооз айыл.'
    },
    history: {
      en: 'According to legend, Alexander the Great once visited this area and brought walnuts back to Greece from here.',
      ru: 'Согласно легенде, Александр Македонский когда-то посетил эти края и именно отсюда привез грецкие орехи в Грецию.',
      ky: 'Уламыштарга караганда, Александр Македонский бул аймакка келип, жаңгактарды ушул жерден Грецияга алып кеткен.'
    },
    images: ['https://cdn-1.aki.kg/127/.storage/limon2/images/avgust2015/2e5508e3dcb13d1e5007d3482cf3b778.jpg'],
    rating: 4.9,
    reviewsCount: 1300,
    coordinates: { lat: 41.332, lng: 72.853 },
    price: { en: 'Free entry (Eco-fee for forest: 50 KGS)', ru: 'Вход свободный (эко-сбор за лес: 50 сом)', ky: 'Кирүү акысыз (токой үчүн эко-жыйым: 50 сом)' },
    hours: { en: '24/7', ru: 'Круглосуточно', ky: 'Күнү-түнү' },
    bestTime: { en: 'May - October', ru: 'Май - Октябрь', ky: 'Май - Октябрь' },
  },
  {
    id: 'besh-tash',
    name: { en: 'Besh-Tash National Park', ru: 'Национальный парк Беш-Таш', ky: 'Беш-Таш улуттук паркы' },
    category: 'parks',
    description: {
      en: 'A stunning national park in the Talas region, known for its pristine lake and unique biodiversity.',
      ru: 'Потрясающий национальный парк в Таласской области, известный своим первозданным озером и уникальным биоразнообразием.',
      ky: 'Талас облусундагы кооз улуттук парк, өзүнүн таза көлү жана уникалдуу биологиялык ар түрдүүлүгү менен белгилүү.'
    },
    history: {
      en: 'Established in 1996 for the preservation of rare plant and animal species in the Besh-Tash river valley.',
      ru: 'Основан в 1996 году для сохранения редких видов растений и животных в долине реки Беш-Таш.',
      ky: '1996-жылы Беш-Таш дарыясынын өрөөнүндөгү сейрек кездешүүчү өсүмдүктөрдүн жана жаныбарлардын түрлөрүн сактоо максатында түзүлгөн.'
    },
    images: ['https://www.nomadsland.travel/sites/default/files/2025-05/_mg_3083_2.jpg'],
    rating: 4.8,
    reviewsCount: 380,
    coordinates: { lat: 42.28, lng: 72.33 },
    price: { en: 'Entry fee: 150 KGS', ru: 'Вход: 150 сом', ky: 'Кирүү акысы: 150 сом' },
    hours: { en: '08:00 - 19:00', ru: '08:00 - 19:00', ky: '08:00 - 19:00' },
    bestTime: { en: 'May - September', ru: 'Май - Сентябрь', ky: 'Май - Сентябрь' },
  },
  {
    id: 'kyrgyz-ata',
    name: { en: 'Kyrgyz-Ata National Park', ru: 'Национальный парк Кыргыз-Ата', ky: 'Кыргыз-Ата улуттук паркы' },
    category: 'parks',
    description: {
      en: 'A picturesque park in the Alay range, known for its thick juniper forests and diverse flora.',
      ru: 'Живописный парк в Алайском хребте, известный своими густыми арчовыми лесами и разнообразной флорой.',
      ky: 'Алай кырка тоосундагы кооз парк, өзүнүн калың арча токойлору жана ар түрдүү флорасы менен белгилүү.'
    },
    history: {
      en: 'Established in 1992 to protect the unique mountain juniper ecosystem.',
      ru: 'Основан в 1992 году для охраны уникальной горной экосистемы арчовых лесов.',
      ky: '1992-жылы арча токойлорунун уникалдуу тоо экосистемасын коргоо максатында түзүлгөн.'
    },
    images: ['https://triptokyrgyzstan.com/sites/default/files/media/image/xaendi3.jpg'],
    rating: 4.8,
    reviewsCount: 420,
    coordinates: { lat: 40.16, lng: 72.83 },
    price: { en: 'Entry fee: 150 KGS', ru: 'Вход: 150 сом', ky: 'Кирүү акысы: 150 сом' },
    hours: { en: '08:00 - 18:00', ru: '08:00 - 18:00', ky: '08:00 - 18:00' },
    bestTime: { en: 'May - October', ru: 'Май - Октябрь', ky: 'Май - Октябрь' },
  },
  {
    id: 'supara',
    name: { en: 'Supara Ethnic Complex', ru: 'Этно-комплекс Супара', ky: 'Супара этно-комплекси' },
    category: 'restaurants',
    description: {
      en: 'A unique ethnographic complex offering a deep dive into Kyrgyz traditional culture, architecture, and authentic nomadic cuisine.',
      ru: 'Уникальный этнографический комплекс, предлагающий глубокое погружение в традиционную кыргызскую культуру, архитектуру и аутентичную кочевую кухню.',
      ky: 'Кыргыздын салттуу маданиятына, архитектурасына жана чыныгы көчмөн ашканасына терең сүңгүүгө мүмкүндүк берген уникалдуу этнографиялык комплекс.'
    },
    history: {
      en: 'Founded by Tabyldy Egemberdiev to preserve and promote Kyrgyz heritage, featuring traditional construction and nomadic aesthetics.',
      ru: 'Основан Табылды Эгембердиевым для сохранения и продвижения кыргызского наследия, сочетает в себе традиционное строительство и кочевую эстетику.',
      ky: 'Табылды Эгембердиев тарабынан кыргыз мурастарын сактоо жана жайылтуу максатында негизделген, салттуу курулушту жана көчмөн эстетикасын айкалыштырат.'
    },
    images: ['https://cf.bstatic.com/xdata/images/hotel/max500/605307540.jpg?k=2029a28553965867cea58d247b8587b70cec4c1bb391be625732f6f3d2e459a4&o=&hp=1'],
    rating: 4.9,
    reviewsCount: 1850,
    coordinates: { lat: 42.852, lng: 74.685 },
    price: { en: '~1,500 - 2,500 KGS per person', ru: '~1 500 - 2 500 сом на человека', ky: 'Бир адамга ~1 500 - 2 500 сом' },
    hours: { en: '11:00 - 23:00', ru: '11:00 - 23:00', ky: '11:00 - 23:00' },
    bestTime: { en: 'Evening for dinner', ru: 'Вечер для ужина', ky: 'Кечки тамакка' },
  },
  {
    id: 'baibol',
    name: { en: 'Bai Bol Restaurant', ru: 'Ресторан Бай Бол', ky: 'Бай Бол рестораны' },
    category: 'restaurants',
    description: {
      en: 'A high-end restaurant in Bishkek offering a sophisticated atmosphere and a wide variety of Kyrgyz and international dishes.',
      ru: 'Высококлассный ресторан в Бишкеке, предлагающий изысканную атмосферу и широкий выбор блюд кыргызской и международной кухни.',
      ky: 'Бишкектеги кыргыз жана эл аралык ашканалардын кеңири түрүн жана жагымдуу атмосфераны сунуш кылган жогорку деңгээлдеги ресторан.'
    },
    history: {
      en: 'One of the prominent restaurants in the capital, known for its hospitality and traditional hospitality values.',
      ru: 'Один из известных ресторанов столицы, знаменитый своим гостеприимством и приверженностью традиционным ценностям.',
      ky: 'Борбор калаадагы меймандостугу жана салттуу баалуулуктарды сактаган белгилүү ресторандардын бири.'
    },
    images: ['https://dynamic-media-cdn.tripadvisor.com/media/photo-o/10/3c/ff/d3/caption.jpg?w=900&h=500&s=1'],
    rating: 4.8,
    reviewsCount: 920,
    coordinates: { lat: 42.875, lng: 74.615 },
    price: { en: '~1,200 - 2,000 KGS per person', ru: '~1 200 - 2 000 сом на человека', ky: 'Бир адамга ~1 200 - 2 000 сом' },
    hours: { en: '10:00 - 00:00', ru: '10:00 - 00:00', ky: '10:00 - 00:00' },
    bestTime: { en: 'Evening for dinner', ru: 'Вечер для ужина', ky: 'Кечки тамакка' },
  },
  {
    id: 'navat',
    name: { en: 'Navat Teahouse', ru: 'Чайхана Нават', ky: 'Нават чайханасы' },
    category: 'restaurants',
    description: {
      en: 'A famous chain of teahouses in Kyrgyzstan, Navat is beloved for its vibrant oriental decor and a massive menu of traditional Central Asian dishes.',
      ru: 'Известная сеть чайхан в Кыргызстане, Нават любима за яркий восточный декор и обширное меню традиционных среднеазиатских блюд.',
      ky: 'Кыргызстандагы белгилүү чайханалар тармагы, Нават өзүнүн кооз чыгыш жасалгасы жана орто азия ашканасынын кеңири менюсу менен белгилүү.'
    },
    history: {
      en: 'Inspired by the rich traditions of the Silk Road, Navat has become a cultural landmark in Bishkek, showcasing the art of hospitality.',
      ru: 'Вдохновленная богатыми традициями Шелкового пути, сеть Нават стала культурной достопримечательностью Бишкека, демонстрируя искусство гостеприимства.',
      ky: 'Жибек жолунун бай каада-салттарынан шыктанган Нават тармагы меймандостук өнөрүн көрсөткөн Бишкектин маданий жайына айланды.'
    },
    images: ['https://navat.kg/images/tild3431-3830-4434-b663-396236316561__5.jpg'],
    rating: 4.9,
    reviewsCount: 2500,
    coordinates: { lat: 42.876, lng: 74.607 },
    price: { en: '~1,000 - 1,800 KGS per person', ru: '~1 000 - 1 800 сом на человека', ky: 'Бир адамга ~1 000 - 1 800 сом' },
    hours: { en: '09:00 - 01:00', ru: '09:00 - 01:00', ky: '09:00 - 01:00' },
    bestTime: { en: 'Lunch or dinner', ru: 'Обед или ужин', ky: 'Түшкү же кечки тамак' },
  },
  {
    id: 'charpaya',
    name: { en: 'Charpaya Teahouse', ru: 'Чайхана Чарпая', ky: 'Чарпая чайханасы' },
    category: 'restaurants',
    description: {
      en: 'A cozy traditional teahouse in Bishkek known for its comfortable topchan seating and delicious traditional cuisine.',
      ru: 'Уютная традиционная чайхана в Бишкеке, известная своими удобными топчанами и вкусной традиционной кухней.',
      ky: 'Бишкектеги жайлуу салттуу чайхана, өзүнүн ыңгайлуу топчандары жана даамдуу салттуу ашканасы менен белгилүү.'
    },
    history: {
      en: 'Charpaya offers a modern take on the classical Central Asian teahouse experience, focusing on comfort and authentic flavors.',
      ru: 'Чарпая предлагает современный взгляд на классическую среднеазиатскую чайхану, уделяя особое внимание комфорту и аутентичным вкусам.',
      ky: 'Чарпая классикалык орто азия чайханасына заманбап көз карашты сунуштайт, ыңгайлуулукка жана чыныгы даамдарга басым жасайт.'
    },
    images: ['https://avatars.mds.yandex.net/get-altay/998620/2a000001855ddd5b8787c0294a5fea4ef0c5/L_height'],
    rating: 4.7,
    reviewsCount: 1100,
    coordinates: { lat: 42.871, lng: 74.612 },
    price: { en: '~800 - 1,500 KGS per person', ru: '~800 - 1 500 сом на человека', ky: 'Бир адамга ~800 - 1 500 сом' },
    hours: { en: '10:00 - 00:00', ru: '10:00 - 00:00', ky: '10:00 - 00:00' },
    bestTime: { en: 'Lunch or dinner', ru: 'Обед или ужин', ky: 'Түшкү же кечки тамак' },
  },
  {
    id: 'tasma',
    name: { en: 'Tasma Restaurant', ru: 'Ресторан Тасма', ky: 'Тасма рестораны' },
    category: 'restaurants',
    description: {
      en: 'A modern restaurant in Bishkek that elegantly blends contemporary dining with traditional Kyrgyz ethnic motifs and flavors.',
      ru: 'Современный ресторан в Бишкеке, который элегантно сочетает в себе современную кухню с традиционными кыргызскими этническими мотивами и вкусами.',
      ky: 'Бишкектеги заманбап ресторан, ал азыркы ашкананы салттуу кыргыз этникалык мотивдери жана даамдары менен жарашыктуу айкалыштырат.'
    },
    history: {
      en: 'Tasma is known for its unique interior design and focus on high-quality ingredients, making it a popular spot for both locals and tourists.',
      ru: 'Тасма известна своим уникальным дизайном интерьера и вниманием к высококачественным ингредиентам, что делает ее популярным местом как для местных жителей, так и для туристов.',
      ky: 'Тасма өзүнүн уникалдуу интерьер дизайны жана жогорку сапаттагы ингредиенттерге болгон мамилеси менен белгилүү, бул аны жергиликтүү тургундар жана туристтер үчүн популярдуу жайга айланткан.'
    },
    images: ['https://avatars.mds.yandex.net/get-altay/15265650/2a000001970d403a36d5df6baec56a3d21c8/L_height'],
    rating: 4.8,
    reviewsCount: 650,
    coordinates: { lat: 42.872, lng: 74.609 },
    price: { en: '~1,200 - 2,000 KGS per person', ru: '~1 200 - 2 000 сом на человека', ky: 'Бир адамга ~1 200 - 2 000 сом' },
    hours: { en: '08:00 - 00:00', ru: '08:00 - 00:00', ky: '08:00 - 00:00' },
    bestTime: { en: 'Breakfast or dinner', ru: 'Завтрак или ужин', ky: 'Эртең мененки же кечки тамак' },
  },
  {
    id: 'faiza',
    name: { en: 'Faiza Restaurant', ru: 'Ресторан Фаиза', ky: 'Фаиза рестораны' },
    category: 'restaurants',
    description: {
      en: 'A legendary culinary landmark in Bishkek, Faiza is world-renowned among locals and visitors for serving the best Lagman and traditional Central Asian comfort food.',
      ru: 'Легендарная кулинарная достопримечательность Бишкека. Фаиза всемирно известна среди местных жителей и гостей города лучшим лагманом и традиционными блюдами среднеазиатской кухни.',
      ky: 'Бишкектин легендарлуу ашканасы. Фаиза мыкты лагманы жана салттуу орто азия тамактары менен жергиликтүү тургундардын жана коноктордун арасында абдан белгилүү.'
    },
    history: {
      en: 'Starting as a small family cafe, Faiza has grown into one of the most successful and iconic restaurants in Kyrgyzstan, maintaining strict quality standards for decades.',
      ru: 'Начав как небольшое семейное кафе, Фаиза превратилась в один из самых успешных и культовых ресторанов Кыргызстана, на протяжении десятилетий поддерживая строгие стандарты качества.',
      ky: 'Чакан үй-бүлөлүк кафе катары башталган Фаиза ондогон жылдар бою сапаттын катуу стандарттарын сактап, Кыргызстандагы эң ийгиликтүү жана белгилүү ресторандардын бирине айланды.'
    },
    images: ['https://img5.lalafo.com/i/posters/original/f1/52/17/waiter-experienced-full-time-64690705_image-1697514490.jpeg'],
    rating: 4.9,
    reviewsCount: 4500,
    coordinates: { lat: 42.879, lng: 74.576 },
    price: { en: '~400 - 800 KGS per person', ru: '~400 - 800 сом на человека', ky: 'Бир адамга ~400 - 800 сом' },
    hours: { en: '09:00 - 22:00', ru: '09:00 - 22:00', ky: '09:00 - 22:00' },
    bestTime: { en: 'Lunch for fresh Lagman', ru: 'Обед для свежего лагмана', ky: 'Жаңы лагман үчүн түшкү тамак' },
  },
  {
    id: 'orion-hotel',
    name: { en: 'Orion Hotel Bishkek', ru: 'Отель Орион Бишкек', ky: 'Орион мейманканасы Бишкек' },
    category: 'hotels',
    description: {
      en: 'A luxury 5-star hotel in the heart of Bishkek, known for its elegant design, exceptional service, and world-class spa facilities.',
      ru: 'Роскошный 5-звездочный отель в самом центре Бишкека, известный своим элегантным дизайном, исключительным сервисом и спа-центром мирового уровня.',
      ky: 'Бишкектин чок ортосунда жайгашкан люкс 5 жылдыздуу мейманкана. Ал өзүнүн жарашыктуу дизайны, өзгөчө тейлөөсү жана дүйнөлүк деңгээлдеги спа-борбору менен белгилүү.'
    },
    history: {
      en: 'Orion Hotel has quickly become a landmark of hospitality in Kyrgyzstan since its opening, hosting numerous international delegations and luxury travelers.',
      ru: 'С момента своего открытия отель Орион быстро стал эталоном гостеприимства в Кыргызстане, принимая многочисленные международные делегации и взыскательных путешественников.',
      ky: 'Ачылгандан бери Орион мейманканасы Кыргызстандагы меймандостуктун үлгүсүнө айланып, көптөгөн эл аралык делегацияларды жана саякатчыларды кабыл алып келет.'
    },
    images: ['https://cf.bstatic.com/xdata/images/hotel/max1024x768/100083446.jpg?k=4b2c45a50ffff255c349eacb71f74a4d2ec2a07f6e862877a394d4acaaf221c3&o='],
    rating: 5.0,
    reviewsCount: 1200,
    coordinates: { lat: 42.871, lng: 74.606 },
    price: { en: 'From 12,000 KGS per night', ru: 'От 12 000 сом за ночь', ky: 'Бир түнгө 12 000 сомдон баштап' },
    hours: { en: '24/7', ru: 'Круглосуточно', ky: 'Күнү-түнү' },
    bestTime: { en: 'All year round', ru: 'Круглый год', ky: 'Жыл бою' },
  },
  {
    id: 'hyatt-regency',
    name: { en: 'Hyatt Regency Bishkek', ru: 'Хаятт Ридженси Бишкек', ky: 'Хаятт Ридженси Бишкек' },
    category: 'hotels',
    description: {
      en: 'A premier luxury hotel in Bishkek, located in the business and cultural district, offering elegant rooms and refined dining.',
      ru: 'Первоклассный роскошный отель в Бишкеке, расположенный в деловом и культурном районе, предлагающий элегантные номера и изысканную кухню.',
      ky: 'Бишкектин бизнес жана маданий борборунда жайгашкан, кооз бөлмөлөрү жана даамдуу тамактары менен белгилүү болгон жогорку деңгээлдеги люкс мейманкана.'
    },
    history: {
      en: 'The first international chain hotel in Kyrgyzstan, establishing a legacy of global hospitality standards in the capital.',
      ru: 'Первый отель международной сети в Кыргызстане, установивший мировые стандарты гостеприимства в столице.',
      ky: 'Кыргызстандагы биринчи эл аралык тармактык мейманкана, борбор калаада меймандостуктун дүйнөлүк стандарттарын орноткон.'
    },
    images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8h5XUJCvtXZ-MA9bFYibwY3FMsVQa2A5u3g&s'],
    rating: 4.9,
    reviewsCount: 1500,
    coordinates: { lat: 42.878, lng: 74.608 },
    price: { en: 'From 11,000 KGS per night', ru: 'От 11 000 сом за ночь', ky: 'Бир түнгө 11 000 сомдон баштап' },
    hours: { en: '24/7', ru: 'Круглосуточно', ky: 'Күнү-түнү' },
    bestTime: { en: 'All year round', ru: 'Круглый год', ky: 'Жыл бою' },
  },
  {
    id: 'sheraton-bishkek',
    name: { en: 'Sheraton Bishkek', ru: 'Шератон Бишкек', ky: 'Шератон Бишкек' },
    category: 'hotels',
    description: {
      en: 'The tallest hotel in Kyrgyzstan, Sheraton Bishkek offers modern luxury and panoramic views of the city and the mountains from the heart of the capital.',
      ru: 'Самый высокий отель в Кыргызстане, Шератон Бишкек предлагает современную роскошь и панорамный вид на город и горы из самого сердца столицы.',
      ky: 'Кыргызстандагы эң бийик мейманкана. Шератон Бишкек борбор калаанын чок ортосунда заманбап люкс шарттарын жана шаар менен тоолордун панорамалык көрүнүшүн сунуштайт.'
    },
    history: {
      en: 'Part of the Marriott International portfolio, it has set new standards for vertical architecture and upscale hospitality in Bishkek.',
      ru: 'Входя в портфолио Marriott International, отель установил новые стандарты вертикальной архитектуры и высококлассного гостеприимства в Бишкеке.',
      ky: 'Marriott International портфолиосунун бир бөлүгү катары, мейманкана Бишкектеги вертикалдык архитектуранын жана жогорку деңгээлдеги меймандостуктун жаңы стандарттарын койду.'
    },
    images: ['https://cf.bstatic.com/xdata/images/hotel/max1024x768/610902809.jpg?k=cae45bbaa7d0a1dda8434536a921789cf30137bd0acaf8a5beadc6df71d53ec3&o='],
    rating: 4.9,
    reviewsCount: 850,
    coordinates: { lat: 42.875, lng: 74.588 },
    price: { en: 'From 13,000 KGS per night', ru: 'От 13 000 сом за ночь', ky: 'Бир түнгө 13 000 сомдон баштап' },
    hours: { en: '24/7', ru: 'Круглосуточно', ky: 'Күнү-түнү' },
    bestTime: { en: 'All year round', ru: 'Круглый год', ky: 'Жыл бою' },
  },
  {
    id: 'kapriz-resort',
    name: { en: 'Kapriz Issyk-Kul Resort', ru: 'Центр отдыха Каприз', ky: 'Каприз Ысык-Көл эс алуу борбору' },
    category: 'hotels',
    description: {
      en: 'A premier year-round resort on the shores of Issyk-Kul lake, offering luxury villas, apartments, and a wide range of recreational activities.',
      ru: 'Первоклассный круглогодичный центр отдыха на берегу озера Иссык-Куль, предлагающий роскошные виллы, апартаменты и широкий спектр развлечений.',
      ky: 'Ысык-Көлдүн жээгиндеги жыл бою иштөөчү жогорку деңгээлдеги эс алуу борбору. Люкс виллаларды, апартаменттерди жана көңүл ачуунун кеңири спектрин сунуштайт.'
    },
    history: {
      en: 'One of the most famous and well-equipped resorts in the Issyk-Kul region, known for its high standards and beautiful territory.',
      ru: 'Один из самых известных и хорошо оборудованных курортов Иссык-Кульской области, известный своими высокими стандартами и красивой территорией.',
      ky: 'Ысык-Көл облусундагы эң белгилүү жана жакшы жабдылган курорттордун бири, өзүнүн жогорку стандарттары жана кооз аймагы менен белгилүү.'
    },
    images: ['https://img.pojedzznami.pl/static/hotels/kyrgyzstan/issyk-kul/h288044/orig/%D0%BA%D0%B0%D0%BF%D1%80%D0%B8%D0%B7288044_638132639247075074.jpg'],
    rating: 4.8,
    reviewsCount: 2100,
    coordinates: { lat: 42.638, lng: 77.185 },
    price: { en: 'From 6,000 KGS per night', ru: 'От 6 000 сом за ночь', ky: 'Бир түнгө 6 000 сомдон баштап' },
    hours: { en: '24/7', ru: 'Круглосуточно', ky: 'Күнү-түнү' },
    bestTime: { en: 'Summer (July - August) or Winter for skiing', ru: 'Лето (Июль - Август) или зима для лыж', ky: 'Жай (Июль - Август) же лыжа тебүү үчүн кыш' },
  },
  {
    id: 'novotel-bishkek',
    name: { en: 'Novotel Bishkek City Center', ru: 'Новотель Бишкек Сити Центр', ky: 'Новотель Бишкек Сити Центр' },
    category: 'hotels',
    description: {
      en: 'A contemporary 4-star hotel located in the centre of Bishkek, known for its modern design, wellness center, and high-quality service.',
      ru: 'Современный 4-звездочный отель, расположенный в центре Бишкека, известный своим современным дизайном, велнес-центром и высококачественным сервисом.',
      ky: 'Бишкектин борборунда жайгашкан заманбап 4 жылдыздуу мейманкана. Ал өзүнүн заманбап дизайны, велнес-борбору жана жогорку сапаттагы тейлөөсү менен белгилүү.'
    },
    history: {
      en: 'Opened as one of the first lifestyle hotels in Bishkek, it quickly became a favorite for business travelers and tourists alike.',
      ru: 'Открытый как один из первых лайфстайл-отелей в Бишкеке, он быстро стал фаворитом как среди деловых путешественников, так и среди туристов.',
      ky: 'Бишкектеги биринчи лайфстайл-мейманканалардын бири катары ачылып, ал бизнес-саякатчылардын жана туристтердин сүйүктүү жайына айланган.'
    },
    images: ['https://travelandia.ru/data/l-1d70a0f6b6a31bb92656ce0b81f1864c.jpg'],
    rating: 4.9,
    reviewsCount: 1100,
    coordinates: { lat: 42.871, lng: 74.585 },
    price: { en: 'From 10,000 KGS per night', ru: 'От 10 000 сом за ночь', ky: 'Бир түнгө 10 000 сомдон баштап' },
    hours: { en: '24/7', ru: 'Круглосуточно', ky: 'Күнү-түнү' },
    bestTime: { en: 'All year round', ru: 'Круглый год', ky: 'Жыл бою' },
  },
  {
    id: 'futuro-hotel',
    name: { en: 'Futuro Hotel', ru: 'Отель Футуро', ky: 'Футуро мейманканасы' },
    category: 'hotels',
    description: {
      en: 'A modern boutique hotel in Bishkek, famous for its unique futuristic design and high customer satisfaction ratings.',
      ru: 'Современный бутик-отель в Бишкеке, знаменитый своим уникальным футуристическим дизайном и высокими рейтингами удовлетворенности клиентов.',
      ky: 'Бишкектеги заманбап бутик-мейманкана. Ал өзүнүн уникалдуу футуристтик дизайны жана кардарлардын жогорку баалары менен белгилүү.'
    },
    history: {
      en: 'Futuro Hotel introduced a new concept of design-driven hospitality to Bishkek, winning multiple awards for its service and style.',
      ru: 'Отель Футуро представил Бишкеку новую концепцию гостеприимства, ориентированную на дизайн, и получил множество наград за сервис и стиль.',
      ky: 'Футуро мейманканасы Бишкекке дизайнга негизделген меймандостуктун жаңы концепциясын алып келип, тейлөөсү жана стили үчүн көптөгөн сыйлыктарга ээ болгон.'
    },
    images: ['https://media-cdn.tripadvisor.com/media/photo-s/05/7c/e7/8f/futuro-hotel.jpg'],
    rating: 4.8,
    reviewsCount: 980,
    coordinates: { lat: 42.875, lng: 74.650 },
    price: { en: 'From 4,500 KGS per night', ru: 'От 4 500 сом за ночь', ky: 'Бир түнгө 4 500 сомдон баштап' },
    hours: { en: '24/7', ru: 'Круглосуточно', ky: 'Күнү-түнү' },
    bestTime: { en: 'All year round', ru: 'Круглый год', ky: 'Жыл бою' },
  }
];
