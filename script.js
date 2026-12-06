
/* =====================================================
   ANCIENT OF THE DAYS
   RASTAFARI REASON SESSION
   COMPLETE MULTILINGUAL JAVASCRIPT SYSTEM
   20 LANGUAGES + LOGIN + REGISTER + ARTICLE SEARCH
===================================================== */


/* =====================================================
   1. LANGUAGE TRANSLATIONS
===================================================== */

const translations = {

    en: {
        welcome: "WELCOME TO",
        title: "ANCIENT OF THE DAYS",
        subtitle: "RASTAFARI REASON SESSION",
        intro: "A Global Platform for Knowledge, Wisdom, Education, History, Religion, Science, Arts, Culture and Human Development.",
        explore: "EXPLORE KNOWLEDGE",
        about: "ABOUT OUR PLATFORM",
        aboutText: "A global platform dedicated to learning, research, cultural preservation, spirituality, creativity and development.",
        departments: "OUR DEPARTMENTS",
        departmentIntro: "Explore Knowledge Across Different Fields",
        education: "Education",
        history: "Ancient History",
        culture: "Rastafari Culture",
        religion: "Religious Studies",
        science: "Science & Research",
        arts: "Arts & Creativity",
        business: "Business",
        agriculture: "Agriculture",
        cannabis: "Cannabis Education",
        technology: "Technology",
        news: "News & Research",
        marketplace: "Marketplace",
        knowledge: "KNOWLEDGE IS POWER",
        join: "JOIN OUR REASON SESSION",
        contact: "CONTACT US"
    },

    ny: {
        welcome: "TAKULANDIRANI KU",
        title: "ANCIENT OF THE DAYS",
        subtitle: "RASTAFARI REASON SESSION",
        intro: "Malo ophunzirira padziko lonse okhudza nzeru, maphunziro, mbiri, chipembedzo, sayansi, zaluso, chikhalidwe ndi chitukuko cha anthu.",
        explore: "ONANI CHIDZIWITSO",
        about: "ZA PLATFORM YATHU",
        aboutText: "Malo ophunzirira, kufufuza, kusunga chikhalidwe, uzimu, luso ndi chitukuko.",
        departments: "MA DEPARTMENT ATHU",
        departmentIntro: "Phunzirani zinthu zosiyanasiyana",
        education: "Maphunziro",
        history: "Mbiri Yakale",
        culture: "Chikhalidwe cha Rastafari",
        religion: "Maphunziro a Zipembedzo",
        science: "Sayansi ndi Kafukufuku",
        arts: "Zaluso ndi Luso Lopanga",
        business: "Mabizinesi",
        agriculture: "Zaulimi",
        cannabis: "Maphunziro a Cannabis",
        technology: "Tekinoloje",
        news: "Nkhani ndi Kafukufuku",
        marketplace: "Msika",
        knowledge: "CHIDZIWITSO NDI MPHAMVU",
        join: "LOWANI MU REASON SESSION",
        contact: "TILUMIKIZENI"
    },

    sw: {
        welcome: "KARIBU",
        title: "ANCIENT OF THE DAYS",
        subtitle: "RASTAFARI REASON SESSION",
        intro: "Jukwaa la kimataifa la maarifa, elimu, historia, dini, sayansi, sanaa, utamaduni na maendeleo ya jamii.",
        explore: "GUNDUA MAARIFA",
        about: "KUHUSU JUKWAA LETU",
        aboutText: "Jukwaa la kujifunza, utafiti, kuhifadhi utamaduni, ubunifu na maendeleo.",
        departments: "IDARA ZETU",
        departmentIntro: "Gundua maarifa katika nyanja mbalimbali",
        education: "Elimu",
        history: "Historia ya Kale",
        culture: "Utamaduni wa Rastafari",
        religion: "Masomo ya Dini",
        science: "Sayansi na Utafiti",
        arts: "Sanaa na Ubunifu",
        business: "Biashara",
        agriculture: "Kilimo",
        cannabis: "Elimu ya Bangi",
        technology: "Teknolojia",
        news: "Habari na Utafiti",
        marketplace: "Soko",
        knowledge: "MAARIFA NI NGUVU",
        join: "JIUNGE NA REASON SESSION",
        contact: "WASILIANA NASI"
    },

    fr: {
        welcome: "BIENVENUE À",
        title: "ANCIENT OF THE DAYS",
        subtitle: "RASTAFARI REASON SESSION",
        intro: "Une plateforme mondiale de connaissances, d'éducation, d'histoire, de religion, de science, d'art et de culture.",
        explore: "EXPLORER LES CONNAISSANCES",
        about: "À PROPOS DE NOTRE PLATEFORME",
        aboutText: "Une plateforme consacrée à l'apprentissage, à la recherche, à la culture et au développement.",
        departments: "NOS DÉPARTEMENTS",
        departmentIntro: "Explorez les connaissances dans différents domaines",
        education: "Éducation",
        history: "Histoire ancienne",
        culture: "Culture Rastafari",
        religion: "Études religieuses",
        science: "Science et recherche",
        arts: "Arts et créativité",
        business: "Affaires",
        agriculture: "Agriculture",
        cannabis: "Éducation sur le cannabis",
        technology: "Technologie",
        news: "Actualités et recherche",
        marketplace: "Marché",
        knowledge: "LE SAVOIR EST UNE FORCE",
        join: "REJOIGNEZ NOTRE REASON SESSION",
        contact: "CONTACTEZ-NOUS"
    },

    es: {
        welcome: "BIENVENIDO A",
        title: "ANCIENT OF THE DAYS",
        subtitle: "RASTAFARI REASON SESSION",
        intro: "Una plataforma global de conocimiento, educación, historia, ciencia, arte y cultura.",
        explore: "EXPLORAR EL CONOCIMIENTO",
        about: "SOBRE NUESTRA PLATAFORMA",
        aboutText: "Una plataforma dedicada al aprendizaje, la investigación, la cultura y el desarrollo.",
        departments: "NUESTROS DEPARTAMENTOS",
        departmentIntro: "Explora conocimientos en diferentes campos",
        education: "Educación",
        history: "Historia Antigua",
        culture: "Cultura Rastafari",
        religion: "Estudios Religiosos",
        science: "Ciencia e Investigación",
        arts: "Arte y Creatividad",
        business: "Negocios",
        agriculture: "Agricultura",
        cannabis: "Educación sobre Cannabis",
        technology: "Tecnología",
        news: "Noticias e Investigación",
        marketplace: "Mercado",
        knowledge: "EL CONOCIMIENTO ES PODER",
        join: "ÚNETE A NUESTRA SESIÓN",
        contact: "CONTÁCTANOS"
    },

    pt: {
        welcome: "BEM-VINDO A",
        title: "ANCIENT OF THE DAYS",
        subtitle: "RASTAFARI REASON SESSION",
        intro: "Uma plataforma global de conhecimento, educação, história, ciência, arte e cultura.",
        explore: "EXPLORAR CONHECIMENTO",
        about: "SOBRE A NOSSA PLATAFORMA",
        aboutText: "Uma plataforma dedicada à aprendizagem, pesquisa, cultura e desenvolvimento.",
        departments: "OS NOSSOS DEPARTAMENTOS",
        departmentIntro: "Explore conhecimentos em diferentes áreas",
        education: "Educação",
        history: "História Antiga",
        culture: "Cultura Rastafari",
        religion: "Estudos Religiosos",
        science: "Ciência e Pesquisa",
        arts: "Artes e Criatividade",
        business: "Negócios",
        agriculture: "Agricultura",
        cannabis: "Educação sobre Cannabis",
        technology: "Tecnologia",
        news: "Notícias e Pesquisa",
        marketplace: "Mercado",
        knowledge: "CONHECIMENTO É PODER",
        join: "JUNTE-SE À NOSSA SESSÃO",
        contact: "CONTACTE-NOS"
    },

    de: {
        welcome: "WILLKOMMEN BEI",
        title: "ANCIENT OF THE DAYS",
        subtitle: "RASTAFARI REASON SESSION",
        intro: "Eine globale Plattform für Wissen, Bildung, Geschichte, Wissenschaft, Kunst und Kultur.",
        explore: "WISSEN ENTDECKEN",
        about: "ÜBER UNSERE PLATTFORM",
        aboutText: "Eine Plattform für Lernen, Forschung, kulturelle Bewahrung und Entwicklung.",
        departments: "UNSERE BEREICHE",
        departmentIntro: "Entdecken Sie Wissen aus verschiedenen Bereichen",
        education: "Bildung",
        history: "Alte Geschichte",
        culture: "Rastafari-Kultur",
        religion: "Religionswissenschaft",
        science: "Wissenschaft und Forschung",
        arts: "Kunst und Kreativität",
        business: "Wirtschaft",
        agriculture: "Landwirtschaft",
        cannabis: "Cannabis-Bildung",
        technology: "Technologie",
        news: "Nachrichten und Forschung",
        marketplace: "Marktplatz",
        knowledge: "WISSEN IST MACHT",
        join: "WERDEN SIE TEIL UNSERER SESSION",
        contact: "KONTAKT"
    },

    it: {
        welcome: "BENVENUTI A",
        title: "ANCIENT OF THE DAYS",
        subtitle: "RASTAFARI REASON SESSION",
        intro: "Una piattaforma globale di conoscenza, istruzione, storia, scienza, arte e cultura.",
        explore: "ESPLORA LA CONOSCENZA",
        about: "LA NOSTRA PIATTAFORMA",
        aboutText: "Una piattaforma dedicata all'apprendimento, alla ricerca, alla cultura e allo sviluppo.",
        departments: "I NOSTRI DIPARTIMENTI",
        departmentIntro: "Esplora la conoscenza in diversi campi",
        education: "Istruzione",
        history: "Storia Antica",
        culture: "Cultura Rastafari",
        religion: "Studi Religiosi",
        science: "Scienza e Ricerca",
        arts: "Arte e Creatività",
        business: "Affari",
        agriculture: "Agricoltura",
        cannabis: "Educazione sulla Cannabis",
        technology: "Tecnologia",
        news: "Notizie e Ricerca",
        marketplace: "Mercato",
        knowledge: "LA CONOSCENZA È POTERE",
        join: "UNISCITI ALLA NOSTRA SESSIONE",
        contact: "CONTATTACI"
    },

    zh: {
        welcome: "欢迎来到",
        title: "ANCIENT OF THE DAYS",
        subtitle: "RASTAFARI REASON SESSION",
        intro: "一个涵盖知识、教育、历史、科学、艺术和文化的全球平台。",
        explore: "探索知识",
        about: "关于我们的平台",
        aboutText: "一个致力于学习、研究、文化保护和发展的平台。",
        departments: "我们的部门",
        departmentIntro: "探索不同领域的知识",
        education: "教育",
        history: "古代历史",
        culture: "拉斯塔法里文化",
        religion: "宗教研究",
        science: "科学与研究",
        arts: "艺术与创意",
        business: "商业",
        agriculture: "农业",
        cannabis: "大麻教育",
        technology: "科技",
        news: "新闻与研究",
        marketplace: "市场",
        knowledge: "知识就是力量",
        join: "加入我们的交流活动",
        contact: "联系我们"
    },

    ja: {
        welcome: "ようこそ",
        title: "ANCIENT OF THE DAYS",
        subtitle: "RASTAFARI REASON SESSION",
        intro: "知識、教育、歴史、科学、芸術、文化を学ぶためのグローバルなプラットフォームです。",
        explore: "知識を探求する",
        about: "私たちのプラットフォームについて",
        aboutText: "学習、研究、文化の保存、発展に取り組むプラットフォームです。",
        departments: "私たちの部門",
        departmentIntro: "さまざまな分野の知識を探求しましょう",
        education: "教育",
        history: "古代史",
        culture: "ラスタファリ文化",
        religion: "宗教学",
        science: "科学と研究",
        arts: "芸術と創造性",
        business: "ビジネス",
        agriculture: "農業",
        cannabis: "大麻教育",
        technology: "テクノロジー",
        news: "ニュースと研究",
        marketplace: "マーケットプレイス",
        knowledge: "知識は力なり",
        join: "私たちのセッションに参加する",
        contact: "お問い合わせ"
    },

    hi: {
        welcome: "स्वागत है",
        title: "ANCIENT OF THE DAYS",
        subtitle: "RASTAFARI REASON SESSION",
        intro: "ज्ञान, शिक्षा, इतिहास, विज्ञान, कला और संस्कृति के लिए एक वैश्विक मंच।",
        explore: "ज्ञान का अन्वेषण करें",
        about: "हमारे मंच के बारे में",
        aboutText: "सीखने, अनुसंधान, संस्कृति संरक्षण और विकास के लिए समर्पित मंच।",
        departments: "हमारे विभाग",
        departmentIntro: "विभिन्न क्षेत्रों में ज्ञान का अन्वेषण करें",
        education: "शिक्षा",
        history: "प्राचीन इतिहास",
        culture: "रस्ताफ़ारी संस्कृति",
        religion: "धार्मिक अध्ययन",
        science: "विज्ञान और अनुसंधान",
        arts: "कला और रचनात्मकता",
        business: "व्यवसाय",
        agriculture: "कृषि",
        cannabis: "कैनबिस शिक्षा",
        technology: "प्रौद्योगिकी",
        news: "समाचार और अनुसंधान",
        marketplace: "बाज़ार",
        knowledge: "ज्ञान ही शक्ति है",
        join: "हमारे सत्र में शामिल हों",
        contact: "संपर्क करें"
    },

    ar: {
        welcome: "مرحباً بكم في",
        title: "ANCIENT OF THE DAYS",
        subtitle: "RASTAFARI REASON SESSION",
        intro: "منصة عالمية للمعرفة والتعليم والتاريخ والعلوم والفنون والثقافة.",
        explore: "اكتشف المعرفة",
        about: "عن منصتنا",
        aboutText: "منصة مخصصة للتعلم والبحث والحفاظ على الثقافة والتنمية.",
        departments: "أقسامنا",
        departmentIntro: "اكتشف المعرفة في مجالات مختلفة",
        education: "التعليم",
        history: "التاريخ القديم",
        culture: "ثقافة الراستافاري",
        religion: "الدراسات الدينية",
        science: "العلوم والبحث",
        arts: "الفنون والإبداع",
        business: "الأعمال",
        agriculture: "الزراعة",
        cannabis: "التثقيف حول القنب",
        technology: "التكنولوجيا",
        news: "الأخبار والبحث",
        marketplace: "السوق",
        knowledge: "المعرفة قوة",
        join: "انضم إلى جلسة الحوار",
        contact: "اتصل بنا"
    },

    he: {
        welcome: "ברוכים הבאים אל",
        title: "ANCIENT OF THE DAYS",
        subtitle: "RASTAFARI REASON SESSION",
        intro: "פלטפורמה עולמית לידע, חינוך, היסטוריה, מדע, אמנות ותרבות.",
        explore: "גלו ידע",
        about: "על הפלטפורמה שלנו",
        aboutText: "פלטפורמה המוקדשת ללמידה, מחקר, שימור תרבות ופיתוח.",
        departments: "המחלקות שלנו",
        departmentIntro: "גלו ידע בתחומים שונים",
        education: "חינוך",
        history: "היסטוריה עתיקה",
        culture: "תרבות ראסטפארי",
        religion: "לימודי דת",
        science: "מדע ומחקר",
        arts: "אמנות ויצירתיות",
        business: "עסקים",
        agriculture: "חקלאות",
        cannabis: "חינוך בנושא קנאביס",
        technology: "טכנולוגיה",
        news: "חדשות ומחקר",
        marketplace: "שוק",
        knowledge: "ידע הוא כוח",
        join: "הצטרפו למפגש שלנו",
        contact: "צרו קשר"
    },

    am: {
        welcome: "እንኳን ወደ በደህና መጡ",
        title: "ANCIENT OF THE DAYS",
        subtitle: "RASTAFARI REASON SESSION",
        intro: "ለእውቀት፣ ለትምህርት፣ ለታሪክ፣ ለሳይንስ፣ ለሥነ ጥበብ እና ለባህል ዓለም አቀፍ መድረክ።",
        explore: "እውቀትን ያስሱ",
        about: "ስለ መድረካችን",
        aboutText: "ለመማር፣ ለምርምር፣ ለባህል ጥበቃ እና ለልማት የተዘጋጀ መድረክ።",
        departments: "የእኛ ክፍሎች",
        departmentIntro: "በተለያዩ ዘርፎች እውቀትን ያስሱ",
        education: "ትምህርት",
        history: "ጥንታዊ ታሪክ",
        culture: "የራስታፋሪ ባህል",
        religion: "የሃይማኖት ጥናት",
        science: "ሳይንስ እና ምርምር",
        arts: "ሥነ ጥበብ እና ፈጠራ",
        business: "ንግድ",
        agriculture: "ግብርና",
        cannabis: "የካናቢስ ትምህርት",
        technology: "ቴክኖሎጂ",
        news: "ዜና እና ምርምር",
        marketplace: "ገበያ",
        knowledge: "እውቀት ኃይል ነው",
        join: "ውይይታችንን ይቀላቀሉ",
        contact: "ያግኙን"
    },

    yo: {
        welcome: "Ẹ KÁÀBỌ SÍ",
        title: "ANCIENT OF THE DAYS",
        subtitle: "RASTAFARI REASON SESSION",
        intro: "Pẹpẹ agbaye fun ìmọ̀, ẹ̀kọ́, ìtàn, ìmọ̀ sáyẹ́ǹsì, iṣẹ́ ọnà àti àṣà.",
        explore: "ṢÀWÁRÍ ÌMỌ̀",
        about: "Nípa Pẹpẹ Wa",
        aboutText: "Pẹpẹ fún ẹ̀kọ́, ìwádìí, ìtọ́jú àṣà àti ìdàgbàsókè.",
        departments: "Àwọn Ẹ̀KA Wa",
        departmentIntro: "Ṣàwárí ìmọ̀ ní onírúurú ẹ̀ka",
        education: "Ẹ̀kọ́",
        history: "Ìtàn Àtijọ́",
        culture: "Àṣà Rastafari",
        religion: "Ìkẹ́kọ̀ọ́ Ẹ̀sìn",
        science: "Sáyẹ́ǹsì àti Ìwádìí",
        arts: "Iṣẹ́ Ọnà àti Ìṣẹ̀dá",
        business: "Iṣòwò",
        agriculture: "Ogbin",
        cannabis: "Ẹ̀kọ́ Cannabis",
        technology: "Ìmọ̀ Ẹ̀rọ",
        news: "Ìròyìn àti Ìwádìí",
        marketplace: "Ọjà",
        knowledge: "ÌMỌ̀ NI AGBÁRA",
        join: "DARAPỌ̀ MỌ́ ÌJỌKÒÓ WA",
        contact: "KÀN SÍ WA"
    },

    zu: {
        welcome: "SIYANAMUKELA KU",
        title: "ANCIENT OF THE DAYS",
        subtitle: "RASTAFARI REASON SESSION",
        intro: "Inkundla yomhlaba wonke yolwazi, imfundo, umlando, isayensi, ubuciko namasiko.",
        explore: "HLOLA ULWAZI",
        about: "MAYELANA NENKUNDLA YETHU",
        aboutText: "Inkundla ezinikele ekufundeni, ocwaningweni, ekugcinweni kwamasiko nasekuthuthukisweni.",
        departments: "IMINYANGO YETHU",
        departmentIntro: "Hlola ulwazi emikhakheni ehlukahlukene",
        education: "Imfundo",
        history: "Umlando Wasendulo",
        culture: "Isiko LamaRastafari",
        religion: "Izifundo Zezenkolo",
        science: "Isayensi Nocwaningo",
        arts: "Ubuciko Nokusungula",
        business: "Ibhizinisi",
        agriculture: "Ezolimo",
        cannabis: "Imfundo NgeCannabis",
        technology: "Ubuchwepheshe",
        news: "Izindaba Nocwaningo",
        marketplace: "Imakethe",
        knowledge: "ULWAZI LUNGAMANDLA",
        join: "JOYINA UMHLANGANO WETHU",
        contact: "XHUMANA NATHI"
    },

    xh: {
        welcome: "WAMKELEKILE KU",
        title: "ANCIENT OF THE DAYS",
        subtitle: "RASTAFARI REASON SESSION",
        intro: "Iqonga lehlabathi lolwazi, imfundo, imbali, inzululwazi, ubugcisa nenkcubeko.",
        explore: "HLOLA ULWAZI",
        about: "MALUNGA NEQONGA LETHU",
        aboutText: "Iqonga elizinikele ekufundeni, kuphando, ekugcinweni kwenkcubeko nakuphuhliso.",
        departments: "AMASEBE ETHU",
        departmentIntro: "Hlola ulwazi kwiinkalo ezahlukeneyo",
        education: "Imfundo",
        history: "Imbali Yamandulo",
        culture: "Inkcubeko yeRastafari",
        religion: "Izifundo Zezenkolo",
        science: "Inzululwazi noPhando",
        arts: "Ubugcisa noYilo",
        business: "Amashishini",
        agriculture: "Ezolimo",
        cannabis: "Imfundo ngeCannabis",
        technology: "Itekhnoloji",
        news: "Iindaba noPhando",
        marketplace: "Imarike",
        knowledge: "ULWAZI NGAMANDLA",
        join: "JOYINA INGXOXO YETHU",
        contact: "QHAGAMSHELANA NATHI"
    },

    sn: {
        welcome: "MAKUGAMUCHIRWE KUNA",
        title: "ANCIENT OF THE DAYS",
        subtitle: "RASTAFARI REASON SESSION",
        intro: "Nzvimbo yepasi rose yeruzivo, dzidzo, nhoroondo, sainzi, hunyanzvi netsika.",
        explore: "ONGORORA RUZIVO",
        about: "NEZVE NZVIMBO YEDU",
        aboutText: "Nzvimbo yekudzidza, kutsvakurudza, kuchengetedza tsika nekusimudzira.",
        departments: "MADHIPATIMENTI EDU",
        departmentIntro: "Ongorora ruzivo munzvimbo dzakasiyana",
        education: "Dzidzo",
        history: "Nhoroondo Yekare",
        culture: "Tsika dzeRastafari",
        religion: "Zvidzidzo zveChitendero",
        science: "Sainzi neTsvakurudzo",
        arts: "Unyanzvi neKusika",
        business: "Bhizinesi",
        agriculture: "Zvekurima",
        cannabis: "Dzidzo yeCannabis",
        technology: "Tekinoroji",
        news: "Nhau neTsvakurudzo",
        marketplace: "Musika",
        knowledge: "RUZIVO ISIMBA",
        join: "BATANAI NESU",
        contact: "TAURAI NESU"
    },

    rw: {
        welcome: "MURAKAZA NEZA KURI",
        title: "ANCIENT OF THE DAYS",
        subtitle: "RASTAFARI REASON SESSION",
        intro: "Urubuga mpuzamahanga rw'ubumenyi, uburezi, amateka, siyansi, ubuhanzi n'umuco.",
        explore: "SHAKISHA UBUMENYI",
        about: "IBYEREKEYE URUBUGA RWACU",
        aboutText: "Urubuga rugamije kwiga, ubushakashatsi, kubungabunga umuco n'iterambere.",
        departments: "AMASHAMI YACU",
        departmentIntro: "Shakisha ubumenyi mu nzego zitandukanye",
        education: "Uburezi",
        history: "Amateka ya Kera",
        culture: "Umuco wa Rastafari",
        religion: "Inyigisho z'Idini",
        science: "Siyansi n'Ubushakashatsi",
        arts: "Ubuhanzi no Guhanga",
        business: "Ubucuruzi",
        agriculture: "Ubuhinzi",
        cannabis: "Uburezi kuri Cannabis",
        technology: "Ikoranabuhanga",
        news: "Amakuru n'Ubushakashatsi",
        marketplace: "Isoko",
        knowledge: "UBUMENYI NI IMBARAGA",
        join: "TWIFATANYE MURI IYI SESIYO",
        contact: "TWANDIKIRE"
    },

    lg: {
        welcome: "TUKWANIRIZA KU",
        title: "ANCIENT OF THE DAYS",
        subtitle: "RASTAFARI REASON SESSION",
        intro: "Omukutu ogw'ensi yonna ogw'eby knowledge, ebyenjigiriza, ebyafaayo, sayansi, eby'emikono n'obuwangwa.",
        explore: "NOONYA AMAGEZI",
        about: "EBIFA KU MUKUTU GWAFFE",
        aboutText: "Omukutu ogw'okuyiga, okunoonyereza, okukuuma obuwangwa n'enkulaakulana.",
        departments: "EBITONGOLE BYAFFE",
        departmentIntro: "Noonya amagezi mu bintu eby'enjawulo",
        education: "Ebyenjigiriza",
        history: "Ebyafaayo eby'edda",
        culture: "Obuwangwa bwa Rastafari",
        religion: "Okusoma Eddiini",
        science: "Sayansi n'Okunoonyereza",
        arts: "Eby'emikono n'Obuyiiya",
        business: "Bizineensi",
        agriculture: "Obulimi",
        cannabis: "Okusomesa ku Cannabis",
        technology: "Tekinologiya",
        news: "Amawulire n'Okunoonyereza",
        marketplace: "Akataale",
        knowledge: "AMAGEZI GE MAANYI",
        join: "WEGATTE KU KIBIINA KYAFFE",
        contact: "TUKWATEKO"
    }

};


/* =====================================================
   2. CHANGE WEBSITE LANGUAGE
===================================================== */

function changeLanguage(language) {

    const words = translations[language] || translations.en;

    const selectors = {
        welcome: ".hero-content h2",
        title: ".hero-content h1",
        subtitle: ".hero-content h3",
        intro: ".hero-content p",
        explore: ".hero-btn",
        about: ".about h2",
        aboutText: ".about p",
        departments: ".departments h2",
        departmentIntro: ".departments > p",
        knowledge: ".knowledge h2",
        join: ".contact h2",
        contact: ".contact a"
    };

    for (const key in selectors) {

        const element = document.querySelector(selectors[key]);

        if (element && words[key]) {
            element.textContent = words[key];
        }
    }

    const cardKeys = [
        "education", "history", "culture", "religion",
        "science", "arts", "business", "agriculture",
        "cannabis", "technology", "news", "marketplace"
    ];

    document.querySelectorAll(".card h3").forEach((card, index) => {

        const key = cardKeys[index];

        if (key && words[key]) {
            card.textContent = words[key];
        }
    });

    document.documentElement.lang =
        translations[language] ? language : "en";

    document.documentElement.dir =
        ["ar", "he"].includes(language) ? "rtl" : "ltr";

    try {
        localStorage.setItem("ancientLanguage", language);
    } catch (error) {
        console.warn("Language preference could not be saved.");
    }
}


/* =====================================================
   3. LANGUAGE SELECTOR
===================================================== */

const languageSelect = document.getElementById("languageSelect");

if (languageSelect) {

    let savedLanguage = "en";

    try {
        savedLanguage =
            localStorage.getItem("ancientLanguage") || "en";
    } catch (error) {
        console.warn("Saved language could not be accessed.");
    }

    if (!translations[savedLanguage]) {
        savedLanguage = "en";
    }

    languageSelect.value = savedLanguage;

    changeLanguage(savedLanguage);

    languageSelect.addEventListener("change", function () {
        changeLanguage(this.value);
    });
}


/* =====================================================
   4. AUTOMATIC COPYRIGHT YEAR
===================================================== */

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


/* =====================================================
   5. MOBILE NAVIGATION
===================================================== */

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", function () {

        navbar.classList.toggle("active");

        const isOpen = navbar.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    navbar.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", function () {

            navbar.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    document.addEventListener("click", function (event) {

        const insideMenu = navbar.contains(event.target);
        const clickedButton = menuToggle.contains(event.target);

        if (!insideMenu && !clickedButton) {

            navbar.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
        }
    });

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            navbar.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
        }
    });
}


/* =====================================================
   6. LOGIN AND REGISTER MODALS
===================================================== */

const loginModal = document.getElementById("loginModal");
const registerModal = document.getElementById("registerModal");

const loginOpen = document.getElementById("loginOpen");
const registerOpen = document.getElementById("registerOpen");

function openModal(modal) {

    if (modal) {
        modal.style.display = "flex";
    }
}

function closeModal(modal) {

    if (modal) {
        modal.style.display = "none";
    }
}

if (loginOpen) {

    loginOpen.addEventListener("click", function () {
        openModal(loginModal);
    });
}

if (registerOpen) {

    registerOpen.addEventListener("click", function () {
        openModal(registerModal);
    });
}

document.querySelectorAll("[data-close]").forEach(button => {

    button.addEventListener("click", function () {

        const modalId = this.getAttribute("data-close");

        closeModal(document.getElementById(modalId));
    });
});

if (loginModal) {

    loginModal.addEventListener("click", function (event) {

        if (event.target === loginModal) {
            closeModal(loginModal);
        }
    });
}

if (registerModal) {

    registerModal.addEventListener("click", function (event) {

        if (event.target === registerModal) {
            closeModal(registerModal);
        }
    });
}

const switchToRegister =
    document.getElementById("switchToRegister");

if (switchToRegister) {

    switchToRegister.addEventListener("click", function () {

        closeModal(loginModal);

        openModal(registerModal);
    });
}


/* =====================================================
   7. LOGIN FORM
===================================================== */

/*
   This is currently a front-end demonstration.
   Real login needs PHP, MySQL and secure server sessions.
*/

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const message =
            document.getElementById("loginMessage");

        if (message) {

            message.textContent =
                "Login will be activated after PHP backend connection.";
        }
    });
}


/* =====================================================
   8. REGISTER FORM
===================================================== */

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const message =
            document.getElementById("registerMessage");

        const password =
            document.getElementById("registerPassword");

        const confirmPassword =
            document.getElementById("confirmPassword");

        if (password && confirmPassword &&
            password.value !== confirmPassword.value) {

            if (message) {
                message.textContent = "Passwords do not match.";
            }

            return;
        }

        if (message) {

            message.textContent =
                "Registration will be activated after PHP and MySQL connection.";
        }
    });
}


/* =====================================================
   9. GLOBAL ARTICLE SEARCH
===================================================== */

const articleSearchForm =
    document.getElementById("articleSearchForm");

const articleSearch =
    document.getElementById("articleSearch");

const articleResults =
    document.getElementById("articleResults");


if (articleSearchForm && articleSearch && articleResults) {

    articleSearchForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const query = articleSearch.value.trim();

        if (!query) {

            articleResults.textContent =
                "Please enter a topic to search.";

            return;
        }

        articleResults.textContent = "Searching articles...";

        try {

            const apiURL =
                "https://en.wikipedia.org/w/api.php" +
                "?action=query" +
                "&generator=search" +
                "&gsrsearch=" + encodeURIComponent(query) +
                "&gsrlimit=10" +
                "&prop=extracts" +
                "&exintro=1" +
                "&explaintext=1" +
                "&format=json" +
                "&origin=*";

            const response = await fetch(apiURL);

            if (!response.ok) {
                throw new Error("Search request failed.");
            }

            const data = await response.json();

            const pages = data.query && data.query.pages;

            articleResults.innerHTML = "";

            if (!pages) {

                articleResults.textContent =
                    "No articles found. Try another search.";

                return;
            }

            Object.values(pages).forEach(article => {

                const card = document.createElement("article");

                card.className = "article-card";

                const heading = document.createElement("h3");

                heading.textContent = article.title;

                const description = document.createElement("p");

                description.textContent =
                    article.extract || "No description available.";

                const link = document.createElement("a");

                link.textContent = "Read article";

                link.href =
                    "https://en.wikipedia.org/?curid=" + article.pageid;

                link.target = "_blank";

                link.rel = "noopener noreferrer";

                const saveButton = document.createElement("button");

                saveButton.type = "button";

                saveButton.textContent = "Save Article";

                saveButton.addEventListener("click", function () {

                    saveArticle({
                        title: article.title,
                        url: link.href
                    });
                });

                card.append(
                    heading,
                    description,
                    link,
                    saveButton
                );

                articleResults.appendChild(card);
            });

        } catch (error) {

            articleResults.textContent =
                "Unable to search. Check your internet connection and try again.";

            console.error("Article search error:", error);
        }
    });
}


/* =====================================================
   10. SAVE ARTICLES
===================================================== */

function saveArticle(article) {

    let saved = [];

    try {

        saved = JSON.parse(
            localStorage.getItem("ancientSavedArticles") || "[]"
        );

    } catch (error) {

        saved = [];
    }

    const alreadySaved =
        saved.some(item => item.url === article.url);

    if (alreadySaved) {

        alert("This article is already saved.");

        return;
    }

    saved.push(article);

    try {

        localStorage.setItem(
            "ancientSavedArticles",
            JSON.stringify(saved)
        );

        displaySavedArticles();

        alert("Article saved successfully!");

    } catch (error) {

        alert("Unable to save article on this device.");
    }
}


/* =====================================================
   11. DISPLAY SAVED ARTICLES
===================================================== */

function displaySavedArticles() {

    const savedArticleList =
        document.getElementById("savedArticleList");

    if (!savedArticleList) return;

    savedArticleList.innerHTML = "";

    let saved = [];

    try {

        saved = JSON.parse(
            localStorage.getItem("ancientSavedArticles") || "[]"
        );

    } catch (error) {

        saved = [];
    }

    if (saved.length === 0) {

        savedArticleList.textContent =
            "No saved articles yet.";

        return;
    }

    saved.forEach((article, index) => {

        const item = document.createElement("div");

        item.className = "saved-article-item";

        const link = document.createElement("a");

        link.textContent = article.title;

        link.href = article.url;

        link.target = "_blank";

        link.rel = "noopener noreferrer";

        const removeButton = document.createElement("button");

        removeButton.type = "button";

        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", function () {

            saved.splice(index, 1);

            try {

                localStorage.setItem(
                    "ancientSavedArticles",
                    JSON.stringify(saved)
                );

                displaySavedArticles();

            } catch (error) {

                alert("Unable to update saved articles.");
            }
        });

        item.append(link, removeButton);

        savedArticleList.appendChild(item);
    });
}


/* =====================================================
   12. LOAD SAVED ARTICLES
===================================================== */

displaySavedArticles();


/* =====================================================
   13. WEBSITE LOADED MESSAGE
===================================================== */

console.log(
    "ANCIENT OF THE DAYS WEBSITE LOADED SUCCESSFULLY!"
);

console.log(
    "20-language system ready."
);

console.log(
    "Login, Register and Article Search interfaces ready."
);
