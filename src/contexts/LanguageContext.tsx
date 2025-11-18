import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

type Language = 'en' | 'ru' | 'uz';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    home: 'Home',
    aboutUs: 'About Us',
    products: 'Products',
    contacts: 'Contacts',
    gallery: 'Gallery',
    news: 'News',
    admin: 'Admin',
    login: 'Login',
    logout: 'Logout',
    email: 'Email',
    password: 'Password',
    signIn: 'Sign In',
    pipelineEquipment: 'Pipeline Equipment',
    heroTitle: 'Namanganmash',
    heroSubtitle: 'A reliable partner in the Uzbek market. Products manufactured based on modern technologies and international standards.',
    viewProducts: 'Products',
    contactUs: 'Contact',
    readMore: 'Read More',
    allProducts: 'All Products',
    ourProducts: 'Our Products',
    latestNews: 'Latest News',
    ourGallery: 'Our Gallery',
    contactForm: 'Contact Us',
    name: 'Name',
    phone: 'Phone',
    message: 'Message',
    send: 'Send',
    aboutCompany: 'About Company',
    aboutDescription: 'Namanganmash is a leading manufacturer of pipeline equipment in Uzbekistan. With modern technologies and international standards, we provide high-quality products for various industrial applications.',
    ourMission: 'Our Mission',
    missionDescription: 'To deliver reliable, innovative pipeline solutions that meet the highest industry standards while supporting the development of Uzbekistan\'s industrial sector.',
    ourValues: 'Our Values',
    quality: 'Quality',
    innovation: 'Innovation',
    reliability: 'Reliability',
    qualityDesc: 'Commitment to excellence in every product',
    innovationDesc: 'Embracing modern technologies',
    reliabilityDesc: 'Trusted partner for decades',
    dashboard: 'Dashboard',
    manageProducts: 'Manage Products',
    manageNews: 'Manage News',
    manageGallery: 'Manage Gallery',
    messages: 'Messages',
    addNew: 'Add New',
    edit: 'Edit',
    delete: 'Delete',
    save: 'Save',
    cancel: 'Cancel',
    category: 'Category',
    title: 'Title',
    description: 'Description',
    imageUrl: 'Image URL',
    order: 'Order',
    status: 'Status',
    actions: 'Actions',
    content: 'Content',
    publishedAt: 'Published Date',
    createdAt: 'Created Date',
    new: 'New',
    read: 'Read',
    replied: 'Replied',
  },
  ru: {
    home: 'Главная',
    aboutUs: 'О нас',
    products: 'Продукция',
    contacts: 'Контакты',
    gallery: 'Галерея',
    news: 'Новости',
    admin: 'Админ',
    login: 'Войти',
    logout: 'Выйти',
    email: 'Электронная почта',
    password: 'Пароль',
    signIn: 'Войти',
    pipelineEquipment: 'Трубопроводное оборудование',
    heroTitle: 'Намангнамаш',
    heroSubtitle: 'Надежный партнер на узбекском рынке. Продукция изготавливается на основе современных технологий и международных стандартов.',
    viewProducts: 'Продукция',
    contactUs: 'Связаться',
    readMore: 'Подробнее',
    allProducts: 'Вся продукция',
    ourProducts: 'Наша продукция',
    latestNews: 'Последние новости',
    ourGallery: 'Наша галерея',
    contactForm: 'Связаться с нами',
    name: 'Имя',
    phone: 'Телефон',
    message: 'Сообщение',
    send: 'Отправить',
    aboutCompany: 'О компании',
    aboutDescription: 'Намангaнмаш - ведущий производитель трубопроводного оборудования в Узбекистане. Используя современные технологии и международные стандарты, мы предоставляем высококачественную продукцию для различных промышленных применений.',
    ourMission: 'Наша миссия',
    missionDescription: 'Предоставлять надежные, инновационные решения для трубопроводов, которые соответствуют самым высоким отраслевым стандартам, поддерживая развитие промышленного сектора Узбекистана.',
    ourValues: 'Наши ценности',
    quality: 'Качество',
    innovation: 'Инновации',
    reliability: 'Надежность',
    qualityDesc: 'Стремление к совершенству в каждом продукте',
    innovationDesc: 'Использование современных технологий',
    reliabilityDesc: 'Надежный партнер на протяжении десятилетий',
    dashboard: 'Панель управления',
    manageProducts: 'Управление продукцией',
    manageNews: 'Управление новостями',
    manageGallery: 'Управление галереей',
    messages: 'Сообщения',
    addNew: 'Добавить',
    edit: 'Редактировать',
    delete: 'Удалить',
    save: 'Сохранить',
    cancel: 'Отмена',
    category: 'Категория',
    title: 'Название',
    description: 'Описание',
    imageUrl: 'URL изображения',
    order: 'Порядок',
    status: 'Статус',
    actions: 'Действия',
    content: 'Содержание',
    publishedAt: 'Дата публикации',
    createdAt: 'Дата создания',
    new: 'Новое',
    read: 'Прочитано',
    replied: 'Отвечено',
  },
  uz: {
    home: 'Bosh sahifa',
    aboutUs: 'Biz haqimizda',
    products: 'Mahsulotlar',
    contacts: 'Aloqa',
    gallery: 'Galereya',
    news: 'Yangiliklar',
    admin: 'Admin',
    login: 'Kirish',
    logout: 'Chiqish',
    email: 'Elektron pochta',
    password: 'Parol',
    signIn: 'Kirish',
    pipelineEquipment: 'Quvur uskunalari',
    heroTitle: 'Namanganmash',
    heroSubtitle: 'O\'zbekiston bozorida ishonchli hamkor. Mahsulotlar zamonaviy texnologiyalar va xalqaro standartlar asosida ishlab chiqariladi.',
    viewProducts: 'Mahsulotlar',
    contactUs: 'Bog\'lanish',
    readMore: 'Batafsil',
    allProducts: 'Barcha mahsulotlar',
    ourProducts: 'Bizning mahsulotlarimiz',
    latestNews: 'So\'nggi yangiliklar',
    ourGallery: 'Bizning galereya',
    contactForm: 'Biz bilan bog\'laning',
    name: 'Ism',
    phone: 'Telefon',
    message: 'Xabar',
    send: 'Yuborish',
    aboutCompany: 'Kompaniya haqida',
    aboutDescription: 'Namanganmash O\'zbekistonda quvur uskunalarini ishlab chiqaruvchi yetakchi korxonadir. Zamonaviy texnologiyalar va xalqaro standartlardan foydalanib, biz turli sanoat ilovalari uchun yuqori sifatli mahsulotlar taqdim etamiz.',
    ourMission: 'Bizning missiyamiz',
    missionDescription: 'O\'zbekistonning sanoat sektorini rivojlantirishni qo\'llab-quvvatlagan holda, eng yuqori sanoat standartlariga javob beradigan ishonchli, innovatsion quvur yechimlari yetkazib berish.',
    ourValues: 'Bizning qadriyatlarimiz',
    quality: 'Sifat',
    innovation: 'Innovatsiya',
    reliability: 'Ishonchlilik',
    qualityDesc: 'Har bir mahsulotda mukammallikka intilish',
    innovationDesc: 'Zamonaviy texnologiyalarni qabul qilish',
    reliabilityDesc: 'O\'nlab yillar davomida ishonchli hamkor',
    dashboard: 'Boshqaruv paneli',
    manageProducts: 'Mahsulotlarni boshqarish',
    manageNews: 'Yangiliklar boshqarish',
    manageGallery: 'Galereyani boshqarish',
    messages: 'Xabarlar',
    addNew: 'Qo\'shish',
    edit: 'Tahrirlash',
    delete: 'O\'chirish',
    save: 'Saqlash',
    cancel: 'Bekor qilish',
    category: 'Kategoriya',
    title: 'Sarlavha',
    description: 'Tavsif',
    imageUrl: 'Rasm URL',
    order: 'Tartib',
    status: 'Holat',
    actions: 'Harakatlar',
    content: 'Kontent',
    publishedAt: 'Nashr sanasi',
    createdAt: 'Yaratilgan sana',
    new: 'Yangi',
    read: 'O\'qilgan',
    replied: 'Javob berilgan',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved as Language) || 'en';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
