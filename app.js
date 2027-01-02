const SUBJECTS = [
  "Барлық пән",
  "Бастауыш сынып",
  "Әлеуметтік педагог",
  "Көмек және әлеуметтік қолдау",
  "Психологиялық-педагогикалық қолдау",
  "Құқықбұзушылықтың алдын алу",
  "Мектепішілік есеп",
  "Қазақ тілі мен әдебиеті",
  "Орыс тілі мен әдебиеті",
  "Ағылшын тілі",
  "Математика",
  "Алгебра және геометрия",
  "Қазақстан тарихы",
  "Дүниежүзі тарихы",
  "География",
  "Биология",
  "Физика",
  "Химия",
  "Информатика",
  "Жаратылыстану",
  "Көркем еңбек",
  "Музыка",
  "Дене шынықтыру",
  "Қоғам және құқық",
  "Мектепке дейінгі тәрбие",
  "Педагогика және тәрбие"
];

const AUDIENCES = ["Барлық сынып", "Мектепке дейінгі топ", "1-4 сынып", "5-6 сынып", "7-9 сынып", "10-11 сынып", "Мұғалімдер"];

const DETAIL_MATERIAL_IDS = new Set([
  "sample-primary",
  "sample-kazakh",
  "sample-kazlit",
  "sample-russian",
  "sample-english",
  "sample-math",
  "sample-algebra",
  "sample-kzhistory",
  "sample-worldhistory",
  "sample-geography",
  "sample-biology",
  "sample-physics",
  "sample-chemistry",
  "sample-computer",
  "sample-nature",
  "sample-art",
  "sample-music",
  "sample-pe",
  "sample-preschool",
  "sample-teacher",
  "social-annual-plan",
  "social-monthly-plan",
  "social-passport",
  "social-class-passport",
  "social-large-family",
  "social-incomplete-family",
  "social-low-income",
  "social-legal-prevention",
  "social-internal-register",
  "social-home-visit-act"
]);

const SAMPLE_MATERIALS = [
  { id: "pdf-music", title: "Музыка пәні бойынша оқу-әдістемелік материалдар", subject: "Музыка", audience: "Барлық сынып", price: 2500, format: "PDF", description: "Музыка пәніне арналған бағдарламалық және әдістемелік материалдар жинағы.", type: "PDF жинағы" },
  { id: "pdf-mathematics", title: "Математика пәні бойынша оқу-әдістемелік материалдар", subject: "Математика", audience: "Барлық сынып", price: 2500, format: "PDF", description: "Математика пәніне арналған оқыту және практикалық материалдар жинағы.", type: "PDF жинағы" },
  { id: "pdf-kazakhstan-history", title: "Қазақстан тарихы пәні бойынша материалдар", subject: "Қазақстан тарихы", audience: "Барлық сынып", price: 2500, format: "PDF", description: "Қазақстан тарихы пәніне арналған сабақ және әдістемелік материалдар.", type: "PDF жинағы" },
  { id: "pdf-kazakh-language", title: "Қазақ тілінде оқытылмайтын сыныптарға қазақ тілі", subject: "Қазақ тілі мен әдебиеті", audience: "Барлық сынып", price: 2500, format: "PDF", description: "Қазақ тілінде оқытылмайтын сыныптар үшін қазақ тілін оқыту материалдары.", type: "PDF жинағы" },
  { id: "pdf-vocational-labor", title: "Кәсіптік еңбекке баулу материалдары", subject: "Көркем еңбек", audience: "Барлық сынып", price: 2500, format: "PDF", description: "Кәсіптік еңбекке баулу пәніне арналған оқу және практикалық материалдар.", type: "PDF жинағы" },
  { id: "pdf-informatics", title: "Информатика пәні бойынша материалдар", subject: "Информатика", audience: "Барлық сынып", price: 2500, format: "PDF", description: "Информатика пәніне арналған практикалық және әдістемелік материалдар.", type: "PDF жинағы" },
  { id: "pdf-natural-science", title: "Жаратылыстану пәні бойынша материалдар", subject: "Жаратылыстану", audience: "Барлық сынып", price: 2500, format: "PDF", description: "Жаратылыстану пәніне арналған бақылау, тәжірибе және оқу материалдары.", type: "PDF жинағы" },
  { id: "pdf-general-labor", title: "Жалпы еңбекке даярлау материалдары", subject: "Көркем еңбек", audience: "Барлық сынып", price: 2500, format: "PDF", description: "Жалпы еңбекке даярлау пәніне арналған сабақ және практикалық материалдар.", type: "PDF жинағы" },
  { id: "pdf-social-daily", title: "Әлеуметтік-тұрмыстық бағдарлау материалдары", subject: "Әлеуметтік педагог", audience: "Барлық сынып", price: 2500, format: "PDF", description: "Әлеуметтік-тұрмыстық бағдарлау пәніне арналған оқу және дамыту материалдары.", type: "PDF жинағы" },
  { id: "pdf-geography", title: "География пәні бойынша материалдар", subject: "География", audience: "Барлық сынып", price: 2500, format: "PDF", description: "География пәніне арналған картамен жұмыс, тапсырмалар және әдістемелік материалдар.", type: "PDF жинағы" },
  { id: "pdf-fine-arts", title: "Бейнелеу өнері пәні бойынша материалдар", subject: "Көркем еңбек", audience: "Барлық сынып", price: 2500, format: "PDF", description: "Бейнелеу өнері пәніне арналған шығармашылық және практикалық тапсырмалар.", type: "PDF жинағы" },
  { id: "pdf-adapted-pe", title: "Бейімделген дене шынықтыру материалдары", subject: "Дене шынықтыру", audience: "Барлық сынып", price: 2500, format: "PDF", description: "Арнайы білім беру контекстіне бейімделген дене шынықтыру материалдары.", type: "PDF жинағы" },
  { id: "paid-oop-rule-4", title: "№4 бұйрық — Ерекше білім берудің ООП бағалау ережелері", subject: "Әлеуметтік педагог", audience: "Мұғалімдер", price: 2500, format: "PDF", description: "Жылжымалы ПМПК бағалау тәртібі, екі топтың ерекшеліктері және арнайы жағдайларды анықтау бойынша нормативтік құжат.", type: "Нормативтік құжат" },
  { id: "paid-psych-ped-support-6", title: "№6 бұйрық — Психологиялық-педагогикалық қолдау қағидалары", subject: "Әлеуметтік педагог", audience: "Мұғалімдер", price: 2500, format: "PDF", description: "Білім беру ұйымдарында психологиялық-педагогикалық қолдау процесі, күтілетін құжаттар және мамандардың міндеттері.", type: "Нормативтік құжат" },
  { id: "paid-form-7-teacher-questionnaire", title: "7-форма — Мұғалім сауалнамасы", subject: "Психологиялық-педагогикалық қолдау", audience: "Мұғалімдер", price: 2500, format: "DOCX", description: "Оқушыға психологиялық-педагогикалық қолдау сұратуға арналған мұғалім сауалнамасының үлгісі.", type: "Сауалнама үлгісі" },
  { id: "paid-form-6-parent-consent", title: "6-форма — Ата-ана келісімі", subject: "Психологиялық-педагогикалық қолдау", audience: "Мұғалімдер", price: 2500, format: "DOCX", description: "Баламен психологиялық-педагогикалық қолдау жұмысын жүргізуге ата-ананың немесе заңды өкілдің келісім үлгісі.", type: "Келісім үлгісі" },
  { id: "paid-form-5-support-program", title: "5-форма — Жеке қолдау бағдарламасы", subject: "Психологиялық-педагогикалық қолдау", audience: "Мұғалімдер", price: 2500, format: "DOCX", description: "Оқушыға арналған жеке психологиялық-педагогикалық қолдау бағдарламасының үлгісі.", type: "Бағдарлама үлгісі" },
  { id: "paid-form-4-student-profile", title: "4-форма — Оқушының жинақталған мінездемесі", subject: "Психологиялық-педагогикалық қолдау", audience: "Мұғалімдер", price: 2500, format: "DOCX", description: "Оқушы туралы мамандардың бақылауы мен бағалау нәтижелерін жинақтауға арналған мінездеме үлгісі.", type: "Мінездеме үлгісі" },
  { id: "paid-form-3g-psychologist-assessment", title: "3г-форма — Психологтың оқушыны бағалауы", subject: "Психологиялық-педагогикалық қолдау", audience: "Мұғалімдер", price: 2500, format: "DOCX", description: "Психологтың оқушыны бағалау нәтижелерін тіркеуге арналған форма үлгісі.", type: "Бағалау формасы" },
  { id: "paid-form-3v-speech-assessment", title: "3в-форма — Логопедтің оқушыны бағалауы", subject: "Психологиялық-педагогикалық қолдау", audience: "Мұғалімдер", price: 2500, format: "DOCX", description: "Логопедтің оқушыны бағалау нәтижелерін тіркеуге арналған форма үлгісі.", type: "Бағалау формасы" },
  { id: "paid-form-3a-class-teacher-profile", title: "3а-форма — Сынып жетекшісінің мінездемесі", subject: "Психологиялық-педагогикалық қолдау", audience: "Мұғалімдер", price: 2500, format: "DOCX", description: "Сынып жетекшісінің оқушыға берген педагогикалық мінездемесін толтыру үлгісі.", type: "Мінездеме үлгісі" },
  { id: "paid-form-3b-special-educator-profile", title: "3б-форма — Арнайы педагогтің мінездемесі", subject: "Психологиялық-педагогикалық қолдау", audience: "Мұғалімдер", price: 2500, format: "DOCX", description: "Арнайы педагогтің оқушыға берген мінездемесін толтыру үлгісі.", type: "Мінездеме үлгісі" },
  { id: "paid-form-2a-class-observation", title: "2а-форма — Сабақтағы бақылау хаттамасы", subject: "Психологиялық-педагогикалық қолдау", audience: "Мұғалімдер", price: 2500, format: "DOCX", description: "Оқушының сабақ үстіндегі әрекетін бақылап, нәтижесін тіркеуге арналған хаттама үлгісі.", type: "Бақылау хаттамасы" },
  { id: "paid-form-2b-class-evaluation", title: "2б-форма — Сабақтағы оқушы әрекетін бағалау", subject: "Психологиялық-педагогикалық қолдау", audience: "Мұғалімдер", price: 2500, format: "DOCX", description: "Сабақ барысында оқушының мінез-құлқы мен оқу әрекетін бағалауға арналған форма үлгісі.", type: "Бағалау формасы" },
  { id: "paid-form-1v-communication-passport", title: "1в-форма — Баланың коммуникациялық паспорты", subject: "Психологиялық-педагогикалық қолдау", audience: "Мұғалімдер", price: 2500, format: "DOCX", description: "Баланың қарым-қатынас ерекшеліктері мен коммуникация тәсілдерін сипаттауға арналған паспорт үлгісі.", type: "Паспорт үлгісі" },
  { id: "paid-oop-method-letter", title: "ООП бағалауға арналған инструктивтік-әдістемелік хат", subject: "Әлеуметтік педагог", audience: "Мұғалімдер", price: 2500, format: "PDF", description: "Ерекше білім беру қажеттіліктерін бағалау, бейімделген оқу бағдарламалары және көмек түрлері бойынша практикалық нұсқаулық.", type: "Әдістемелік хат" },
  { id: "paid-order-39", title: "№39 бұйрық — Білім құжаттары және формалар", subject: "Педагогика және тәрбие", audience: "Мұғалімдер", price: 2500, format: "PDF", description: "Білім туралы құжаттардың түрлері, бланкілер, қосымшалар және телнұсқаларды беру қағидалары.", type: "Нормативтік құжат" },
  { id: "paid-logopedic-point", title: "Логопедиялық пункт қызметін ұйымдастыру", subject: "Әлеуметтік педагог", audience: "Мұғалімдер", price: 2500, format: "PDF", description: "Логопедиялық пункттің жұмысы, қабылдау тәртібі, сабақ ұзақтығы, жоспарлар және қажетті құжатнама.", type: "Әдістемелік ұсыным" },
  { id: "paid-adapted-program", title: "Оқу бағдарламаларын бейімдеу", subject: "Педагогика және тәрбие", audience: "Мұғалімдер", price: 2500, format: "PDF", description: "Бейімделген жалпы білім беру бағдарламасы мен жеке оқу бағдарламасын құрастыру бойынша көрнекі презентация.", type: "Презентация" },
  { id: "paid-achievement-card", title: "Жетістіктер картасы үлгілері", subject: "Математика", audience: "Мұғалімдер", price: 2500, format: "DOC", description: "Математика және қазақ тілі пәндері бойынша педагогикалық диагностиканың жетістіктер картасы мысалдары.", type: "Тексеру формасы" },
  { id: "paid-rhythm-5-6", title: "Түзету ырғағы — 5-6 сыныптар", subject: "Дене шынықтыру", audience: "Мұғалімдер", price: 2500, format: "PDF", description: "Жеңіл ақыл-ой кемістігі бар оқушыларға арналған «Түзету ырғағы» пәнінің үлгілік оқу бағдарламасы.", type: "Оқу бағдарламасы" },
  { id: "paid-culture-5-9", title: "Тәртіп мәдениеті — 5-9 сыныптар", subject: "Педагогика және тәрбие", audience: "Мұғалімдер", price: 2500, format: "PDF", description: "Жеңіл ақыл-ой кемістігі бар оқушыларға арналған «Тәртіп мәдениеті» пәнінің үлгілік оқу бағдарламасы.", type: "Оқу бағдарламасы" },
  { id: "paid-cognitive-5-9", title: "Танымдық әрекеттерін түзету — 5-9 сыныптар", subject: "Педагогика және тәрбие", audience: "Мұғалімдер", price: 2500, format: "PDF", description: "Сенсорлық, кеңістіктік, зейін, жад, ойлау және қиялдық процестерді түзету бойынша үлгілік бағдарлама.", type: "Оқу бағдарламасы" },
  { id: "paid-reading-language-kaz", title: "Оқу және тіл дамыту — 5-10 сыныптар", subject: "Қазақ тілі мен әдебиеті", audience: "Мұғалімдер", price: 2500, format: "PDF", description: "Қазақ тілінде оқытылатын «Оқу және тіл дамыту» пәнінің үлгілік оқу бағдарламасы және ұзақ мерзімді жоспар.", type: "Оқу бағдарламасы" },
  { id: "paid-russian-language-5-10", title: "Русский язык — 5-10 сыныптар", subject: "Орыс тілі мен әдебиеті", audience: "Мұғалімдер", price: 2500, format: "PDF", description: "Орыс тілінде оқытылатын сыныптар үшін «Русский язык» пәнінің базалық мазмұны және оқу мақсаттары.", type: "Оқу бағдарламасы" },
  { id: "paid-society-law-8-10", title: "Қоғам және құқық — 8-10 сыныптар", subject: "Қоғам және құқық", audience: "Мұғалімдер", price: 2500, format: "PDF", description: "Құқық, отбасы құқығы, еңбек құқығы, қылмыстық, әкімшілік және азаматтық құқық бойынша үлгілік бағдарлама.", type: "Оқу бағдарламасы" },
  { id: "social-annual-plan", title: "Әлеуметтік педагогтың жылдық жұмыс жоспары", subject: "Әлеуметтік педагог", audience: "Мұғалімдер", price: 2500, format: "DOC", description: "Жыл бойына әлеуметтік жұмыс, отбасы жағдайын зерделеу және құжаттарды жүргізуге арналған дайын жоспар үлгісі.", type: "Жоспар шаблон" },
  { id: "social-monthly-plan", title: "Айлық жұмыс жоспары — тамыздан мамырға дейін", subject: "Әлеуметтік педагог", audience: "Мұғалімдер", price: 3500, format: "DOC", description: "Әр айға бөлінген іс-шаралар, орындау әдісі және жауаптыларды қамтитын айлық жоспар жиынтығы.", type: "Жоспар жиынтығы" },
  { id: "social-passport", title: "Мектептің әлеуметтік паспорты", subject: "Көмек және әлеуметтік қолдау", audience: "Мұғалімдер", price: 2500, format: "DOC", description: "Оқушылар мен отбасылардың әлеуметтік санаттары бойынша статистикалық паспорт үлгісі.", type: "Әлеуметтік паспорт" },
  { id: "social-class-passport", title: "Сыныптың әлеуметтік паспорты және оқушы картасы", subject: "Көмек және әлеуметтік қолдау", audience: "Мұғалімдер", price: 2000, format: "DOC", description: "Сынып құрамына, отбасы түріне, ата-аналардың білімі мен оқушылардың әлеуметтік жағдайына арналған кестелер.", type: "Сынып паспорты" },
  { id: "social-large-family", title: "Көп балалы отбасымен жұмыс жоспары", subject: "Көмек және әлеуметтік қолдау", audience: "Мұғалімдер", price: 1800, format: "DOC", description: "Көп балалы отбасылардың тізімін жүргізу, оқулықпен, тамақпен және үйірмелермен қамту жоспары.", type: "Жұмыс жоспары" },
  { id: "social-incomplete-family", title: "Толық емес отбасымен жұмыс жоспары", subject: "Көмек және әлеуметтік қолдау", audience: "Мұғалімдер", price: 1800, format: "DOC", description: "Толық емес отбасындағы оқушыларды қолдау, үй жағдайын тексеру және есеп беру үлгісі.", type: "Жұмыс жоспары" },
  { id: "social-low-income", title: "Аз қамтылған отбасымен жұмыс жоспары", subject: "Көмек және әлеуметтік қолдау", audience: "Мұғалімдер", price: 1800, format: "DOC", description: "Атаулы әлеуметтік көмек алатын отбасы балаларына арналған құжаттау, қамту және бақылау жоспары.", type: "Жұмыс жоспары" },
  { id: "social-legal-prevention", title: "Құқықбұзушылықтың алдын алу жоспары", subject: "Құқықбұзушылықтың алдын алу", audience: "Мұғалімдер", price: 2500, format: "DOC", description: "Бала құқығы, сынып сағаттары, кеңес беру журналы және құқықтық тәрбие іс-шараларының дайын үлгісі.", type: "Жоспар және журнал" },
  { id: "social-stepchild", title: "Өгей ата-анамен тұратын оқушылармен жұмыс пакеті", subject: "Әлеуметтік педагог", audience: "Мұғалімдер", price: 2200, format: "DOC", description: "Анықтау, кеңес беру журналына тіркеу, үй жағдайын тексеру және аяқтау анықтамасы үлгілері.", type: "Құжаттар пакеті" },
  { id: "social-internal-register", title: "Мектепішілік есепте тұрған оқушымен жұмыс жоспары", subject: "Мектепішілік есеп", audience: "Мұғалімдер", price: 1800, format: "DOC", description: "Мектепішілік бақылау есебін жүргізу, мінездеме, ҮТЖЗА және әлеуметтік қолдау пішіндері.", type: "Жоспар және анықтамалар" },
  { id: "social-home-visit-act", title: "Үй-тұрмыстық жағдайды тексеру актісі", subject: "Көмек және әлеуметтік қолдау", audience: "Мұғалімдер", price: 1500, format: "DOC", description: "Отбасының тұрғын үйі мен әлеуметтік жағдайын құпиялық талаптарын сақтай отырып ресімдеу үлгісі.", type: "Акт шаблон" },
  { id: "social-reference", title: "Әлеуметтік-педагогикалық жұмыс бойынша анықтама", subject: "Әлеуметтік педагог", audience: "Мұғалімдер", price: 1500, format: "DOC", description: "Жүргізілген бақылау, кеңес және көмек нәтижесін жинақы түрде ресімдеуге арналған анықтама.", type: "Анықтамалық үлгі" },
  { id: "sample-primary", title: "Бастауышқа арналған пәндік тапсырмалар жинағы", subject: "Бастауыш сынып", audience: "1-4 сынып", price: 0, format: "PDF + DOC", description: "Оқу сауаттылығы, есептеу, дүниетану және қалыптастырушы бағалау тапсырмалары.", type: "Тапсырмалар жинағы" },
  { id: "sample-kazakh", title: "Қазақ тілі: мәтінмен жұмыс және грамматика", subject: "Қазақ тілі мен әдебиеті", audience: "5-6 сынып", price: 0, format: "PDF + DOC", description: "Оқылым, сөз таптары, сөйлем құрау және қысқа жазылымға арналған жұмыс парақтары.", type: "Жұмыс парағы" },
  { id: "sample-kazlit", title: "Қазақ әдебиеті: кейіпкер мен шығарма талдауы", subject: "Қазақ тілі мен әдебиеті", audience: "7-9 сынып", price: 0, format: "PDF + DOC", description: "Шығарманы талдауға, дәйексөзбен дәлелдеуге және пікір жазуға арналған үлгілер.", type: "Талдау тапсырмалары" },
  { id: "sample-russian", title: "Русский язык: чтение и развитие речи", subject: "Орыс тілі мен әдебиеті", audience: "5-6 сынып", price: 0, format: "PDF + DOC", description: "Текст, словарная работа, грамматика и задания для развития связной речи.", type: "Рабочие листы" },
  { id: "sample-english", title: "English: vocabulary and speaking practice", subject: "Ағылшын тілі", audience: "5-6 сынып", price: 0, format: "PDF + DOC", description: "Тақырыптық сөздік, жұптық сөйлесу тапсырмасы және өзіндік бағалау парағы.", type: "Activity pack" },
  { id: "sample-math", title: "Математика: есептер мен логикалық тапсырмалар", subject: "Математика", audience: "5-6 сынып", price: 0, format: "PDF + DOC", description: "Қайталау есебі, мәтіндік есеп, логика және жауапты түсіндіру тапсырмалары.", type: "Есептер жинағы" },
  { id: "sample-algebra", title: "Алгебра және геометрия: тақырыптық қайталау", subject: "Алгебра және геометрия", audience: "7-9 сынып", price: 0, format: "PDF + DOC", description: "Формула қолдану, теңдеу шешу, геометриялық дәлел және өзіндік тексеру.", type: "Қайталау парағы" },
  { id: "sample-kzhistory", title: "Қазақстан тарихы: дерекпен жұмыс", subject: "Қазақстан тарихы", audience: "7-9 сынып", price: 0, format: "PDF + DOC", description: "Тарихи дерек, хронология және себеп-салдар байланысын талдауға арналған сұрақтар.", type: "Дерек талдау" },
  { id: "sample-worldhistory", title: "Дүниежүзі тарихы: уақыт сызығы және салыстыру", subject: "Дүниежүзі тарихы", audience: "10-11 сынып", price: 0, format: "PDF + DOC", description: "Оқиғаларды кезеңдеу, тарихи үдерістерді салыстыру және дәлелді жауап беру үлгісі.", type: "Тақырыптық жинақ" },
  { id: "sample-geography", title: "География: карта және деректерді түсіндіру", subject: "География", audience: "7-9 сынып", price: 0, format: "PDF + DOC", description: "Картамен жұмыс, диаграмма оқу және географиялық қорытынды жазу тапсырмалары.", type: "Практикалық жұмыс" },
  { id: "sample-biology", title: "Биология: бақылау, модельдеу және терминдер", subject: "Биология", audience: "7-9 сынып", price: 0, format: "PDF + DOC", description: "Биологиялық үдерісті модельдеу, терминдерді бекіту және бақылау нәтижесін жазу.", type: "Зертханалық жұмыс" },
  { id: "sample-physics", title: "Физика: формула, өлшем және тәжірибе", subject: "Физика", audience: "7-9 сынып", price: 0, format: "PDF + DOC", description: "Өлшем бірліктері, формуланы түрлендіру және тәжірибе нәтижесін кестелеу.", type: "Практикалық жұмыс" },
  { id: "sample-chemistry", title: "Химия: реакция теңдеулері мен қауіпсіздік", subject: "Химия", audience: "7-9 сынып", price: 0, format: "PDF + DOC", description: "Реакция теңдеулерін теңестіру, заттарды жіктеу және зертхана қауіпсіздігі.", type: "Жаттығу парағы" },
  { id: "sample-computer", title: "Информатика: алгоритм және цифрлық сауат", subject: "Информатика", audience: "5-6 сынып", price: 0, format: "PDF + DOC", description: "Алгоритм құру, ақпаратты қауіпсіз пайдалану және қадамдық практикалық тапсырма.", type: "Практикалық тапсырма" },
  { id: "sample-nature", title: "Жаратылыстану: зерттеу және бақылау күнделігі", subject: "Жаратылыстану", audience: "1-4 сынып", price: 0, format: "PDF + DOC", description: "Бақылау сұрағы, болжам, нәтиже және қорытынды жазуға арналған балаларға түсінікті үлгі.", type: "Зерттеу парағы" },
  { id: "sample-art", title: "Көркем еңбек: жоба және бағалау критерийлері", subject: "Көркем еңбек", audience: "5-6 сынып", price: 0, format: "PDF + DOC", description: "Жобаны жоспарлау, материал таңдау, жұмыс кезеңдері және өзіндік бағалау.", type: "Жоба парағы" },
  { id: "sample-music", title: "Музыка: тыңдау және шығармашылық тапсырмалар", subject: "Музыка", audience: "1-4 сынып", price: 0, format: "PDF + DOC", description: "Музыканы тыңдау, ырғақты ажырату және әсерді сөзбен сипаттау тапсырмалары.", type: "Сабақ тапсырмалары" },
  { id: "sample-pe", title: "Дене шынықтыру: қауіпсіздік және қозғалыс дағдылары", subject: "Дене шынықтыру", audience: "5-6 сынып", price: 0, format: "PDF + DOC", description: "Қауіпсіздік ережелері, қыздыру жаттығулары және дағдыны бақылау кестесі.", type: "Сабақ жоспары" },
  { id: "sample-preschool", title: "Мектепалды даярлық: тіл, санау және ұсақ моторика", subject: "Мектепке дейінгі тәрбие", audience: "Мектепке дейінгі топ", price: 0, format: "PDF + DOC", description: "Ойын арқылы тіл дамыту, санау және қол моторикасына арналған қысқа тапсырмалар.", type: "Дидактикалық жинақ" },
  { id: "sample-teacher", title: "Сабақты жоспарлау және бағалау құралдары", subject: "Педагогика және тәрбие", audience: "Мұғалімдер", price: 0, format: "PDF + DOC", description: "Сабақ мақсаты, саралау, кері байланыс және бағалау критерийлеріне арналған шаблондар.", type: "Мұғалімге арналған шаблон" }
];

const STORAGE_KEYS = {
  materials: "ustaz_materials_v1",
  orders: "ustaz_orders_v1",
  kaspi: "ustaz_kaspi_v1",
  adminSession: "ustaz_admin_session_v1"
};

const ADMIN_PASSWORD_HASH = "836f6cc034b34c72c2261454a350659b7930f19512035ed3ab78d53a945e487e";
const ADMIN_SESSION_VALUE = "authenticated";

function loadState(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function saveState(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

const storedMaterials = loadState(STORAGE_KEYS.materials, null);
let materials = (Array.isArray(storedMaterials)
  ? [...storedMaterials, ...SAMPLE_MATERIALS.filter((sample) => !storedMaterials.some((item) => item.id === sample.id))]
  : SAMPLE_MATERIALS).map((material) => ({
    ...material,
    price: String(material.id).startsWith("sample-")
      ? 0
      : Number(material.price) > 0
        ? Number(material.price)
        : 2500
  }));
let orders = loadState(STORAGE_KEYS.orders, []);
let kaspi = loadState(STORAGE_KEYS.kaspi, { owner: "", phone: "", link: "" });
let selectedMaterial = null;

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function showView(name) {
  document.querySelectorAll("[data-view-panel]").forEach((panel) => {
    panel.classList.toggle("active", panel.dataset.viewPanel === name);
  });
  document.querySelectorAll(".bottom-nav button").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === name);
  });
  if (name === "menu") {
    openDrawer();
    return;
  }
  closeDrawer();
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (window.location.hash !== `#${name}`) {
    window.history.pushState({ view: name }, "", `#${name}`);
  }
}

function openDrawer() {
  document.getElementById("drawer").classList.add("open");
  document.getElementById("drawer").setAttribute("aria-hidden", "false");
}

function closeDrawer() {
  document.getElementById("drawer").classList.remove("open");
  document.getElementById("drawer").setAttribute("aria-hidden", "true");
}

document.querySelectorAll("[data-view]").forEach((control) => {
  control.addEventListener("click", () => {
    const view = control.dataset.view;
    showView(view);
  });
});

function showViewFromHash() {
  const name = window.location.hash.slice(1);
  if (["home", "materials", "account"].includes(name)) showView(name);
  else showView("home");
}

window.addEventListener("popstate", showViewFromHash);
showViewFromHash();

document.getElementById("openMenu").addEventListener("click", openDrawer);
document.getElementById("closeMenu").addEventListener("click", closeDrawer);
document.getElementById("drawer").addEventListener("click", (event) => {
  if (event.target === document.getElementById("drawer")) closeDrawer();
});

function initializeMaterialFilters() {
  const subjectFilter = document.getElementById("subjectFilter");
  const audienceFilter = document.getElementById("audienceFilter");
  const adminSubjectSelect = document.getElementById("adminSubjectSelect");
  subjectFilter.innerHTML = SUBJECTS.map((subject) => `<option value="${escapeHTML(subject)}">${escapeHTML(subject)}</option>`).join("");
  audienceFilter.innerHTML = ["Барлық аудитория", ...AUDIENCES].map((audience) => `<option value="${escapeHTML(audience)}">${escapeHTML(audience)}</option>`).join("");
  adminSubjectSelect.innerHTML = SUBJECTS.filter((subject) => subject !== "Барлық пән")
    .map((subject) => `<option value="${escapeHTML(subject)}">${escapeHTML(subject)}</option>`).join("");
}

function renderMaterials() {
  const query = document.getElementById("materialSearch").value.trim().toLocaleLowerCase("kk");
  const subject = document.getElementById("subjectFilter").value;
  const audience = document.getElementById("audienceFilter").value;
  const filtered = materials.filter((material) => {
    const materialSubject = material.subject || material.category || "";
    const text = [material.title, materialSubject, material.audience, material.description, material.type].join(" ").toLocaleLowerCase("kk");
    const matchesSubject = subject === "Барлық пән" || materialSubject === subject;
    const matchesAudience = audience === "Барлық аудитория" || material.audience === audience || material.audience === "Барлық сынып";
    return matchesSubject && matchesAudience && (!query || text.includes(query));
  });
  document.getElementById("materialResultsCount").textContent = `${filtered.length} материал табылды`;
  document.getElementById("materialsGrid").innerHTML = filtered.length
    ? filtered.map((material) => {
      const configuredUrl = material.downloadUrl && /^https:\/\//i.test(material.downloadUrl) ? material.downloadUrl : "";
      const detailUrl = DETAIL_MATERIAL_IDS.has(String(material.id))
        ? `material/${encodeURIComponent(material.id)}/`
        : "";
      const url = configuredUrl || detailUrl;
      return `
        <article class="material-card">
          <div class="material-card-top"><span class="material-tag">${escapeHTML(material.type || material.format || "Оқу материалы")}</span><span class="material-price">${Number(material.price) > 0 ? `${Number(material.price).toLocaleString("kk-KZ")} ₸` : "Үлгі материал"}</span></div>
          <h3>${escapeHTML(material.title)}</h3>
          <p>${escapeHTML(material.description || "Мұғалімге арналған оқу-әдістемелік материал.")}</p>
          <div class="material-meta"><span>${escapeHTML(materialSubjectLabel(material))}</span><span>${escapeHTML(material.audience || "Барлық сынып")}</span><span>${escapeHTML(material.format || "PDF + DOC")}</span></div>
          ${url ? `<a class="material-link" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">Файлды ашу ↗</a>` : `<button class="material-order" type="button" data-material-id="${escapeHTML(material.id)}">Материалды сұрату</button>`}
        </article>`;
    }).join("")
    : `<p class="empty-state">Бұл сүзгі бойынша материал табылмады. Басқа пәнді немесе сыныпты таңдап көріңіз.</p>`;
}

function materialSubjectLabel(material) {
  return material.subject || material.category || "Жалпы";
}

initializeMaterialFilters();
renderMaterials();
document.getElementById("materialSearch").addEventListener("input", renderMaterials);
document.getElementById("subjectFilter").addEventListener("change", renderMaterials);
document.getElementById("audienceFilter").addEventListener("change", renderMaterials);
document.getElementById("materialsGrid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-material-id]");
  if (!button) return;
  selectedMaterial = materials.find((material) => String(material.id) === button.dataset.materialId);
  if (!selectedMaterial) return;
  document.getElementById("orderMaterialDetails").textContent =
    `${selectedMaterial.title} · ${materialSubjectLabel(selectedMaterial)} · ${Number(selectedMaterial.price) > 0 ? `${selectedMaterial.price} ₸` : "үлгі материал"}`;
  document.getElementById("orderModal").showModal();
});

function renderKaspi() {
  const form = document.getElementById("kaspiForm");
  form.elements.owner.value = kaspi.owner || "";
  form.elements.phone.value = kaspi.phone || "";
  form.elements.link.value = kaspi.link || "";
  const panel = document.getElementById("publicKaspiDetails");
  panel.innerHTML = kaspi.owner && kaspi.phone
    ? `<div><small>Алушы</small><strong>${escapeHTML(kaspi.owner)}</strong></div><div><small>Kaspi нөмірі</small><strong>${escapeHTML(kaspi.phone)}</strong></div>${kaspi.link && /^https:\/\//i.test(kaspi.link) ? `<a class="kaspi-link" href="${escapeHTML(kaspi.link)}" target="_blank" rel="noopener noreferrer">Kaspi төлеміне өту ↗</a>` : "<p>Аударым түсініктемесіне материал атауын жазыңыз.</p>"}`
    : "<p>Kaspi төлем деректері әзірге енгізілмеген. Әкімші деректерді қосқаннан кейін осында көрсетіледі.</p>";
}

renderKaspi();

async function sha256(text) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function openAdminPanel() {
  renderKaspi();
  document.getElementById("materialCount").textContent = materials.length;
  document.getElementById("orderCount").textContent = orders.length;
  document.getElementById("ordersList").innerHTML = orders.length
    ? orders.slice().reverse().map((order) => `<div class="order-item"><strong>${escapeHTML(order.title)}</strong><br />${escapeHTML(order.buyerName)} — ${escapeHTML(order.buyerPhone)}</div>`).join("")
    : "<p class=\"error-text\">Тапсырыс әлі жоқ.</p>";
  document.getElementById("adminModal").showModal();
}

document.getElementById("openAdmin").addEventListener("click", () => {
  if (sessionStorage.getItem(STORAGE_KEYS.adminSession) === ADMIN_SESSION_VALUE) openAdminPanel();
  else {
    document.getElementById("loginError").textContent = "";
    document.getElementById("adminLoginModal").showModal();
  }
});

document.getElementById("openAdminFromDrawer").addEventListener("click", () => {
  closeDrawer();
  document.getElementById("openAdmin").click();
});

document.getElementById("adminLoginForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const password = document.getElementById("adminPassword").value;
  if (await sha256(password) === ADMIN_PASSWORD_HASH) {
    sessionStorage.setItem(STORAGE_KEYS.adminSession, ADMIN_SESSION_VALUE);
    document.getElementById("adminLoginModal").close();
    event.target.reset();
    openAdminPanel();
  } else {
    document.getElementById("loginError").textContent = "Құпиясөз қате.";
  }
});

document.getElementById("logoutAdmin").addEventListener("click", () => {
  sessionStorage.removeItem(STORAGE_KEYS.adminSession);
  document.getElementById("adminModal").close();
});

document.getElementById("addMaterialForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const fd = new FormData(event.target);
  const title = String(fd.get("title") || "").trim();
  const audience = String(fd.get("audience") || "").trim();
  if (!title || !audience) {
    alert("Атауы мен сынып/аудитория өрістерін толтырыңыз.");
    return;
  }
  materials.push({
    id: Date.now(),
    title,
    subject: fd.get("subject"),
    audience,
    price: Number(fd.get("price") || 0),
    format: fd.get("format"),
    description: fd.get("description") || "",
    downloadUrl: fd.get("downloadUrl") || ""
  });
  if (!saveState(STORAGE_KEYS.materials, materials)) {
    materials.pop();
    alert("Материал сақталмады: браузер жады қолжетімсіз.");
    return;
  }
  renderMaterials();
  event.target.reset();
  document.getElementById("adminSubjectSelect").value = SUBJECTS[1];
  openAdminPanel();
});

document.getElementById("kaspiForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.target);
  kaspi = {
    owner: String(formData.get("owner") || "").trim(),
    phone: String(formData.get("phone") || "").trim(),
    link: String(formData.get("link") || "").trim()
  };
  if (kaspi.link && !/^https:\/\//i.test(kaspi.link)) {
    alert("Kaspi сілтемесі https:// арқылы басталуы керек.");
    return;
  }
  if (!saveState(STORAGE_KEYS.kaspi, kaspi)) {
    alert("Kaspi деректері сақталмады: браузер жады қолжетімсіз.");
    return;
  }
  renderKaspi();
  alert("Kaspi деректері осы браузерде сақталды.");
});

document.getElementById("orderForm").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!selectedMaterial) return;
  const formData = new FormData(event.target);
  const buyerName = String(formData.get("buyerName") || "").trim();
  const buyerPhone = String(formData.get("buyerPhone") || "").trim();
  if (!buyerName || !buyerPhone) {
    alert("Аты-жөні мен телефон нөмірін толтырыңыз.");
    return;
  }
  orders.push({
    id: Date.now(),
    title: selectedMaterial.title,
    buyerName,
    buyerPhone
  });
  if (!saveState(STORAGE_KEYS.orders, orders)) {
    orders.pop();
    alert("Тапсырыс сақталмады: браузер жады қолжетімсіз.");
    return;
  }
  event.target.reset();
  document.getElementById("orderModal").close();
  alert("Тапсырыс тек осы құрылғыда сақталды және әкімшіге жіберілмеді. Сатып алу мен файлды алу тәртібін әкімшімен +7 (775) 844-32-85 нөмірі арқылы келісіңіз.");
});

document.querySelectorAll("[data-close]").forEach((button) => {
  button.addEventListener("click", () => document.getElementById(button.dataset.close).close());
});
