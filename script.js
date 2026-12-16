tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
                    },
                    colors: {
                        obsidian: {
                            950: '#070709',
                            900: '#0B0B0D',
                            850: '#111114',
                            800: '#141417',
                            700: '#1E1E24',
                        },
                        gold: {
                            400: '#F0BA52',
                            500: '#E5A93B',
                            600: '#C98E24',
                        }
                    }
                }
            }
        }
// 1. BILINGUAL DICTIONARY (KYRGYZ & RUSSIAN)
        const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwacElioX1mndvtPOGUgrUtUYZa2WtI3b9fhKB1Qb0q3gdg2Q0yDZDYXkxBlf1akBQw/exec";
        const i18n = {
            ky: {
                nav_home: "Башкы бет",
                nav_orders: "Заказдар",
                nav_help: "Жардам берүү",
                nav_quote: "Баа эсептөө",
                hero_eyebrow: "СНГ боюнча логистикалык чечимдер",
                hero_title_white: "ЖҮКТӨН ДА КӨПТҮ ЖЕТКИРЕБИЗ.",
                hero_title_gold: "ИШЕНИМДИ ЖЕТКИРЕБИЗ.",
                hero_subtext: "Коопсуз айдоо. Акылдуу логистика. СНГ өлкөлөрүнүн бардык шаарларына жана аймактарына тез жана ишенимдүү жүк жеткирүү.",
                stat1_title: "СНГ боюнча камтуу",
                stat1_desc: "Бардык шаарларга жана аймактарга жеткирүү",
                stat2_title: "Өз убагында жеткирүү",
                stat2_desc: "Сиз ишене ала турган тактык",
                hero_quick_calc: "Жүк эсептөө",
                calc_pill: "Онлайн Эсептегич",
                calc_title: "СНГ боюнча багытты жана унааны тандаңыз",
                calc_subtitle: "Багытты жана жеткирүү түрүн тандагандан кийин так баасы жана жеткирүү убактысы автоматтык түрдө чыгат.",
                step1_heading: "Багытты тандаңыз (СНГ боюнча бардык шаарлар жана жерлер)",
                label_origin: "Кайдан (Жөнөтүү жери)",
                label_destination: "Кайда (Жеткирүү жери)",
                step2_heading: "Жеткирүүнүн түрүн тандаңыз",
                fleet_fura_cap: "20 тоннага чейин",
                fleet_fura_title: "Фура (Еврофура)",
                fleet_fura_desc: "82–96 м³ көлөм. Ири коммерциялык жүктөр, паллеттер жана курулуш материалдары үчүн.",
                fleet_gazelle_cap: "1.5 – 5 тоннага чейин",
                fleet_gazelle_title: "Грузовик (Газель)",
                fleet_gazelle_desc: "Үй көчүрүү, эмеректер, тиричилик техникасы жана орто көлөмдөгү товарлар үчүн.",
                fleet_furgon_cap: "3 – 10 тоннага чейин",
                fleet_furgon_title: "Фургон (Изотерм/Тент)",
                fleet_furgon_desc: "Азык-түлүк, мөмө-жемиш, кийим-кече жана температуралык режимдеги жүктөр үчүн.",
                fleet_compact_cap: "1 тоннага чейин",
                fleet_compact_title: "Компактный фургон",
                fleet_compact_desc: "Шаар ичи жана экспресс посылкалар, жеке буюмдар үчүн эң ыкчам жана үнөмдүү унаа.",
                choose_btn: "Тандоо +",
                chosen_btn: "Тандалды ✓",
                calc_result_badge: "Эсептөө натыйжасы",
                res_route: "Багыт:",
                res_price: "Жеткирүү баасы:",
                res_time: "Жеткирүү убактысы:",
                res_door: "Эшиктен эшикке чейин",
                res_disclaimer: "* Баага күйүүчү май, айдоочунун кызматы жана бажы документтерин коштоо кирет.",
                order_block_title: "Заказ кылуу",
                order_block_sub: "Маалыматтарыңызды калтырыңыз жана заказды тастыктаңыз. Диспетчер сиз менен тез арада байланышат.",
                input_name_label: "Заказ берүүчүнүн аты-жөнү *",
                input_phone_label: "Телефон номери *",
                input_email_label: "Электрондук почтасы *",
                input_cargo_label: "Жүк тууралуу кыскача маалымат",
                btn_confirm: "Заказды тастыктоо",
                calc_hint: "Баасын жана жеткирүү убактысын көрүү үчүн жогорудан унаанын түрүн тандаңыз.",
                mission_eyebrow: "БИЗДИН МИССИЯ",
                mission_line1: "КЕЛЕЧЕКТИ",
                mission_badge: "БИРГЕ",
                mission_line2: "АЛДЫГА ЖЫЛДЫРАБЫЗ",
                mission_card1: "Биз сиздин бизнесиңизди ар бир чакырымда тактык жана камкордук менен алдыга жылдырабыз.",
                mission_card2_title: "Сизди алдыда кармаган логистика",
                mission_card2_desc: "Биз ылдамдык, коопсуздук жана кардарлардын канааттануусу үчүн курулган комплексдүү жүк ташуу чечимдерин сунуштайбыз.",
                mission_card2_link: "Жеткирүүгө даяр",
                mission_card3_btn: "Кызматтарды көрүү",
                strategy_title: "Логистикалык стратегия жана жүк чечимдери.",
                strategy_cta: "Заказ берүү",
                strategy_p1: "Акылдуу логистика жана ишенимдүү ташуулар аркылуу реалдуу натыйжаларды көрсөтөбүз.",
                strategy_p2: "Биз маршруттарды оптималдаштырабыз, өз убагында жеткирүүнү камсыздайбыз жана СНГ өлкөлөрү боюнча узак мөөнөттүү өнөктөштүктү курабыз.",
                card4_1_pill: "Стратегия",
                card4_1_title: "Натыйжалуулукту арттырган жеке логистикалык чечимдер",
                card4_1_desc: "Чыгымдарды азайтуучу жана жеткирүү ылдамдыгын жогорулатуучу жеке логистикалык пландарды түзөбүз.",
                card4_2_pill: "Ылдамдык",
                card4_2_title: "Акылдуу маршруттар, тез жеткирүү",
                card4_2_desc: "СНГ жолдорунда убакытты жана күйүүчү майды үнөмдөө үчүн алдыңкы маршруттук пландоо.",
                card4_3_pill: "Ишеним",
                card4_3_title: "Ар дайым өз убагында жеткирилген ишенимдүү жүк",
                card4_3_desc: "Жүгүңүз коопсуз жана так график боюнча көздөгөн жерине жетишине кепилдик беребиз.",
                card4_4_pill: "Өнөктөштүк",
                card4_4_title: "Ишенимге негизделген узак мөөнөттүү кызматташтык",
                card4_4_desc: "Туруктуу колдоо жана ишенимдүү тейлөө аркылуу кардарларыбыз менен бирге өсөбүз.",
                orders_eyebrow: "SAYPI KARGO TRACKING",
                orders_heading: "Заказдар тизмеси",
                orders_new_btn: "Жаңы заказ",
                help_badge: "24/7 Колдоо кызматы",
                help_heading: "Жардам берүү жана суроо-жооптор",
                help_subheading: "СНГ боюнча жүк ташуу, бажы документтери жана төлөм эрежелери тууралуу толук маалымат.",
                faq_q1: "СНГ өлкөлөрүнө жүк жөнөтүү үчүн кандай документтер талап кылынат?",
                faq_a1: "Жеке буюмдар үчүн жөнөтүүчүнүн паспортунун көчүрмөсү жана жүктүн тизмеси (опись) жетиштүү. Коммерциялык товарлар үчүн товардык-транспорттук накладной (ТТН), эсеп-фактура жана шайкештик сертификаттары керектелет. Биздин логисттер бажы документтерин даярдоого толук жардам беришет.",
                faq_q2: "Кайсы шаарларга жана айылдарга жеткиресиздер?",
                faq_a2: "SAYPI KARGO Кыргызстандын бардык аймактарынан (Ноокат, Ош, Бишкек, Жалал-Абад, Баткен, Каракол, Талас, Нарын) Россия, Казакстан, Өзбекстан, Тажикстан, Беларусь, Армения жана Азербайжандын бардык шаарларына жана алыскы айылдарына чейин жеткирет.",
                faq_q3: "Төлөм кандай жолдор менен жүргүзүлөт жана жүк камсыздандырылабы?",
                faq_a3: "Төлөмдү накталай түрдө жүктү тапшырганда же кабыл алганда, ошондой эле банктык которуулар (MBank, О!Деньги, Сбербанк, Тинькофф, Kaspi) аркылуу жүргүзө аласыз. Ар бир жүк расмий келишим менен камсыздандырылат.",
                faq_q4: "Кандай унаа түрүн тандоо керек?",
                faq_a4: "1 тоннага чейинки чакан жүктөр үчүн Компактный фургон, 1.5–5 тоннага чейин үй буюмдары үчүн Грузовик (Газель), 3–10 тоннага чейинки товарлар үчүн Фургон, ал эми 20 тоннага чейинки ири партиялар үчүн Еврофура эң ылайыктуу.",
                support_box_title: "Түз байланыш жана кеңеш алуу",
                support_box_desc: "Биздин диспетчерлер сизге 24/7 жооп берүүгө даяр.",
                footer_desc: "СНГ өлкөлөрүнүн бардык шаарларына жана айылдарына жүктөрдү коопсуз, өз убагында жана ишенимдүү жеткирүү кызматы.",
                footer_nav: "Бөлүмдөр",
                footer_contacts: "Байланыш дарегибиз",
                footer_address: "Ноокат району, Ынтымак айылы, Шамшидин көчөсү 4",
                footer_rights: "Бардык укуктар корголгон.",
                footer_hours: "Иш графиги: 24/7 • СНГ боюнча жүк ташуу",
                modal_heading: "Заказ тастыкталды!",
                modal_text: "Сиздин заказыңыз ийгиликтүү кабыл алынды. Диспетчер жакын арада сиз көрсөткөн телефон номерге байланышат.",
                modal_code: "Трек-код:",
                modal_route: "Багыт:",
                modal_price: "Жеткирүү баасы:",
                modal_go_orders: "Заказдарды көрүү",
                modal_close: "Жабуу",
                status_confirmed: "Тастыкталды",
                status_transit: "Жолдо",
                days_label: "күн"
            },
            ru: {
                nav_home: "Главная",
                nav_orders: "Заказы",
                nav_help: "Помощь",
                nav_quote: "Рассчитать",
                hero_eyebrow: "Логистические решения по СНГ",
                hero_title_white: "ДОСТАВЛЯЕМ БОЛЬШЕ, ЧЕМ ГРУЗ.",
                hero_title_gold: "ДОСТАВЛЯЕМ ДОВЕРИЕ.",
                hero_subtext: "Безопасное вождение. Умная логистика. Быстрая и надежная доставка грузов во все города и регионы стран СНГ.",
                stat1_title: "Покрытие по СНГ",
                stat1_desc: "Доставка во все города и регионы",
                stat2_title: "Доставка точно в срок",
                stat2_desc: "Точность, на которую можно положиться",
                hero_quick_calc: "Расчет груза",
                calc_pill: "Онлайн Калькулятор",
                calc_title: "Выберите направление и транспорт по СНГ",
                calc_subtitle: "После выбора маршрута и типа транспорта автоматически появятся адекватная стоимость и сроки доставки.",
                step1_heading: "Выберите направление (все города и населенные пункты СНГ)",
                label_origin: "Откуда (Пункт отправки)",
                label_destination: "Куда (Пункт назначения)",
                step2_heading: "Выберите вид доставки",
                fleet_fura_cap: "До 20 тонн",
                fleet_fura_title: "Фура (Еврофура)",
                fleet_fura_desc: "Объем 82–96 м³. Для крупных коммерческих партий, паллет и строительных материалов.",
                fleet_gazelle_cap: "1.5 – 5 тонн",
                fleet_gazelle_title: "Грузовик (Газель)",
                fleet_gazelle_desc: "Для квартирных переездов, мебели, бытовой техники и средних партий товаров.",
                fleet_furgon_cap: "3 – 10 тонн",
                fleet_furgon_title: "Фургон (Изотерм/Тент)",
                fleet_furgon_desc: "Для продуктов питания, фруктов, одежды и грузов с температурным режимом.",
                fleet_compact_cap: "До 1 тонны",
                fleet_compact_title: "Компактный фургон",
                fleet_compact_desc: "Быстрая и экономичная доставка по городу, экспресс-посылок и личных вещей.",
                choose_btn: "Выбрать +",
                chosen_btn: "Выбрано ✓",
                calc_result_badge: "Результат расчета",
                res_route: "Маршрут:",
                res_price: "Стоимость доставки:",
                res_time: "Время доставки:",
                res_door: "От двери до двери",
                res_disclaimer: "* В стоимость включены топливо, работа водителя и сопровождение таможенных документов.",
                order_block_title: "Оформить заказ",
                order_block_sub: "Оставьте ваши контактные данные и подтвердите заказ. Диспетчер свяжется с вами в ближайшее время.",
                input_name_label: "Имя заказчика *",
                input_phone_label: "Номер телефона *",
                input_email_label: "Электронная почта *",
                input_cargo_label: "Краткое описание груза",
                btn_confirm: "Подтвердить заказ",
                calc_hint: "Чтобы увидеть стоимость и сроки доставки, выберите тип транспорта выше.",
                mission_eyebrow: "НАША МИССИЯ",
                mission_line1: "ДВИГАЕМ БУДУЩЕЕ",
                mission_badge: "ВМЕСТЕ",
                mission_line2: "ТОЛЬКО ВПЕРЕД",
                mission_card1: "Мы продвигаем ваш бизнес вперед с точностью и заботой на каждом километре пути.",
                mission_card2_title: "Логистика, которая держит вас впереди",
                mission_card2_desc: "Мы предлагаем комплексные решения по грузоперевозкам, созданные для скорости, безопасности и надежности.",
                mission_card2_link: "Готовы к доставке",
                mission_card3_btn: "Смотреть услуги",
                strategy_title: "Логистическая стратегия и грузовые решения.",
                strategy_cta: "Оформить заказ",
                strategy_p1: "Показываем реальные результаты благодаря умной логистике и надежным перевозкам.",
                strategy_p2: "Мы оптимизируем маршруты, обеспечиваем своевременную доставку и строим долгосрочное партнерство по всему СНГ.",
                card4_1_pill: "Стратегия",
                card4_1_title: "Индивидуальные логистические решения для эффективности",
                card4_1_desc: "Разрабатываем персональные планы перевозок, снижающие затраты и ускоряющие логистику.",
                card4_2_pill: "Скорость",
                card4_2_title: "Умные маршруты, быстрая доставка",
                card4_2_desc: "Передовое планирование маршрутов по дорогам СНГ для экономии времени и топлива.",
                card4_3_pill: "Надежность",
                card4_3_title: "Надежные перевозки точно в срок каждый раз",
                card4_3_desc: "Гарантируем, что ваш груз прибудет в пункт назначения безопасно и строго по графику.",
                card4_4_pill: "Партнерство",
                card4_4_title: "Долгосрочное сотрудничество, основанное на доверии",
                card4_4_desc: "Мы растем вместе с нашими клиентами благодаря постоянной поддержке и безупречному сервису.",
                orders_eyebrow: "SAYPI KARGO TRACKING",
                orders_heading: "Список заказов",
                orders_new_btn: "Новый заказ",
                help_badge: "Служба поддержки 24/7",
                help_heading: "Помощь и частые вопросы",
                help_subheading: "Подробная информация о перевозках по СНГ, таможенных документах и правилах оплаты.",
                faq_q1: "Какие документы требуются для отправки груза по странам СНГ?",
                faq_a1: "Для личных вещей достаточно копии паспорта отправителя и описи груза. Для коммерческих товаров требуются товарно-транспортная накладная (ТТН), счет-фактура и сертификаты соответствия. Наши логисты помогут оформить все документы.",
                faq_q2: "В какие города и села вы осуществляете доставку?",
                faq_a2: "SAYPI KARGO доставляет грузы из всех регионов Кыргызстана (Ноокат, Ош, Бишкек, Джалал-Абад, Баткен, Каракол, Талас, Нарын) во все города и отдаленные села России, Казахстана, Узбекистана, Таджикистана, Беларуси, Армении и Азербайджана.",
                faq_q3: "Как производится оплата и страхуется ли груз?",
                faq_a3: "Оплату можно произвести наличными при сдаче или получении груза, а также банковским переводом (MBank, О!Деньги, Сбербанк, Тинькофф, Kaspi). Каждый груз страхуется по официальному договору.",
                faq_q4: "Какой вид транспорта лучше выбрать?",
                faq_a4: "Для небольших грузов до 1 тонны подойдет Компактный фургон, для переездов 1.5–5 тонн — Грузовик (Газель), для товаров 3–10 тонн — Фургон, а для крупных партий до 20 тонн — Еврофура.",
                support_box_title: "Прямая связь и консультация",
                support_box_desc: "Наши диспетчеры готовы ответить вам круглосуточно 24/7.",
                footer_desc: "Безопасная, своевременная и надежная служба доставки грузов во все города и села стран СНГ.",
                footer_nav: "Разделы",
                footer_contacts: "Наши контакты и адрес",
                footer_address: "Ноокатский район, село Ынтымак, улица Шамшидина 4",
                footer_rights: "Все права защищены.",
                footer_hours: "График работы: 24/7 • Грузоперевозки по СНГ",
                modal_heading: "Заказ подтвержден!",
                modal_text: "Ваша заявка успешно принята. Диспетчер свяжется с вами по указанному номеру телефона в ближайшее время.",
                modal_code: "Трек-код:",
                modal_route: "Маршрут:",
                modal_price: "Стоимость:",
                modal_go_orders: "Перейти к заказам",
                modal_close: "Закрыть",
                status_confirmed: "Подтвержден",
                status_transit: "В пути",
                days_label: "дн."
            }
        };

        // 2. CIS CITIES DATABASE WITH COORDINATES FOR ACCURATE DISTANCE & PRICING
        const cisLocations = [
            // Kyrgyzstan
            { id: 'nookat', ky: 'Ноокат (Кыргызстан)', ru: 'Ноокат (Кыргызстан)', lat: 40.265, lon: 72.618 },
            { id: 'osh', ky: 'Ош (Кыргызстан)', ru: 'Ош (Кыргызстан)', lat: 40.514, lon: 72.816 },
            { id: 'bishkek', ky: 'Бишкек (Кыргызстан)', ru: 'Бишкек (Кыргызстан)', lat: 42.874, lon: 74.569 },
            { id: 'jalalabad', ky: 'Жалал-Абад (Кыргызстан)', ru: 'Джалал-Абад (Кыргызстан)', lat: 40.933, lon: 73.000 },
            { id: 'karakol', ky: 'Каракол (Кыргызстан)', ru: 'Каракол (Кыргызстан)', lat: 42.490, lon: 78.393 },
            { id: 'batken', ky: 'Баткен (Кыргызстан)', ru: 'Баткен (Кыргызстан)', lat: 40.062, lon: 70.819 },
            { id: 'talas', ky: 'Талас (Кыргызстан)', ru: 'Талас (Кыргызстан)', lat: 42.522, lon: 72.242 },
            { id: 'naryn', ky: 'Нарын (Кыргызстан)', ru: 'Нарын (Кыргызстан)', lat: 41.428, lon: 75.991 },
            // Russia
            { id: 'moscow', ky: 'Москва (Россия)', ru: 'Москва (Россия)', lat: 55.755, lon: 37.617 },
            { id: 'spb', ky: 'Санкт-Петербург (Россия)', ru: 'Санкт-Петербург (Россия)', lat: 59.934, lon: 30.335 },
            { id: 'ekb', ky: 'Екатеринбург (Россия)', ru: 'Екатеринбург (Россия)', lat: 56.838, lon: 60.605 },
            { id: 'novosib', ky: 'Новосибирск (Россия)', ru: 'Новосибирск (Россия)', lat: 55.008, lon: 82.935 },
            { id: 'kazan', ky: 'Казань (Россия)', ru: 'Казань (Россия)', lat: 55.796, lon: 49.106 },
            { id: 'krasnoyarsk', ky: 'Красноярск (Россия)', ru: 'Красноярск (Россия)', lat: 56.015, lon: 92.893 },
            { id: 'vladivostok', ky: 'Владивосток (Россия)', ru: 'Владивосток (Россия)', lat: 43.119, lon: 131.886 },
            { id: 'krasnodar', ky: 'Краснодар (Россия)', ru: 'Краснодар (Россия)', lat: 45.035, lon: 38.975 },
            // Kazakhstan
            { id: 'almaty', ky: 'Алматы (Казакстан)', ru: 'Алматы (Казахстан)', lat: 43.222, lon: 76.851 },
            { id: 'astana', ky: 'Астана (Казакстан)', ru: 'Астана (Казахстан)', lat: 51.169, lon: 71.449 },
            { id: 'shymkent', ky: 'Шымкент (Казакстан)', ru: 'Шымкент (Казахстан)', lat: 42.341, lon: 69.590 },
            { id: 'karaganda', ky: 'Караганда (Казакстан)', ru: 'Караганда (Казахстан)', lat: 49.804, lon: 73.109 },
            { id: 'aktobe', ky: 'Актобе (Казакстан)', ru: 'Актобе (Казахстан)', lat: 50.283, lon: 57.167 },
            // Uzbekistan
            { id: 'tashkent', ky: 'Ташкент (Өзбекстан)', ru: 'Ташкент (Узбекистан)', lat: 41.299, lon: 69.240 },
            { id: 'samarkand', ky: 'Самарканд (Өзбекстан)', ru: 'Самарканд (Узбекистан)', lat: 39.654, lon: 66.959 },
            { id: 'bukhara', ky: 'Бухара (Өзбекстан)', ru: 'Бухара (Узбекистан)', lat: 39.774, lon: 64.428 },
            { id: 'andijan', ky: 'Андижан (Өзбекстан)', ru: 'Андижан (Узбекистан)', lat: 40.782, lon: 72.344 },
            // Tajikistan, Belarus, Armenia, Azerbaijan
            { id: 'dushanbe', ky: 'Душанбе (Тажикстан)', ru: 'Душанбе (Таджикистан)', lat: 38.559, lon: 68.787 },
            { id: 'khujand', ky: 'Худжанд (Тажикстан)', ru: 'Худжанд (Таджикистан)', lat: 40.282, lon: 69.622 },
            { id: 'minsk', ky: 'Минск (Беларусь)', ru: 'Минск (Беларусь)', lat: 53.904, lon: 27.561 },
            { id: 'brest', ky: 'Брест (Беларусь)', ru: 'Брест (Беларусь)', lat: 52.097, lon: 23.734 },
            { id: 'yerevan', ky: 'Ереван (Армения)', ru: 'Ереван (Армения)', lat: 40.187, lon: 44.515 },
            { id: 'baku', ky: 'Баку (Азербайжан)', ru: 'Баку (Азербайджан)', lat: 40.409, lon: 49.867 },
            // Custom location option
            { id: 'custom', ky: 'Башка шаар / айыл (СНГ боюнча каалаган жер)', ru: 'Другой город / село (любая точка СНГ)', lat: null, lon: null }
        ];

        // 3. FLEET TARIFFS & SPECS
        const fleetCatalog = {
            fura: {
                id: 'fura',
                nameKy: 'Фура (20 тоннага чейин / Еврофура)',
                nameRu: 'Фура (до 20 тонн / Еврофура)',
                baseKgs: 14000,
                perKmKgs: 40,
                speedFactor: 1.15
            },
            gazelle: {
                id: 'gazelle',
                nameKy: 'Грузовик / Газель (1.5 – 5 тонна)',
                nameRu: 'Грузовик / Газель (1.5 – 5 тонн)',
                baseKgs: 6500,
                perKmKgs: 22,
                speedFactor: 1.0
            },
            furgon: {
                id: 'furgon',
                nameKy: 'Фургон (3 – 10 тонна, изотерм/тент)',
                nameRu: 'Фургон (3 – 10 тонн, изотерм/тент)',
                baseKgs: 9500,
                perKmKgs: 29,
                speedFactor: 1.05
            },
            compact: {
                id: 'compact',
                nameKy: 'Компактный фургон (1 тоннага чейин)',
                nameRu: 'Компактный фургон (до 1 тонны)',
                baseKgs: 3000,
                perKmKgs: 13,
                speedFactor: 0.85
            }
        };

        // 4. STATE & PRE-POPULATED ORDERS
        let currentLang = 'ky';
        let selectedFleetId = null;
        let activeCalculation = null;

        let savedOrders = JSON.parse(localStorage.getItem('saypi_kargo_v2_orders')) || [
            {
                id: 'SK-2026-8419',
                originKy: 'Ноокат (Кыргызстан)',
                originRu: 'Ноокат (Кыргызстан)',
                destKy: 'Москва (Россия)',
                destRu: 'Москва (Россия)',
                fleetId: 'fura',
                distance: 3820,
                priceKgs: 166800,
                priceUsd: 1915,
                priceRub: 175100,
                daysMin: 6,
                daysMax: 8,
                customerName: 'Азамат Токтосунов',
                customerPhone: '+996 555 88 12 44',
                customerEmail: 'azamat.t@gmail.com',
                cargo: 'Текстиль жана кийим-кече (14 тонна)',
                status: 'transit',
                date: '15.12.2026'
            },
            {
                id: 'SK-2026-7903',
                originKy: 'Бишкек (Кыргызстан)',
                originRu: 'Бишкек (Кыргызстан)',
                destKy: 'Алматы (Казакстан)',
                destRu: 'Алматы (Казахстан)',
                fleetId: 'gazelle',
                distance: 240,
                priceKgs: 11800,
                priceUsd: 135,
                priceRub: 12400,
                daysMin: 1,
                daysMax: 2,
                customerName: 'Эрлан Садыков',
                customerPhone: '+996 700 41 09 22',
                customerEmail: 'erlan.s@mail.ru',
                cargo: 'Үй эмеректери жана техника',
                status: 'confirmed',
                date: '16.12.2026'
            }
        ];

        // 5. INITIALIZATION
        window.onload = function () {
            lucide.createIcons();
            populateCityDropdowns('nookat', 'moscow');
            updateOrderBadges();
            renderOrdersList();
            setLanguage('ky');
        };

        // 6. POPULATE ORIGIN & DESTINATION DROPDOWNS
        function populateCityDropdowns(selectedOriginId, selectedDestId) {
            const originSel = document.getElementById('select-origin');
            const destSel = document.getElementById('select-destination');

            originSel.innerHTML = cisLocations.map(loc =>
                `<option value="${loc.id}" ${loc.id === selectedOriginId ? 'selected' : ''}>${loc[currentLang]}</option>`
            ).join('');

            destSel.innerHTML = cisLocations.map(loc =>
                `<option value="${loc.id}" ${loc.id === selectedDestId ? 'selected' : ''}>${loc[currentLang]}</option>`
            ).join('');
        }

        function handleCityChange(type) {
            const sel = document.getElementById(`select-${type}`);
            const customInput = document.getElementById(`custom-${type}`);
            if (sel.value === 'custom') {
                customInput.classList.remove('hidden');
                customInput.focus();
            } else {
                customInput.classList.add('hidden');
            }
            recalculate();
        }

        function swapRoutes() {
            const originSel = document.getElementById('select-origin');
            const destSel = document.getElementById('select-destination');
            const customOrigin = document.getElementById('custom-origin');
            const customDest = document.getElementById('custom-destination');

            const tempId = originSel.value;
            originSel.value = destSel.value;
            destSel.value = tempId;

            const tempCustom = customOrigin.value;
            customOrigin.value = customDest.value;
            customDest.value = tempCustom;

            handleCityChange('origin');
            handleCityChange('destination');
        }

        // 7. FLEET SELECTION & DYNAMIC CALCULATION
        function selectFleet(fleetId) {
            selectedFleetId = fleetId;
            document.querySelectorAll('.fleet-card').forEach(el => el.classList.remove('active'));
            document.getElementById(`fleet-${fleetId}`).classList.add('active');
            updateFleetLabels();
            recalculate();
        }

        function updateFleetLabels() {
            const dict = i18n[currentLang];
            ['fura', 'gazelle', 'furgon', 'compact'].forEach(id => {
                const card = document.getElementById(`fleet-${id}`);
                const label = card.querySelector('.fleet-status-label');
                if (selectedFleetId === id) {
                    label.textContent = dict.chosen_btn;
                } else {
                    label.textContent = dict.choose_btn;
                }
            });
        }

        function getLocationInfo(type) {
            const selId = document.getElementById(`select-${type}`).value;
            const locObj = cisLocations.find(l => l.id === selId);
            if (selId === 'custom') {
                const customText = document.getElementById(`custom-${type}`).value.trim();
                const fallbackName = currentLang === 'ky' ? 'СНГ аймагы' : 'Регион СНГ';
                return {
                    id: 'custom',
                    nameKy: customText || 'Башка шаар (СНГ)',
                    nameRu: customText || 'Другой город (СНГ)',
                    lat: null,
                    lon: null
                };
            }
            return {
                id: locObj.id,
                nameKy: locObj.ky,
                nameRu: locObj.ru,
                lat: locObj.lat,
                lon: locObj.lon
            };
        }

        function calculateDistanceKm(loc1, loc2) {
            if (loc1.id !== 'custom' && loc1.id === loc2.id) {
                return 35; // Intra-city / district delivery
            }
            if (loc1.lat && loc1.lon && loc2.lat && loc2.lon) {
                const R = 6371;
                const dLat = (loc2.lat - loc1.lat) * Math.PI / 180;
                const dLon = (loc2.lon - loc1.lon) * Math.PI / 180;
                const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                          Math.cos(loc1.lat * Math.PI / 180) * Math.cos(loc2.lat * Math.PI / 180) *
                          Math.sin(dLon / 2) * Math.sin(dLon / 2);
                const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
                return Math.max(45, Math.round(R * c * 1.28));
            }
            // Deterministic realistic CIS distance for custom village/city
            const str = (loc1.nameRu + loc2.nameRu);
            let hash = 0;
            for (let i = 0; i < str.length; i++) {
                hash = ((hash << 5) - hash) + str.charCodeAt(i);
                hash |= 0;
            }
            return 650 + (Math.abs(hash) % 2600);
        }

        function recalculate() {
            if (!selectedFleetId) return;

            const originInfo = getLocationInfo('origin');
            const destInfo = getLocationInfo('destination');
            const fleet = fleetCatalog[selectedFleetId];
            const distKm = calculateDistanceKm(originInfo, destInfo);

            // Adequate realistic freight pricing
            const rawKgs = fleet.baseKgs + (distKm * fleet.perKmKgs);
            const priceKgs = Math.round(rawKgs / 100) * 100;
            const priceUsd = Math.round(priceKgs / 87);
            const priceRub = Math.round((priceKgs * 1.05) / 100) * 100;

            // Transit time in days
            const baseDays = Math.max(1, Math.ceil((distKm / 620) * fleet.speedFactor));
            const daysMin = baseDays;
            const daysMax = baseDays + (distKm > 900 ? 2 : 1);

            activeCalculation = {
                originKy: originInfo.nameKy,
                originRu: originInfo.nameRu,
                destKy: destInfo.nameKy,
                destRu: destInfo.nameRu,
                fleetId: selectedFleetId,
                distance: distKm,
                priceKgs: priceKgs,
                priceUsd: priceUsd,
                priceRub: priceRub,
                daysMin: daysMin,
                daysMax: daysMax
            };

            const dict = i18n[currentLang];
            document.getElementById('calc-distance-tag').textContent = `~${distKm.toLocaleString()} км`;
            document.getElementById('display-origin').textContent = currentLang === 'ky' ? originInfo.nameKy : originInfo.nameRu;
            document.getElementById('display-destination').textContent = currentLang === 'ky' ? destInfo.nameKy : destInfo.nameRu;
            document.getElementById('display-fleet').textContent = currentLang === 'ky' ? fleet.nameKy : fleet.nameRu;
            document.getElementById('display-price-kgs').textContent = `${priceKgs.toLocaleString()} сом`;
            document.getElementById('display-price-usd').textContent = `≈ $${priceUsd.toLocaleString()} • ${priceRub.toLocaleString()} ₽`;
            document.getElementById('display-time').textContent = `${daysMin}–${daysMax} ${dict.days_label}`;

            document.getElementById('booking-placeholder').classList.add('hidden');
            document.getElementById('booking-panel').classList.remove('hidden');
        }

        // 8. ORDER SUBMISSION & CONFIRMATION
        function handleOrderSubmit(e) {
            e.preventDefault();
            if (!activeCalculation) return;

            const name = document.getElementById('cust-name').value.trim();
            const phone = document.getElementById('cust-phone').value.trim();
            const email = document.getElementById('cust-email').value.trim();
            const cargo = document.getElementById('cust-cargo').value.trim() ||
                          (currentLang === 'ky' ? 'Стандарттык жүк' : 'Стандартный груз');

            const trackId = 'SK-2026-' + Math.floor(1000 + Math.random() * 9000);
            const now = new Date();
            const dateStr = String(now.getDate()).padStart(2, '0') + '.' +
                            String(now.getMonth() + 1).padStart(2, '0') + '.' +
                            now.getFullYear();

            const newOrder = {
                id: trackId,
                originKy: activeCalculation.originKy,
                originRu: activeCalculation.originRu,
                destKy: activeCalculation.destKy,
                destRu: activeCalculation.destRu,
                fleetId: activeCalculation.fleetId,
                distance: activeCalculation.distance,
                priceKgs: activeCalculation.priceKgs,
                priceUsd: activeCalculation.priceUsd,
                priceRub: activeCalculation.priceRub,
                daysMin: activeCalculation.daysMin,
                daysMax: activeCalculation.daysMax,
                customerName: name,
                customerPhone: phone,
                customerEmail: email,
                cargo: cargo,
                status: 'confirmed',
                date: dateStr
            };

            savedOrders.unshift(newOrder);
            localStorage.setItem('saypi_kargo_v2_orders', JSON.stringify(savedOrders));

            updateOrderBadges();
            renderOrdersList();

            // Populate & Open Confirmation Modal
            const originLabel = currentLang === 'ky' ? newOrder.originKy : newOrder.originRu;
            const destLabel = currentLang === 'ky' ? newOrder.destKy : newOrder.destRu;
            document.getElementById('modal-track-id').textContent = trackId;
            document.getElementById('modal-route-val').textContent = `${originLabel} → ${destLabel}`;
            document.getElementById('modal-price-val').textContent = `${newOrder.priceKgs.toLocaleString()} сом (~$${newOrder.priceUsd})`;
            document.getElementById('confirmation-modal').classList.remove('hidden');

            document.getElementById('order-form').reset();
        }

        function closeConfirmModal() {
            document.getElementById('confirmation-modal').classList.add('hidden');
        }

        function viewConfirmedOrder() {
            closeConfirmModal();
            switchView('orders');
        }

        function updateOrderBadges() {
            document.getElementById('nav-order-count').textContent = savedOrders.length;
            document.getElementById('m-nav-order-count').textContent = savedOrders.length;
        }

        function removeOrder(orderId) {
            savedOrders = savedOrders.filter(o => o.id !== orderId);
            localStorage.setItem('saypi_kargo_v2_orders', JSON.stringify(savedOrders));
            updateOrderBadges();
            renderOrdersList();
        }

        function renderOrdersList() {
            const container = document.getElementById('orders-container');
            const query = (document.getElementById('order-search')?.value || '').toLowerCase().trim();
            const dict = i18n[currentLang];

            const filtered = savedOrders.filter(o =>
                o.id.toLowerCase().includes(query) ||
                o.customerPhone.toLowerCase().includes(query) ||
                o.customerName.toLowerCase().includes(query) ||
                o.originKy.toLowerCase().includes(query) ||
                o.destKy.toLowerCase().includes(query)
            );

            if (filtered.length === 0) {
                container.innerHTML = `
                    <div class="rounded-3xl bg-obsidian-800 border border-white/[0.08] p-12 text-center">
                        <div class="w-14 h-14 rounded-2xl bg-white/5 text-zinc-500 flex items-center justify-center mx-auto mb-4">
                            <i data-lucide="package-search" class="w-7 h-7"></i>
                        </div>
                        <h3 class="text-base font-bold text-white">${currentLang === 'ky' ? 'Заказдар табылган жок' : 'Заказы не найдены'}</h3>
                        <p class="text-xs text-zinc-400 mt-1">${currentLang === 'ky' ? 'Жаңы заказ берүү үчүн башкы бетке өтүңүз.' : 'Перейдите на главную страницу, чтобы оформить заказ.'}</p>
                    </div>
                `;
                lucide.createIcons();
                return;
            }

            container.innerHTML = filtered.map(order => {
                const fleet = fleetCatalog[order.fleetId] || fleetCatalog.gazelle;
                const fleetTitle = currentLang === 'ky' ? fleet.nameKy : fleet.nameRu;
                const originName = currentLang === 'ky' ? order.originKy : order.originRu;
                const destName = currentLang === 'ky' ? order.destKy : order.destRu;
                const statusLabel = order.status === 'transit' ? dict.status_transit : dict.status_confirmed;
                const statusStyle = order.status === 'transit'
                    ? 'bg-gold-500/15 text-gold-500 border-gold-500/30'
                    : 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';

                return `
                    <div class="rounded-2xl bg-obsidian-800 border border-white/[0.08] hover:border-gold-500/30 p-6 transition">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.07]">
                            <div class="flex flex-wrap items-center gap-3">
                                <span class="px-3 py-1 rounded-lg bg-gold-500 text-obsidian-950 font-extrabold text-xs tracking-wide">${order.id}</span>
                                <span class="px-3 py-1 rounded-full border text-xs font-bold ${statusStyle}">${statusLabel}</span>
                                <span class="text-xs text-zinc-500">${order.date}</span>
                            </div>
                            <div class="flex items-center justify-between sm:justify-end gap-4">
                                <div class="sm:text-right">
                                    <div class="text-base sm:text-lg font-extrabold text-gold-500">${order.priceKgs.toLocaleString()} сом</div>
                                    <div class="text-[11px] text-zinc-400">≈ $${order.priceUsd} • ${order.priceRub.toLocaleString()} ₽</div>
                                </div>
                                <button onclick="removeOrder('${order.id}')" title="${currentLang === 'ky' ? 'Өчүрүү' : 'Удалить'}" class="p-2 rounded-xl bg-obsidian-900 border border-white/10 text-zinc-400 hover:text-red-400 hover:border-red-400/40 transition">
                                    <i data-lucide="trash-2" class="w-4 h-4"></i>
                                </button>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 text-xs sm:text-sm">
                            <div>
                                <span class="text-[11px] uppercase tracking-wider text-zinc-500 block mb-1">${dict.res_route}</span>
                                <div class="font-bold text-white flex items-center gap-1.5 flex-wrap">
                                    <span>${originName}</span>
                                    <i data-lucide="arrow-right" class="w-3.5 h-3.5 text-gold-500"></i>
                                    <span>${destName}</span>
                                </div>
                                <span class="text-xs text-zinc-400 block mt-1">${fleetTitle} • ${order.daysMin}–${order.daysMax} ${dict.days_label}</span>
                            </div>

                            <div>
                                <span class="text-[11px] uppercase tracking-wider text-zinc-500 block mb-1">${currentLang === 'ky' ? 'Заказ берүүчү:' : 'Заказчик:'}</span>
                                <div class="font-semibold text-white">${order.customerName}</div>
                                <div class="text-xs text-zinc-400 mt-0.5">${order.customerPhone} • ${order.customerEmail}</div>
                            </div>

                            <div>
                                <span class="text-[11px] uppercase tracking-wider text-zinc-500 block mb-1">${currentLang === 'ky' ? 'Жүк маалыматы:' : 'Информация о грузе:'}</span>
                                <div class="text-zinc-300">${order.cargo}</div>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');

            lucide.createIcons();
        }

        // 9. LANGUAGE SWITCHER (КЫР | РУС)
        function setLanguage(lang) {
            currentLang = lang;
            const dict = i18n[lang];

            // Update top-right toggle pills
            const btnKy = document.getElementById('btn-lang-ky');
            const btnRu = document.getElementById('btn-lang-ru');
            if (lang === 'ky') {
                btnKy.className = "px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition-all bg-gold-500 text-obsidian-950";
                btnRu.className = "px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition-all text-zinc-400 hover:text-white";
            } else {
                btnRu.className = "px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition-all bg-gold-500 text-obsidian-950";
                btnKy.className = "px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition-all text-zinc-400 hover:text-white";
            }

            // Translate all text nodes
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (dict[key]) el.textContent = dict[key];
            });

            // Translate placeholders
            if (lang === 'ky') {
                document.getElementById('custom-origin').placeholder = "Шаардын же айылдын атын жазыңыз...";
                document.getElementById('custom-destination').placeholder = "Шаардын же айылдын атын жазыңыз...";
                document.getElementById('cust-name').placeholder = "Аты-жөнүңүз";
                document.getElementById('cust-cargo').placeholder = "Мисалы: 2 тонна курулуш материалы";
                document.getElementById('order-search').placeholder = "ID же телефон боюнча издөө...";
            } else {
                document.getElementById('custom-origin').placeholder = "Введите название города или села...";
                document.getElementById('custom-destination').placeholder = "Введите название города или села...";
                document.getElementById('cust-name').placeholder = "Ваше имя и фамилия";
                document.getElementById('cust-cargo').placeholder = "Например: 2 тонны стройматериалов";
                document.getElementById('order-search').placeholder = "Поиск по ID или телефону...";
            }

            // Preserve selected city IDs when refreshing dropdown labels
            const curOrigin = document.getElementById('select-origin').value || 'nookat';
            const curDest = document.getElementById('select-destination').value || 'moscow';
            populateCityDropdowns(curOrigin, curDest);

            updateFleetLabels();
            if (selectedFleetId) recalculate();
            renderOrdersList();
        }

        // 10. VIEW NAVIGATION & HELPERS
        function switchView(viewName) {
            document.querySelectorAll('.view-section').forEach(sec => sec.classList.add('hidden'));
            document.getElementById(`view-${viewName}`).classList.remove('hidden');

            ['home', 'orders', 'help'].forEach(v => {
                const pill = document.getElementById(`nav-${v}`);
                const mPill = document.getElementById(`m-nav-${v}`);
                if (v === viewName) {
                    pill.className = "nav-pill px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all bg-gold-500 text-obsidian-950 shadow-sm flex items-center gap-2";
                    mPill.className = "w-full text-left px-4 py-2.5 rounded-xl text-sm font-bold bg-gold-500 text-obsidian-950 flex items-center justify-between";
                } else {
                    pill.className = "nav-pill px-5 py-2 rounded-full text-xs sm:text-sm font-semibold text-zinc-300 hover:text-white transition-all flex items-center gap-2";
                    mPill.className = "w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-zinc-300 hover:bg-white/5 flex items-center justify-between";
                }
            });

            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function goToCalculator() {
            switchView('home');
            setTimeout(() => {
                document.getElementById('calculator-section').scrollIntoView({ behavior: 'smooth' });
            }, 80);
        }

        function toggleMobileNav() {
            document.getElementById('mobile-nav').classList.toggle('hidden');
        }

        function toggleAccordion(num) {
            document.getElementById(`acc-body-${num}`).classList.toggle('hidden');
            document.getElementById(`acc-icon-${num}`).classList.toggle('rotate-180');
        }