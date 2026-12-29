const products = [
    // ПОДУШКИ
    {
        id: 1,
        name: "Подушка — детская",
        price: 10900,
        category: "Подушки",
        description: 'Подушка — детская. Премиальное качество класса люкс. Полностью гипоаллергенные гигиеничные материалы.',
        kaspi: 'https://l.kaspi.kz/shop/7RfqX6VHM7v6xRA?sessionId=6aba73f8-a447-413b-a9b3-a20f88ecc1591795772632',
        size: "50×70×10см",
        color: "белый",
        icon: "fas fa-pillow",
        image: "images/podushka-1-1.webp"
    },
    {
        id: 2,
        name: "Подушка — шелкопряд",
        price: 14900,
        category: "Подушки",
        description: 'Подушка — шелкопряд, 1300 г. Премиальное качество класса люкс. Обладает естественной гипоаллергенностью.',
        kaspi: 'https://kaspi.kz/shop/p/podushka-zami-home-827253601-shelk-shelkoprjada-50x70-sm-162414639/?m=30310525',
        size: "50x70x10см",
        color: "белый",
        icon: "fas fa-pillow",
        image: "images/podushka-2-1.webp"
    },
    {
        id: 3,
        name: "Подушка — ортопедическая Memory",
        price: 18900,
        category: "Подушки",
        description: 'Премиальное качество класса люкс. Материалы гипоаллергенны, препятствуют скоплению пыли. Соответствует строгому международному стандарту безопасности текстиля GB18401-2010 Class A.',
        kaspi: 'https://l.kaspi.kz/shop/9VEiS6diZRuWPeg?sessionId=6aba73f8-a447-413b-a9b3-a20f88ecc1591795772632',
        size: "70×42см",
        color: "белый",
        icon: "fas fa-pillow",
        image: "images/podushka-3-1.webp",
        images: [
            "images/podushka-3-1.webp",
            "images/podushka-3-2.webp"
        ]
    },
    {
        id: 4,
        name: "Подушка — с полимерными массажными шариками",
        price: 12750,
        category: "Подушки",
        description: '100% хлопок.',
        kaspi: 'https://l.kaspi.kz/shop/9bx6c7wTUrvQkDF?sessionId=6aba73f8-a447-413b-a9b3-a20f88ecc1591795775025',
        size: "50x70х10см",
        color: "белый",
        icon: "fas fa-pillow",
        image: "images/podushka-4-1.webp",
        images: [
            "images/podushka-4-1.webp",
            "images/podushka-4-2.webp"
        ]
    },
    {
        id: 5,
        name: "Подушка — с гречневой шелухой и лавандой",
        price: 13500,
        category: "Подушки",
        description: 'Подушка — с гречневой шелухой и лавандой. Премиальное качество класса люкс. Натуральные гипоаллергенные компоненты для здорового сна.',
        kaspi: 'https://kaspi.kz/shop/p/podushka-zami-home-znb-1234-grechnevaja-sheluha-travy-50x70-sm-155597748/?m=30310525',
        size: "50x70х15см",
        color: "фиолетовый и белый",
        icon: "fas fa-pillow",
        image: "images/podushka-5-1.webp",
        images: [
            "images/podushka-5-1.webp",
            "images/podushka-5-2.webp"
        ]
    },
    {
        id: 6,
        name: "Подушка — с гречневой шелухой",
        price: 6900,
        category: "Подушки",
        description: 'Подушка — с гречневой шелухой. Премиальное качество класса люкс. Натуральные гипоаллергенные компоненты для здорового сна.',
        kaspi: 'https://l.kaspi.kz/shop/AU8JhE1N9uppt8N?sessionId=6aba73f8-a447-413b-a9b3-a20f88ecc1591795772632',
        size: "25×48см",
        color: "белый",
        icon: "fas fa-pillow",
        image: "images/podushka-6-1.webp",
        images: [
            "images/podushka-6-1.webp",
            "images/podushka-6-2.webp",
            "images/podushka-6-3.webp"
        ]
    },
    {
        id: 7,
        name: "Подушка — ортопедическая из вискозы",
        price: 11900,
        category: "Подушки",
        description: 'Подушка — ортопедическая из вискозы. Премиальное качество класса люкс, полностью гипоаллергенный эко-состав.',
        kaspi: 'https://l.kaspi.kz/shop/zBzNMe4upQzUYme?sessionId=6aba73f8-a447-413b-a9b3-a20f88ecc1591795772632',
        size: "50x70см",
        color: "серый, белый",
        icon: "fas fa-pillow",
        image: "images/podushka-7-1.webp",
        images: [
            "images/podushka-7-1.webp",
            "images/podushka-7-2.webp"
        ]
    },
    {
        id: 8,
        name: "Подушка — зонтик",
        price: 16900,
        category: "Подушки",
        description: 'Подушка — уникальная стёжка «Зонтик» с объёмными геометрическими складками.',
        kaspi: 'https://l.kaspi.kz/shop/ErfLEh4b4n4wiCR?sessionId=6aba73f8-a447-413b-a9b3-a20f88ecc1591795772632',
        size: "50x70см",
        color: "белый",
        icon: "fas fa-pillow",
        image: "images/podushka-8-1.webp",
        images: [
            "images/podushka-8-1.webp"
        ]
    },
    {
        id: 9,
        name: "Подушка — Пингвин",
        price: 11700,
        category: "Подушки",
        description: 'Комфортная анатомическая подушка с чехлом из вискозы. Мягкая и приятная на ощупь ткань обеспечивает комфорт во время сна.',
        kaspi: 'https://l.kaspi.kz/shop/6QmFiHCPtchY3io?sessionId=6aba73f8-a447-413b-a9b3-a20f88ecc1591795772632',
        size: "50×70см",
        color: "фиолетовый и серый",
        icon: "fas fa-pillow",
        image: "images/podushka-9-1.webp",
        images: [
            "images/podushka-9-1.webp",
            "images/podushka-9-2.webp"
        ]
    },
    {
        id: 10,
        name: "Ортопедическая подушка Снежинка",
        price: 11850,
        category: "Подушки",
        description: 'Белая подушка для сна и отдыха, 50×70 см. Чехол из мягкой вискозы с мелким рельефом, в углу вышит узор «Снежинка», края окантованы.',
        kaspi: 'https://l.kaspi.kz/shop/mQnEB2HupKiHAtQ?sessionId=6aba73f8-a447-413b-a9b3-a20f88ecc1591795772632',
        size: "50×70см",
        color: "белый",
        icon: "fas fa-pillow",
        image: "images/podushka-10-1.webp",
        images: [
            "images/podushka-10-1.webp"
        ]
    },
    {
        id: 11,
        name: "Наволочки, распушённый хлопок, 350 нитей, 2 шт",
        price: 7200,
        priceFrom: true,
        category: "Подушки",
        description: 'Стильные и практичные наволочки, которые подарят комфорт и уют вашей спальне. Изготовлены из приятного на ощупь материала, обеспечивают комфорт во время сна и защищают подушки от загрязнений. Легко сочетаются с постельным бельём и помогают создать аккуратный и красивый интерьер.',
        kaspi: 'https://kaspi.kz/shop/p/navolochka-zami-home-raspushennyi-hlopok-kz9862026bzbn-55x75-mjatnyi-163413099/?m=30310525',
        size: "55×75, 75×75см",
        color: "мята",
        icon: "fas fa-pillow",
        image: "images/podushka-11-1.webp",
        images: [
            "images/podushka-11-1.webp",
            "images/podushka-11-2.webp"
        ]
    },

    // ПОЛОТЕНЦА
    {
        id: 12,
        name: "Полотенце банное",
        price: 8900,
        category: "Полотенца",
        description: 'Премиальное качество класса люкс. Ткань полностью гипоаллергенна, приятная и мягкая к телу, отлично пропускает воздух и моментально впитывает влагу. Быстро высыхает. Не линяет.',
        kaspi: 'https://l.kaspi.kz/shop/BaEnay2f1NSKX1r?sessionId=6aba73f8-a447-413b-a9b3-a20f88ecc1591795772632',
        size: "90×155см",
        color: "белый с коричневой каймой, сиреневое, синее, чёрное, серое",
        icon: "fas fa-bath",
        image: "images/polotence-12-1.webp",
        images: [
            "images/polotence-12-1.webp",
            "images/polotence-12-2.webp",
            "images/polotence-12-3.webp",
            "images/polotence-12-4.webp",
            "images/polotence-12-5.webp",
            "images/polotence-12-6.webp"
        ]
    },
    {
        id: 13,
        name: "Полотенце лицевое",
        price: 2100,
        category: "Полотенца",
        description: 'Премиальное качество класса люкс. Ткань полностью гипоаллергенна, приятная и мягкая к телу, отлично пропускает воздух и моментально впитывает влагу. Быстро высыхает. Не линяет.',
        kaspi: 'https://l.kaspi.kz/shop/4fCYwTRq3rnYPga?sessionId=6aba73f8-a447-413b-a9b3-a20f88ecc1591795772632',
        size: "45×85см",
        color: "синий, черный, фиолетовый, белое, серое",
        icon: "fas fa-bath",
        image: "images/polotence-13-1.webp",
        images: [
            "images/polotence-13-1.webp",
            "images/polotence-13-2.webp",
            "images/polotence-13-3.webp",
            "images/polotence-13-4.webp",
            "images/polotence-13-5.webp",
            "images/polotence-13-6.webp"
        ]
    },
    {
        id: 14,
        name: "Полотенце гигиеническое",
        price: 1100,
        category: "Полотенца",
        description: '100% хлопок, белый с коричневой каймой.',
        kaspi: 'https://l.kaspi.kz/shop/E6b4kWwv32tm5Qt?sessionId=6aba73f8-a447-413b-a9b3-a20f88ecc1591795772632',
        size: "30×30 см",
        color: "белый с коричневой каймой",
        icon: "fas fa-bath",
        image: "images/polotence-14-1.webp"
    },
    {
        id: 15,
        name: "Цветные комплекты полотенец",
        price: 11900,
        category: "Полотенца",
        description: 'Премиальный комплект полотенец класса люкс, изготовленный из 100% натурального хлопка. Ткань мягкая и приятная к телу, хорошо пропускает воздух и быстро впитывает влагу.',
        kaspi: 'https://l.kaspi.kz/shop/4BEfGiGkKnpLQMY?sessionId=6aba73f8-a447-413b-a9b3-a20f88ecc1591795772632',
        size: "90×155, 45×85, 30×30см",
        color: "белый с коричневой каймой",
        icon: "fas fa-bath",
        image: "images/polotence-15-1.webp",
        images: [
            "images/polotence-15-1.webp",
            "images/polotence-15-2.webp",
            "images/polotence-15-3.webp",
            "images/polotence-15-4.webp"
        ]
    },
    {
        id: 16,
        name: "Полотенце для ног",
        price: 2850,
        category: "Полотенца",
        description: 'Премиальное качество класса люкс. Ткань полностью гипоаллергенна, приятная и мягкая к телу, отлично пропускает воздух и моментально впитывает влагу. Быстро высыхает. Не линяет.',
        kaspi: 'https://l.kaspi.kz/shop/2FWet5TGh1RZyVy?sessionId=6aba73f8-a447-413b-a9b3-a20f88ecc1591795772632',
        size: "76×54, 80×53см",
        color: "белый, серый",
        icon: "fas fa-bath",
        image: "images/polotence-16-1.webp",
        images: [
            "images/polotence-16-1.webp",
            "images/polotence-16-2.webp"
        ]
    },

    // ХАЛАТЫ
    {
        id: 17,
        name: "Халат вафельный (взрослый)",
        price: 15000,
        category: "Халаты",
        description: 'Вафельный с крупной вафлей, 100% хлопка.',
        kaspi: 'https://l.kaspi.kz/shop/79c2LRnMD3h66Q5?sessionId=6aba73f8-a447-413b-a9b3-a20f88ecc1591795775025',
        size: "М-5XL",
        color: "белый, персиковый, голубой, серый",
        icon: "fas fa-tshirt",
        image: "images/halat-17-1.webp",
        images: [
            "images/halat-17-1.webp",
            "images/halat-17-2.webp",
            "images/halat-17-3.webp"
        ]
    },
    {
        id: 18,
        name: "Чалма банная вафельная из 100% хлопка",
        price: 1590,
        category: "Халаты",
        description: 'Удобно фиксируется на голове с помощью пуговицы.',
        kaspi: 'https://l.kaspi.kz/shop/Fyn2hWRT3N3BVw6?sessionId=6aba73f8-a447-413b-a9b3-a20f88ecc1591795775025',
        size: "L, XL",
        color: "белый, персиковая, голубая, серая",
        icon: "fas fa-tshirt",
        images: [
            "images/halat-18-1.webp",
            "images/halat-18-2.webp"
        ]
    },
    {
        id: 19,
        name: "Халат детский («Панда»)",
        price: 12500,
        category: "Халаты",
        description: 'Махровый детский халат с пандой на капюшоне. Премиальное качество класса люкс.',
        kaspi: 'https://l.kaspi.kz/shop/F6P1b4CCcTGdbF9?sessionId=6aba73f8-a447-413b-a9b3-a20f88ecc1591795775025',
        size: "S, M",
        color: "белый, персиковая, голубая, серая",
        icon: "fas fa-tshirt",
        image: "images/halat-19-1.webp",
        images: [
            "images/halat-19-1.webp",
            "images/halat-19-2.webp"
        ]
    },
    // КОВРИКИ
    {
        id: 39,
        name: "Коврик для ванной махровый",
        price: 9000,
        category: "Коврики",
        description: 'Коврик для ванной белый, махровый',
        kaspi: 'https://kaspi.kz/shop/p/zami-home-kovrik-123zb26-90x60-sm-hlopok-154335316/?m=30310525',
        size: "60×90 см",
        color: "белый",
        icon: "fas fa-rug",
        image: "images/kovrik-39-1.webp",
         images: [
            "images/kovrik-39-1.webp",
            "images/kovrik-39-2.webp",
            "images/kovrik-39-3.webp",
            "images/kovrik-39-4.webp"
        ]
    },
    {
        id: 40,
        name: "Коврик для ванной махровый",
        price: 6900,
        category: "Коврики",
        description: 'Коврик для ванны хорошо впитывает влагу, быстро сохнет.',
        kaspi: 'https://kaspi.kz/shop/p/zami-home-kovrik-123zb26-85x55-sm-viskoza-voilok-154335271/?c=710000000',
        size: "85×55 см",
        color: "белый",
        icon: "fas fa-rug",
        image: "images/kovrik-40-1.webp",
         images: [
            "images/kovrik-40-1.webp"
        ]
    },
    // ПОКРЫВАЛА-ОДЕЯЛА
    {
        id: 20,
        name: "Одеяло пуховое, гусиный пух 98%",
        price: 50900,
        category: "Одеяла",
        description: 'Одеяло пуховое, гусиный пух 98%. Премиальное качество класса люкс, полностью гипоаллергенно благодаря глубокой очистке сырья.',
        kaspi: 'https://l.kaspi.kz/shop/GgwKdQ7EmWG7HkU?sessionId=6aba73f8-a447-413b-a9b3-a20f88ecc1591795775025',
        size: "180×220см",
        color: "белый",
        icon: "fas fa-blanket",
        image: "images/odeyalo-20-1.webp",
        images: [
            "images/odeyalo-20-1.webp",
            "images/odeyalo-20-2.webp",
            "images/odeyalo-20-3.webp"
        ]
    },
    {
        id: 21,
        name: "Одеяло из холлофайбера",
        price: 18500,
        category: "Одеяла",
        description: 'Одеяло из холлофайбера. Премиальное качество класса люкс, полностью гипоаллергенный наполнитель.',
        kaspi: 'https://l.kaspi.kz/shop/GJKocxMUnUDbX7i?sessionId=6aba73f8-a447-413b-a9b3-a20f88ecc1591795772632',
        size: "50х200, 180х200, 210х200см",
        color: "белый",
        icon: "fas fa-blanket",
        image: "images/odeyalo-21-1.webp",
        images: [
            "images/odeyalo-21-1.webp",
            "images/odeyalo-21-2.webp",
            "images/odeyalo-21-3.webp"
        ]
    },
    {
        id: 22,
        name: "Одеяло-покрывало стёганое 2 в 1",
        price: 19200,
        priceFrom: true,
        category: "Покрывала",
        description: 'Чехол из 100% хлопка. Наполнение: обработанный шелкопряд.',
        kaspi: 'https://l.kaspi.kz/shop/CEjyxfwZF3WA854?sessionId=6aba73f8-a447-413b-a9b3-a20f88ecc1591795772632',
        size: "150×200, 180×220, 220×230см",
        color: "бежевый",
        icon: "fas fa-blanket",
        image: "images/pokryvalo-22-1.webp",
        images: [
            "images/pokryvalo-22-1.webp",
            "images/pokryvalo-22-2.webp",
            "images/pokryvalo-22-3.webp",
            "images/pokryvalo-22-4.webp"
        ]
    },
    {
        id: 23,
        name: "Покрывало-одеяло льняное",
        price: 35900,
        category: "Покрывала",
        description: 'Чехол: 100% лён. Наполнение: обработанный шелкопряд.',
        kaspi: 'https://l.kaspi.kz/shop/6ngzNopwvECCsQQ?sessionId=6aba73f8-a447-413b-a9b3-a20f88ecc1591795772632',
        size: "200×230см",
        color: "бежевый, светло-серый",
        icon: "fas fa-blanket",
        image: "images/pokryvalo-23-1.webp",
        images: [
            "images/pokryvalo-23-1.webp",
            "images/pokryvalo-23-2.webp"
        ]
    },
    {
        id: 24,
        name: "Одеяло облегчённое, кремовое",
        price: 19200,
        category: "Одеяла",
        description: 'Ткань из 100% хлопка. Наполнение: 80% хлопок / 20% холлофайбер.',
        kaspi: '',
        size: "150×200, 180×220, 220×230см",
        color: "Кремовое",
        icon: "fas fa-blanket",
        image: "images/odeyalo-24-1.webp",
        images: [
            "images/odeyalo-24-1.webp",
            "images/odeyalo-24-2.webp"
        ]
    },
    {
        id: 25,
        name: "Покрывало-одеяло стёганое",
        price: 19200,
        category: "Покрывала",
        description: 'Муслиновое покрывало-одеяло из 100% сжатого хлопка. Наполнение шелкопряд.',
        kaspi: '',
        size: "150×200, 180×220, 220×230см",
        color: "Кремовое",
        icon: "fas fa-blanket",
        image: "images/pokryvalo-25-1.webp",
        images: [
            "images/pokryvalo-25-1.webp"
        ]
    },
    {
        id: 26,
        name: "Покрывало-одеяло льняное с кружевом",
        price: 35900,
        category: "Покрывала",
        description: 'Чехол: 100% лён. Наполнение: обработанный шелкопряд.',
        kaspi: 'https://l.kaspi.kz/shop/ACY7q3cSxia2QrE?sessionId=6aba73f8-a447-413b-a9b3-a20f88ecc1591795772632',
        size: "200×230см",
        color: "айвори",
        icon: "fas fa-blanket",
        image: "images/pokryvalo-26-1.webp",
        images: [
            "images/pokryvalo-26-1.webp"
        ]
    },
    {
        id: 27,
        name: "Простыня на резинке из распушённого 100% хлопка",
        price: 10300,
        priceFrom: true,
        category: "Простыни",
        description: 'Простыня на резинке, распушённый 100% хлопок.',
        kaspi: 'https://l.kaspi.kz/shop/GWVaVMyqgLds8ft?sessionId=6aba73f8-a447-413b-a9b3-a20f88ecc1591795772632',
        size: "80×205+30, 90×205+30, 150×210+35, 160×210+35, 180×220+35, 200×220+35, 220×220+35, 220×240+35см",
        color: "Мята",
        icon: "fas fa-blanket",
        image: "images/prostynya-27-1.webp",
        images: [
            "images/prostynya-27-1.webp",
            "images/prostynya-27-2.webp",
            "images/prostynya-27-3.webp",
            "images/prostynya-27-4.webp",
            "images/prostynya-27-5.webp",
            "images/prostynya-27-6.webp",
            "images/prostynya-27-7.webp"
        ]
    },
    {
        id: 28,
        name: "Простыня без резинки из распушённого 100% хлопка, цвет «Мята»",
        price: 14800,
        priceFrom: true,
        category: "Простыни",
        description: 'Простыня из распушённого хлопка, цвет мяты. Премиальное качество класса люкс, полностью гипоаллергенна.',
        kaspi: 'https://kaspi.kz/shop/p/prostynja-zami-home-komplekt-konstruktor-iz-raspushennogo-hlopka-kz0462026bzb-160x265-hlopok-163375234/?m=30310525',
        size: "160×265, 170х265, 230х280, 240х280см",
        color: "Мята",
        icon: "fas fa-blanket",
        image: "images/prostynya-28-1.webp",
        images: [
            "images/prostynya-28-1.webp",
            "images/prostynya-28-2.webp",
            "images/prostynya-28-3.webp",
            "images/prostynya-28-4.webp"
        ]
    },
    {
        id: 29,
        name: "Простыня на резинке из страйп-сатина",
        price: 10900,
        priceFrom: true,
        category: "Простыни",
        description: 'Состав: 100% хлопок, плотность 400 нитей.',
        kaspi: 'https://l.kaspi.kz/shop/HTeTSEZuCAt3K5R?sessionId=6aba73f8-a447-413b-a9b3-a20f88ecc1591795772632',
        size: "90×205, 150×210, 160×210, 180×220, 200×220, 220×220см",
        color: "белый",
        icon: "fas fa-blanket",
        image: "images/prostynya-29-1.webp",
        images: [
            "images/prostynya-29-1.webp",
            "images/prostynya-29-2.webp",
            "images/prostynya-29-3.webp",
            "images/prostynya-29-4.webp",
            "images/prostynya-29-5.webp",
            "images/prostynya-29-6.webp"
        ]
    },
    {
        id: 30,
        name: "Простыня без резинки из страйп-сатина",
        price: 11500,
        priceFrom: true,
        category: "Простыни",
        description: 'Состав: 100% хлопок, плотность 400 нитей.',
        kaspi: 'https://l.kaspi.kz/shop/2n89hUDj1uVyeDp?sessionId=6aba73f8-a447-413b-a9b3-a20f88ecc1591795772632',
        size: "160×265, 170×265, 230×280, 240×280, 260×300, 300×300, 300×310см",
        color: "белый",
        icon: "fas fa-blanket",
        image: "images/prostynya-30-1.webp",
        images: [
            "images/prostynya-30-1.webp",
            "images/prostynya-30-2.webp",
            "images/prostynya-30-3.webp",
            "images/prostynya-30-4.webp",
            "images/prostynya-30-5.webp",
            "images/prostynya-30-6.webp",
            "images/prostynya-30-7.webp",
            "images/prostynya-30-8.webp",
            "images/prostynya-30-9.webp"
        ]
    },
    // КОВРИКИ
    {
        id: 31,
        name: "Наматрасники серии Organic Cleansing Bacteria",
        price: 8900,
        priceFrom: true,
        category: "Наматрасники",
        description: 'Сочетание роскоши и практичности: белоснежный верх из 100% хлопка — мягкий и дышащий. Наполнение из элитного шелкопрядного волокна класса А.',
        kaspi: 'https://l.kaspi.kz/shop/8AoTkiaMmgUxK7Z?sessionId=6aba73f8-a447-413b-a9b3-a20f88ecc1591795772632',
        size: "80×205; 90×205; 150×20; 160×205; 180×205; 200×205; 220×210 cм",
        color: "Белый",
        icon: "fas fa-blanket",
        image: "images/namatrasnik-31-1.webp",
        images: [
            "images/namatrasnik-31-1.webp",
            "images/namatrasnik-31-2.webp",
            "images/namatrasnik-31-3.webp",
            "images/namatrasnik-31-4.webp",
            "images/namatrasnik-31-5.webp",
            "images/namatrasnik-31-6.webp",
            "images/namatrasnik-31-7.webp"
        ]
    },
    // ПОДОДЕЯЛЬНИКИ
    {
        id: 32,
        name: "Пододеяльник двуспальный",
        price: 16900,
        priceFrom: true,
        category: "Пододеяльник",
        description: 'Двуспальный пододеяльник из 100% хлопка, цвет белый.',
        kaspi: 'https://l.kaspi.kz/shop/CtrrhyUaUCG9H1o?sessionId=6aba73f8-a447-413b-a9b3-a20f88ecc1591795781199',
        size: "150x220, 150x205, 160x220, 150x220, 200x220, 250x235, 200x225см",
        color: "Белый",
        icon: "fas fa-bed",
        image: "images/pododeyalnik-32-1.webp",
        images: [
            "images/pododeyalnik-32-1.webp",
            "images/pododeyalnik-32-2.webp",
            "images/pododeyalnik-32-3.webp",
            "images/pododeyalnik-32-4.webp",
            "images/pododeyalnik-32-5.webp",
            "images/pododeyalnik-32-6.webp"
        ]
    },
    {
        id: 33,
        name: "Пододеяльник из хлопка",
        price: 18900,
        priceFrom: true,
        category: "Пододеяльник",
        description: 'Распушённый 100% хлопок, плотность 350 нитей, цвет «Мята». Перед стиркой выверните пододеяльник наизнанку. Стирайте в стиральной машине при 30 °C на деликатном режиме со светлым бельём. Используйте мягкое средство для стирки без отбеливателя. После стирки расправьте изделие и высушите. При необходимости гладьте с изнаночной стороны.',
        kaspi: 'https://l.kaspi.kz/shop/ByqvrkYJDyNZHrd?sessionId=6aba73f8-a447-413b-a9b3-a20f88ecc1591795781199',
        size: "180x210, 220x225, 160x210, 200x210, 160x220, 230x225, 150x220см",
        color: "Мятный",
        icon: "fas fa-bed",
        image: "images/pododeyalnik-33-1.webp",
        images: [
            "images/pododeyalnik-33-1.webp",
            "images/pododeyalnik-33-2.webp",
            "images/pododeyalnik-33-3.webp",
            "images/pododeyalnik-33-4.webp",
            "images/pododeyalnik-33-5.webp",
            "images/pododeyalnik-33-6.webp"
        ]
    },
];

let cart = [];
let cartCount = 0;
let cartTotal = 0;
let currentFilter = 'all';

// Запоминаем выбранную фотографию каждого товара
const productImageIndexes = {};

document.addEventListener('DOMContentLoaded', function () {
    displayProducts();
    initMap();
    updateCartCount();

    window.addEventListener('click', function (event) {
        const modal = document.getElementById('cartModal');

        if (event.target === modal) {
            closeCart();
        }
    });
});


// ОТОБРАЖЕНИЕ ТОВАРОВ
function displayProducts(filteredProducts = products) {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; color: var(--text-light);">
                <i class="fas fa-box-open" style="font-size: 60px; margin-bottom: 20px; color: var(--gold-light);"></i>
                <h3 style="margin-bottom: 15px; color: var(--text-dark);">${currentFilter === "Наматрасники" ? "Раздел наматрасников пока пуст" : "В этой категории пока нет товаров"}</h3>
                <p>${currentFilter === "Наматрасники" ? "Добавьте товары в категорию «Наматрасники», чтобы они появились здесь." : "Выберите другую категорию, чтобы посмотреть товары."}</p>
                <button onclick="resetFilters()" class="btn-primary" style="margin-top: 20px;">
                    <i class="fas fa-redo"></i> Сбросить фильтры
                </button>
            </div>
        `;
        return;
    }

    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';

        const productImages = product.images || (product.image ? [product.image] : []);
        const currentImageIndex = productImageIndexes[product.id] || 0;

        const imageContent = productImages.length > 0
            ? `
                <div class="product-gallery">
                    <img
                        id="product-image-${product.id}"
                        src="${productImages[currentImageIndex]}"
                        alt="${product.name}"
                        class="product-main-image"
                        loading="lazy"
                        decoding="async"
                    >

                    ${productImages.length > 1 ? `
                        <button class="gallery-arrow gallery-prev"
                            type="button"
                            aria-label="Предыдущее фото"
                            onclick="changeProductImage(${product.id}, -1)">
                            &#10094;
                        </button>

                        <button class="gallery-arrow gallery-next"
                            type="button"
                            aria-label="Следующее фото"
                            onclick="changeProductImage(${product.id}, 1)">
                            &#10095;
                        </button>

                        <div class="gallery-counter" id="gallery-counter-${product.id}">
                            ${currentImageIndex + 1} / ${productImages.length}
                        </div>
                    ` : ''}
                </div>
            `
            : `<i class="${product.icon}"></i>`;

        productCard.innerHTML = `
            <div class="product-img">
                ${imageContent}
                ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
            </div>

            <div class="product-info">
                <div class="product-category">${product.category}</div>

                <h3 class="product-title">${product.name}</h3>

                <p class="product-description">${product.description}${product.kaspi ? ` <a href="${product.kaspi}" target="_blank" rel="noopener">Kaspi</a>` : ''}</p>

                <div class="product-details">
                    <span>
                        <i class="fas fa-ruler-combined"></i>
                        ${product.size}
                    </span>

                    <span>
                        <i class="fas fa-palette"></i>
                        ${product.color}
                    </span>
                </div>

                <div class="product-price">
                    ${product.priceFrom ? 'от ' : ''}${product.price.toLocaleString()} ₸
                </div>

                <div class="product-actions">
                    <button class="btn-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-bag"></i> В корзину
                    </button>
                </div>
            </div>
        `;

        productsGrid.appendChild(productCard);
    });
}


// ПЕРЕКЛЮЧЕНИЕ ФОТОГРАФИЙ
function changeProductImage(productId, direction) {
    const product = products.find(item => item.id === productId);

    if (!product) return;

    const images = product.images || (product.image ? [product.image] : []);

    if (images.length <= 1) return;

    let index = productImageIndexes[productId] || 0;

    index = (index + direction + images.length) % images.length;

    productImageIndexes[productId] = index;

    const imageElement = document.getElementById(`product-image-${productId}`);
    const counterElement = document.getElementById(`gallery-counter-${productId}`);

    if (imageElement) {
        imageElement.src = images[index];
    }

    if (counterElement) {
        counterElement.textContent = `${index + 1} / ${images.length}`;
    }
}


// СБРОС ФИЛЬТРОВ
function resetFilters() {
    currentFilter = 'all';

    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach((btn, index) => {
        btn.classList.toggle('active', index === 0);
    });

    displayProducts(products);
}


// ФИЛЬТРАЦИЯ ТОВАРОВ ПО КАТЕГОРИЯМ
function filterProducts(category, buttonElement) {
    currentFilter = category;

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn === buttonElement);
    });

    const filteredProducts = category === 'all'
        ? products
        : products.filter(product => product.category === category);

    displayProducts(filteredProducts);
}


// КАРТА
function initMap() {
    DG.then(function () {
        const map = DG.map('map2gis', {
            center: [51.141330, 71.492404],
            zoom: 16
        });

        DG.marker([51.141330, 71.492404]).addTo(map)
            .bindPopup(`
                <b>Zami Home Factory</b><br>
                <i class="fas fa-heart" style="color: var(--gold-primary);" aria-hidden="true"></i> Традиции и стиль в каждом изделии<br>
                🍃 100% эко-материалы<br><br>
                <b>Адрес:</b> г. Астана, ул. Борили, 42<br>
                <b>Телефон:</b> +7 700 096 22 66<br>
                <b>Время работы:</b> 10:00–19:00
            `)
            .openPopup();

    }).catch(function (error) {
        console.log('Ошибка загрузки карты:', error);

        document.getElementById('map2gis').innerHTML = `
            <div style="height: 400px; display: flex; align-items: center; justify-content: center; background-color: var(--gray-light); color: var(--text-light); border-radius: 12px;">
                <div style="text-align: center;">
                    <i class="fas fa-map-marker-alt" style="font-size: 50px; margin-bottom: 15px; color: var(--gold-light);"></i>
                    <h3>Наш адрес:</h3>
                    <p><strong>г. Астана, ул. Борили, 42</strong></p>
                    <p>Для просмотра карты требуется интернет-соединение</p>
                </div>
            </div>
        `;
    });
}


// ДОБАВЛЕНИЕ В КОРЗИНУ
function addToCart(productId) {
    const product = products.find(p => p.id === productId);

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    cartCount++;
    cartTotal += product.price;

    updateCartCount();

    showNotification(`"${product.name}" добавлен в корзину!`);
}


// ОБНОВЛЕНИЕ КОРЗИНЫ
function updateCartCount() {
    document.getElementById('cartCount').textContent = cartCount;
    document.getElementById('cartTotal').textContent = cartTotal.toLocaleString();
}


// ОТКРЫТИЕ КОРЗИНЫ
function openCart() {
    const modal = document.getElementById('cartModal');
    const cartItems = document.getElementById('cartItems');

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div style="text-align: center; padding: 40px 20px; color: var(--text-light);">
                <i class="fas fa-shopping-bag" style="font-size: 60px; margin-bottom: 20px; color: var(--gold-light);"></i>
                <h3 style="margin-bottom: 15px; color: var(--text-dark);">Корзина пуста</h3>
                <p>Добавьте товары из каталога</p>
                <button onclick="closeCart()" class="btn-primary" style="margin-top: 20px;">
                    <i class="fas fa-shopping-bag"></i> Перейти к покупкам
                </button>
            </div>
        `;
    } else {
        cartItems.innerHTML = '';

        cart.forEach(item => {
            const cartItem = document.createElement('div');

            cartItem.className = 'cart-item';

            cartItem.innerHTML = `
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.description}</p>

                    <div class="cart-item-details">
                        <span><i class="fas fa-ruler-combined"></i> ${item.size}</span> |
                        <span><i class="fas fa-palette"></i> ${item.color}</span>
                    </div>
                </div>

                <div class="cart-item-price">
                    <div class="price">${(item.price * item.quantity).toLocaleString()} ₸</div>
                    <div class="quantity">${item.price.toLocaleString()} ₸ × ${item.quantity} шт.</div>
                    ${item.priceFrom ? '<div class="quantity">Цена зависит от размера</div>' : ''}
                </div>

                <button class="remove-item" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-times"></i>
                </button>
            `;

            cartItems.appendChild(cartItem);
        });
    }

    modal.style.display = 'block';
}


// ЗАКРЫТИЕ КОРЗИНЫ
function closeCart() {
    document.getElementById('cartModal').style.display = 'none';
}


// УДАЛЕНИЕ ИЗ КОРЗИНЫ
function removeFromCart(productId) {
    const itemIndex = cart.findIndex(item => item.id === productId);

    if (itemIndex !== -1) {
        const item = cart[itemIndex];

        cartCount -= item.quantity;
        cartTotal -= item.price * item.quantity;

        cart.splice(itemIndex, 1);

        updateCartCount();

        openCart();
    }
}


// ОФОРМЛЕНИЕ ЗАКАЗА
function checkout() {
    if (cart.length === 0) {
        showNotification('Корзина пуста! Добавьте товары перед оформлением заказа.', 'warning');
        return;
    }

    const lines = [
        '*ЗАКАЗ С САЙТА ZAMI HOME FACTORY*',
        '',
        '*СОСТАВ ЗАКАЗА:*'
    ];

    cart.forEach((item, index) => {
        lines.push(
            `*${index + 1}. ${item.name}*`,
            `Размер: ${item.size}`,
            `Цвет: ${item.color}`,
            `${item.price.toLocaleString('ru-RU')} ₸ × ${item.quantity} шт. = ${(item.price * item.quantity).toLocaleString('ru-RU')} ₸`,
            ...(item.priceFrom ? ['Цена за наименьший размер. Нужный размер: ________'] : []),
            ''
        );
    });

    lines.push(
        `*ИТОГО: ${cart.some(item => item.priceFrom) ? 'от ' : ''}${cartTotal.toLocaleString('ru-RU')} ₸*`,
        '',
        '*КОНТАКТНЫЕ ДАННЫЕ:*',
        'Имя: ________',
        'Телефон: ________',
        'Адрес доставки: ________',
        '',
        '*СПОСОБ ДОСТАВКИ:*',
        '□ Самовывоз (ул. Борили, 42, Астана)',
        '□ Kaspi Доставка',
        '□ По Астане (бесплатно от 25 000 ₸)',
        '□ Казпочта (предоплата, доставка за счёт покупателя)',
        '',
        '*СПОСОБ ОПЛАТЫ:*',
        '□ Kaspi магазин',
        '□ Терминал',
        '□ Перевод по номеру телефона',
        '□ Расчётный счёт',
        '□ Наличные',
        '',
        'Сайт: zami-home.kz'
    );

    const phoneNumber = '77000962266';

    // Кодируем весь текст: иначе символы & и # обрывают сообщение
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank');

    showNotification('Заказ отправлен в WhatsApp! Заполните ваши контактные данные.', 'success');
}


// УВЕДОМЛЕНИЯ
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');

    notification.textContent = message;
    notification.className = 'notification';

    let bgColor = 'var(--gold-primary)';

    if (type === 'warning') bgColor = '#ff9800';
    if (type === 'info') bgColor = '#2196f3';
    if (type === 'success') bgColor = '#4CAF50';

    notification.style.backgroundColor = bgColor;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';

        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 300);

    }, 4000);
}
