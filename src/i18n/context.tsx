import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language } from '../types';

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    'nav.home': 'Home',
    'nav.places': 'Places',
    'nav.map': 'Map',
    'nav.about': 'About',
    'nav.contacts': 'Contacts',
    'hero.title': 'Explore the Heart of Central Asia',
    'hero.subtitle': 'Discover the soul of Kyrgyzstan through its majestic mountains and ancient traditions.',
    'hero.cta': 'Explore Kyrgyzstan',
    'categories.all': 'All',
    'categories.mountains': 'Mountains',
    'categories.lakes': 'Lakes',
    'categories.parks': 'National Parks',
    'categories.restaurants': 'Restaurants',
    'categories.hotels': 'Hotels',
    'categories.history': 'History',
    'categories.entertainment': 'Entertainment',
    'search.placeholder': 'Search places, mountains, lakes...',
    'place.route': 'Route via 2GIS',
    'place.history': 'History',
    'place.hours': 'Open Time',
    'place.price': 'Entry Price',
    'place.bestTime': 'Best time to visit',
    'place.reviews': 'Reviews',
    'place.description': 'Description',
    'place.explore': 'Explore Details',
    'about.title': 'About Us',
    'about.welcome': 'Welcome to the world of travel across Kyrgyzstan — a land of majestic mountains, crystal-clear lakes, and authentic nomadic hospitality.',
    'about.mission': 'We create journeys that help you see the real Kyrgyzstan: from the picturesque shores of Issyk-Kul to the high-mountain passes of the Tien Shan, from cozy yurts to modern active recreation routes.',
    'about.team': 'Our team brings together people in love with the nature, culture, and traditions of Kyrgyzstan. We help travelers from all over the world discover unique places, get acquainted with local cuisine, history, and the way of life of nomadic peoples.',
    'about.organize.title': 'We organize:',
    'about.organize.items': 'individual and group tours; mountain hikes and trekking; horse tours; excursions to cities and natural attractions; recreation on lakes and mountains; cultural and ethno tours.',
    'about.promise': 'For us, it is important not just to show beautiful places, but to give emotions, impressions, and memories that will stay with you for a long time.',
    'about.why.title': 'Why chosen us:',
    'about.why.items': 'experienced local guides; safe and well-thought-out routes; individual approach to each guest; love for Kyrgyzstan and attention to detail.',
    'about.cta': 'Travel with us and discover the real Kyrgyzstan — free, hospitable, and amazingly beautiful.',
    'recommendations.title': 'AI Recommendations',
    'recommendations.subtitle': 'Personalized travel ideas just for you',
    'emergency.title': 'Emergency Numbers',
    'emergency.gas': 'Gas Service',
    'emergency.rescue': 'Rescue Service',
    'emergency.police': 'Police',
    'chatbot.title': 'AI Guide to Kyrgyzstan',
    'chatbot.placeholder': 'Type your message...',
    'chatbot.send': 'Send',
    'chatbot.welcome': 'Hello! I am your AI assistant for traveling in Kyrgyzstan. To help you better, tell me: what kind of holiday do you like? Do you prefer active mountain trekking or relaxing by the lake? Are you interested in culture, history, or maybe gastronomy?',
  },
  ru: {
    'nav.home': 'Главная',
    'nav.places': 'Места',
    'nav.map': 'Карта',
    'nav.about': 'О нас',
    'nav.contacts': 'Контакты',
    'hero.title': 'Исследуй сердце Средней Азии',
    'hero.subtitle': 'Открой душу Кыргызстана через его величественные горы и древние традиции.',
    'hero.cta': 'Исследовать Кыргызстан',
    'categories.all': 'Все',
    'categories.mountains': 'Горы',
    'categories.lakes': 'Озера',
    'categories.parks': 'Нацпарки',
    'categories.restaurants': 'Рестораны',
    'categories.hotels': 'Отели',
    'categories.history': 'История',
    'categories.entertainment': 'Развлечения',
    'search.placeholder': 'Поиск мест, гор, озер...',
    'place.route': 'Маршрут через 2GIS',
    'place.history': 'История',
    'place.hours': 'Время работы',
    'place.price': 'Стоимость входа',
    'place.bestTime': 'Лучшее время для посещения',
    'place.reviews': 'Отзывы',
    'place.description': 'Описание',
    'place.explore': 'Узнать подробнее',
    'about.title': 'О нас',
    'about.welcome': 'Добро пожаловать в мир путешествий по Кыргызстан — стране величественных гор, кристально чистых озёр и настоящего кочевого гостеприимства.',
    'about.mission': 'Мы создаём путешествия, которые помогают увидеть настоящий Кыргызстан: от живописных берегов Иссык-Куль до высокогорных перевалов Тянь-Шаня, от уютных юрт до современных маршрутов для активного отдыха.',
    'about.team': 'Наша команда объединяет людей, влюблённых в природу, культуру и традиции Кыргызстана. Мы помогаем путешественникам со всего мира открыть уникальные места, познакомиться с местной кухней, историей и образом жизни кочевых народов.',
    'about.organize.title': 'Мы организуем:',
    'about.organize.items': 'индивидуальные и групповые туры; горные походы и треккинг; конные туры; экскурсии по городам и природным достопримечательностям; отдых на озёрах и в горах; культурные и этнотуры.',
    'about.promise': 'Для нас важно не просто показать красивые места, а подарить эмоции, впечатления и воспоминания, которые останутся с вами надолго.',
    'about.why.title': 'Почему выбирают нас:',
    'about.why.items': 'опытные местные гиды; безопасные и продуманные маршруты; индивидуальный подход к каждому гостю; любовь к Кыргызстану и внимание к деталям.',
    'about.cta': 'Путешествуйте вместе с нами и откройте для себя настоящий Кыргызстан — свободный, гостеприимный и удивительно красивый.',
    'recommendations.title': 'Рекомендации AI',
    'recommendations.subtitle': 'Персонализированные идеи для вашего путешествия',
    'emergency.title': 'Экстренные службы',
    'emergency.gas': 'Газовая служба',
    'emergency.rescue': 'Служба спасения',
    'emergency.police': 'Милиция',
    'chatbot.title': 'AI Гид по Кыргызстану',
    'chatbot.placeholder': 'Напишите ваше сообщение...',
    'chatbot.send': 'Отправить',
    'chatbot.welcome': 'Привет! Я ваш AI-помощник по путешествиям в Кыргызстане. Чтобы я мог помочь лучше, расскажите: какой отдых вы любите? Предпочитаете активные походы в горы или спокойный отдых у озера? Вас интересует культура, история или, может быть, гастрономия?',
  },
  ky: {
    'nav.home': 'Башкы бет',
    'nav.places': 'Жерлер',
    'nav.map': 'Карта',
    'nav.about': 'Биз жөнүндө',
    'nav.contacts': 'Байланыш',
    'hero.title': 'Орто Азиянын жүрөгүн изилде',
    'hero.subtitle': 'Кыргызстандын жанын анын заңгыраган тоолору жана байыркы салты аркылуу тааны.',
    'hero.cta': 'Кыргызстанды изилдөө',
    'categories.all': 'Бардыгы',
    'categories.mountains': 'Тоолор',
    'categories.lakes': 'Көлдөр',
    'categories.parks': 'Улуттук парктар',
    'categories.restaurants': 'Ресторандар',
    'categories.hotels': 'Мейманканалар',
    'categories.history': 'Тарых',
    'categories.entertainment': 'Көңүл ачуу',
    'search.placeholder': 'Жерлерди, тоолорду издеңиз...',
    'place.route': '2GIS аркылуу жол',
    'place.history': 'Тарыхы',
    'place.hours': 'Иштөө убактысы',
    'place.price': 'Кирүү акысы',
    'place.bestTime': 'Барууга эң жакшы убакыт',
    'place.reviews': 'Пикирлер',
    'place.description': 'Сүрөттөмөсү',
    'place.explore': 'Кененирээк билүү',
    'about.title': 'Биз жөнүндө',
    'about.welcome': 'Кыргызстанга саякат дүйнөсүнө кош келиңиз — заңгыраган тоолордун, тунук көлдөрдүн жана чыныгы көчмөн меймандостугунун өлкөсү.',
    'about.mission': 'Биз чыныгы Кыргызстанды көрүүгө жардам берген саякаттарды түзөбүз: Ысык-Көлдүн кооз жээктеринен Тянь-Шандын бийик тоолуу ашууларына чейин, жайлуу боз үйлөрдөн активдүү эс алуунун заманбап маршруттарына чейин.',
    'about.team': 'Биздин команда Кыргызстандын жаратылышына, маданиятына жана салтына ашык болгон адамдарды бириктирет. Биз дүйнөнүн ар тарабынан келген саякатчыларга уникалдуу жерлерди ачууга, жергиликтүү ашкана, тарых жана көчмөн элдердин жашоо образы менен таанышууга жардам беребиз.',
    'about.organize.title': 'Биз уюштурабыз:',
    'about.organize.items': 'жеке жана топтук турлар; тоо жүрүштөрү жана треккинг; ат турлары; шаарларга жана жаратылыш кооздуктарына экскурсиялар; көлдөрдө жана тоолордо эс алуу; маданий жана этнотурлар.',
    'about.promise': 'Биз үчүн жөн гана кооз жерлерди көрсөтүү эмес, сиз менен көпкө чейин кала турган эмоцияларды, таасирлерди жана эскерүүлөрдү тартуулоо маанилүү.',
    'about.why.title': 'Эмне үчүн бизди тандашат:',
    'about.why.items': 'тажрыйбалуу жергиликтүү гиддер; коопсуз жана жакшы ойлонулган маршруттар; ар бир конокко жеке мамиле; Кыргызстанга болгон сүйүү жана майда-чүйдөсүнө чейин көңүл буруу.',
    'about.cta': 'Биз менен бирге саякаттаңыз жана чыныгы Кыргызстанды ачыңыз — эркин, меймандос жана таң калыштуу кооз.',
    'recommendations.title': 'AI Сунуштары',
    'recommendations.subtitle': 'Сиз үчүн атайын саякат идеялары',
    'emergency.title': 'Өзгөчө кырдаалдар номерлери',
    'emergency.gas': 'Газ кызматы',
    'emergency.rescue': 'Куткаруу кызматы',
    'emergency.police': 'Милиция',
    'chatbot.title': 'Кыргызстан боюнча AI Гид',
    'chatbot.placeholder': 'Билдирүүңүздү жазыңыз...',
    'chatbot.send': 'Жиберүү',
    'chatbot.welcome': 'Салам! Мен Кыргызстандагы саякат боюнча сиздин AI-жардамчыңызмын. Сизге жакшыраак жардам беришим үчүн айтып бериңизчи: сиз кандай эс алууну жактырасыз? Активдүү тоого чыгуунубу же көл жээгиндеги тынч эс алуунубу? Сизди маданият, тарых же балким гастрономия кызыктырабы?',
  }
};

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('ru');

  const t = (key: string) => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error('useI18n must be used within I18nProvider');
  return context;
}
