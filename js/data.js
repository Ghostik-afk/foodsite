// Data module - loads and caches recipes from JSON
// Falls back to inline data if fetch fails (e.g., opened via file://)
const DATA = {
  recipes: null,
  cacheKey: 'recipes_data',

  // ===== INLINE DATA (fallback when JSON fails to load) =====
  INLINE: [
    {
      id:1,title:"Салат «Цезарь» с курицей",category:"salad",time:25,difficulty:"easy",calories:380,servings:2,
      image:"https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800",
      description:"Классический салат «Цезарь» с хрустящими листьями салата романо, сочной обжаренной куриной грудкой и домашним соусом.",
      ingredients:[
        {name:"Куриная грудка",amount:300,unit:"г"},{name:"Салат романо",amount:150,unit:"г"},
        {name:"Пармезан",amount:50,unit:"г"},{name:"Сухарики",amount:80,unit:"г"},
        {name:"Чеснок",amount:1,unit:"зуб."},{name:"Оливковое масло",amount:3,unit:"ст.л."},
        {name:"Горчица дижонская",amount:1,unit:"ч.л."},{name:"Лимонный сок",amount:1,unit:"ст.л."}
      ],
      steps:[
        {text:"Посолите и поперчите куриную грудку. Обжарьте на гриле или сковороде по 4–5 минут с каждой стороны до золотистой корочки. Дайте отдохнуть 5 минут, нарежьте полосками.",image:""},
        {text:"Разрежьте салат романо пополам вдоль, промойте и обсушите. Крупно нарвите листья.",image:""},
        {text:"Приготовьте соус: раздавите чеснок, смешайте с оливковым маслом, горчицей и лимонным соком.",image:""},
        {text:"Выложите салат на тарелки, сверху — курицу и сухарики. Полейте соусом, посыпьте пармезаном.",image:""}
      ],
      views:4520,featured:true
    },
    {
      id:2,title:"Борщ с говядиной",category:"soup",time:120,difficulty:"medium",calories:290,servings:8,
      image:"https://images.unsplash.com/photo-1603894584373-5ac82a2b5f92?w=800",
      description:"Настоящий борщ — гордость восточнославянской кухни. Насыщенный, ароматный, с нежной говядиной.",
      ingredients:[
        {name:"Говядина на кости",amount:600,unit:"г"},{name:"Свёкла",amount:2,unit:"шт"},
        {name:"Капуста белокочанная",amount:300,unit:"г"},{name:"Картофель",amount:4,unit:"шт"},
        {name:"Морковь",amount:2,unit:"шт"},{name:"Лук репчатый",amount:2,unit:"шт"},
        {name:"Чеснок",amount:4,unit:"зуб."},{name:"Томатная паста",amount:2,unit:"ст.л."},
        {name:"Лавровый лист",amount:2,unit:"шт"},{name:"Сметана",amount:100,unit:"г"}
      ],
      steps:[
        {text:"Залейте говядину холодной водой, доведите до кипения. Слейте воду, залейте свежей (3 л). Варите 1.5–2 часа.",image:""},
        {text:"Процедите бульон. Мясо нарежьте кусочками, овощи — соломкой и кубиками.",image:""},
        {text:"Обжарьте лук и морковь, добавьте свёклу и томатную пасту. Готовьте 5 минут.",image:""},
        {text:"Добавьте в бульон картофель, через 5 минут — капусту. Через 10 минут — зажарку и мясо.",image:""},
        {text:"Добавьте чеснок, лавровый лист, посолите. Варите 10 минут. Дайте настояться 20 минут.",image:""}
      ],
      views:7890,featured:true
    },
    {
      id:3,title:"Паста Карбонара",category:"pasta",time:25,difficulty:"medium",calories:520,servings:2,
      image:"https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800",
      description:"Классическая римская паста с хрустящим гуанчиале и сливочным соусом из яичных желтков и пармезана.",
      ingredients:[
        {name:"Спагетти",amount:200,unit:"г"},{name:"Гуанчиале",amount:100,unit:"г"},
        {name:"Яичные желтки",amount:4,unit:"шт"},{name:"Пармезан",amount:80,unit:"г"},
        {name:"Чёрный перец",amount:1,unit:"ч.л."}
      ],
      steps:[
        {text:"Отварите спагетти до аль денте, сохраните 150 мл воды.",image:""},
        {text:"Обжарьте гуанчиале на сухой сковороде 5–7 минут до хрустящей корочки.",image:""},
        {text:"Смешайте желтки с натёртым пармезаном и перцем.",image:""},
        {text:"Снимите пасту с огня, добавьте к гуанчиале. Влейте яичную смесь, мешайте, подливая воду.",image:""},
        {text:"Подавайте сразу, посыпав пармезаном и перцем.",image:""}
      ],
      views:6230,featured:true
    },
    {
      id:4,title:"Тирамису",category:"dessert",time:40,difficulty:"hard",calories:420,servings:8,
      image:"https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800",
      description:"Воздушный итальянский десерт с маскарпоне, эспрессо и какао.",
      ingredients:[
        {name:"Маскарпоне",amount:500,unit:"г"},{name:"Савоярди",amount:200,unit:"г"},
        {name:"Яйца",amount:4,unit:"шт"},{name:"Сахар",amount:100,unit:"г"},
        {name:"Эспрессо",amount:300,unit:"мл"},{name:"Какао-порошок",amount:3,unit:"ст.л."},
        {name:"Амаретто",amount:50,unit:"мл"}
      ],
      steps:[
        {text:"Заварите эспрессо, добавьте амаретто, остудите.",image:""},
        {text:"Взбейте желтки с сахаром добела, добавьте маскарпоне.",image:""},
        {text:"Взбейте белки в пену, аккуратно введите в массу.",image:""},
        {text:"Обмакните савоярди в кофе (1–2 сек), выложите слоем. Нанесите крем. Повторите.",image:""},
        {text:"Охлаждайте 6+ часов. Перед подачей посыпьте какао.",image:""}
      ],
      views:8920,featured:true
    },
    {
      id:5,title:"Стейк Рибай",category:"meat",time:30,difficulty:"hard",calories:650,servings:1,
      image:"https://images.unsplash.com/photo-1546833998-877b37c2e4c6?w=800",
      description:"Сочный стейк из мраморной говядины с золотистой корочкой.",
      ingredients:[
        {name:"Стейк Рибай",amount:350,unit:"г"},{name:"Сливочное масло",amount:30,unit:"г"},
        {name:"Чеснок",amount:3,unit:"зуб."},{name:"Розмарин",amount:2,unit:"веточки"},
        {name:"Соль морская",amount:1.5,unit:"ч.л."},{name:"Чёрный перец",amount:0.5,unit:"ч.л."}
      ],
      steps:[
        {text:"Достаньте стейк за 30 мин до готовки. Обсушите, обильно посолите и поперчите.",image:""},
        {text:"Разогрейте сковороду до максимума. Обжарьте стейк 2–3 мин с каждой стороны.",image:""},
        {text:"Добавьте масло, чеснок, розмарин. Поливайте стейк 2–3 минуты.",image:""},
        {text:"Дайте отдохнуть 5–7 минут. Нарежьте поперёк волокон.",image:""}
      ],
      views:4150,featured:false
    },
    {
      id:6,title:"Греческий салат",category:"salad",time:15,difficulty:"easy",calories:220,servings:4,
      image:"https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800",
      description:"Летний салат с огурцами, помидорами черри и солёной фетой.",
      ingredients:[
        {name:"Помидоры черри",amount:250,unit:"г"},{name:"Огурец",amount:2,unit:"шт"},
        {name:"Красный лук",amount:1,unit:"шт"},{name:"Фета",amount:200,unit:"г"},
        {name:"Маслины",amount:100,unit:"г"},{name:"Оливковое масло",amount:4,unit:"ст.л."},
        {name:"Орегано",amount:1,unit:"ч.л."}
      ],
      steps:[
        {text:"Разрежьте помидоры пополам, огурцы — крупными полукольцами.",image:""},
        {text:"Тонко нарежьте лук полукольцами.",image:""},
        {text:"Выложите овощи и маслины. Сверху — цельный кусок феты.",image:""},
        {text:"Полейте маслом, посыпьте орегано. Не перемешивайте.",image:""}
      ],
      views:3680,featured:false
    },
    {
      id:7,title:"Шоколадный фондан",category:"dessert",time:25,difficulty:"medium",calories:380,servings:4,
      image:"https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=800",
      description:"Французский десерт с жидким шоколадным центром и хрустящей корочкой.",
      ingredients:[
        {name:"Тёмный шоколад 70%",amount:150,unit:"г"},{name:"Сливочное масло",amount:100,unit:"г"},
        {name:"Яйца",amount:3,unit:"шт"},{name:"Сахар",amount:80,unit:"г"},
        {name:"Мука",amount:50,unit:"г"}
      ],
      steps:[
        {text:"Разогрейте духовку до 200°C. Смажьте формочки маслом и присыпьте мукой.",image:""},
        {text:"Растопите шоколад с маслом на водяной бане, остудите.",image:""},
        {text:"Взбейте яйца с сахаром, добавьте шоколад и муку.",image:""},
        {text:"Разлейте по формочкам (2/3 объёма). Выпекайте 10–12 минут.",image:""},
        {text:"Дайте 1 минуту постоять, переверните на тарелки. Сразу подавайте!",image:""}
      ],
      views:5340,featured:false
    },
    {
      id:8,title:"Бургер с беконом и сыром",category:"meat",time:35,difficulty:"easy",calories:750,servings:2,
      image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
      description:"Сочный домашний бургер с хрустящим беконом и расплавленным чеддером.",
      ingredients:[
        {name:"Говяжий фарш",amount:400,unit:"г"},{name:"Бекон",amount:150,unit:"г"},
        {name:"Сыр Чеддер",amount:100,unit:"г"},{name:"Булочки для бургеров",amount:2,unit:"шт"},
        {name:"Лук",amount:1,unit:"шт"},{name:"Помидор",amount:1,unit:"шт"},
        {name:"Майонез",amount:3,unit:"ст.л."},{name:"Горчица",amount:1,unit:"ст.л."}
      ],
      steps:[
        {text:"Сформируйте котлеты, посолите и поперчите. Жарьте 4–5 мин с каждой стороны.",image:""},
        {text:"Обжарьте бекон до хрустящего. Подсушите булочки.",image:""},
        {text:"Смешайте майонез с горчицей.",image:""},
        {text:"Соберите: булочка → соус → салат → котлета → сыр → бекон → овощи → соус → булочка.",image:""}
      ],
      views:6890,featured:false
    },
    {
      id:9,title:"Гуакамоле",category:"vegan",time:10,difficulty:"easy",calories:160,servings:4,
      image:"https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=800",
      description:"Мексиканский соус из авокадо с лаймом, кориандром и чили.",
      ingredients:[
        {name:"Авокадо спелые",amount:2,unit:"шт"},{name:"Лайм",amount:1,unit:"шт"},
        {name:"Лук красный",amount:0.5,unit:"шт"},{name:"Кинза свежая",amount:2,unit:"ст.л."},
        {name:"Помидор",amount:1,unit:"шт"},{name:"Перец халапеньо",amount:1,unit:"шт"}
      ],
      steps:[
        {text:"Разрежьте авокадо, удалите косточку. Разомните вилкой.",image:""},
        {text:"Мелко нарежьте лук, помидор, халапеньо и кинзу.",image:""},
        {text:"Смешайте всё с соком лайма и солью. Попробуйте.",image:""}
      ],
      views:2340,featured:false
    },
    {
      id:10,title:"Сырный суп",category:"soup",time:40,difficulty:"easy",calories:320,servings:4,
      image:"https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800",
      description:"Нежнейший крем-суп с плавленым сыром, курицей и гренками.",
      ingredients:[
        {name:"Куриное филе",amount:300,unit:"г"},{name:"Плавленый сыр",amount:200,unit:"г"},
        {name:"Картофель",amount:3,unit:"шт"},{name:"Морковь",amount:1,unit:"шт"},
        {name:"Лук",amount:1,unit:"шт"},{name:"Чеснок",amount:2,unit:"зуб."},
        {name:"Сливки 20%",amount:100,unit:"мл"}
      ],
      steps:[
        {text:"Обжарьте курицу, добавьте нарезанные овощи. Залейте водой, варите 20 мин.",image:""},
        {text:"Добавьте плавленый сыр, помешивайте до растворения. Влейте сливки.",image:""},
        {text:"Пробейте блендером до однородности. Подавайте с гренками.",image:""}
      ],
      views:4120,featured:false
    },
    {
      id:11,title:"Песто из базилика",category:"vegan",time:15,difficulty:"easy",calories:460,servings:4,
      image:"https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800",
      description:"Яркий итальянский соус из базилика, кедровых орехов и пармезана.",
      ingredients:[
        {name:"Базилик свежий",amount:100,unit:"г"},{name:"Кедровые орехи",amount:50,unit:"г"},
        {name:"Пармезан",amount:60,unit:"г"},{name:"Чеснок",amount:2,unit:"зуб."},
        {name:"Оливковое масло",amount:100,unit:"мл"}
      ],
      steps:[
        {text:"Обжарьте кедровые орехи 2–3 мин до золотистости.",image:""},
        {text:"В блендере смешайте базилик, орехи, чеснок и пармезан.",image:""},
        {text:"Влейте масло, измельчите до однородности.",image:""},
        {text:"Смешайте с пастой, добавив немного воды от варки.",image:""}
      ],
      views:3890,featured:false
    },
    {
      id:12,title:"Чизкейк Нью-Йорк",category:"dessert",time:90,difficulty:"hard",calories:450,servings:10,
      image:"https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800",
      description:"Кремовый, нежный чизкейк с бархатной текстурой и лёгкой кислинкой.",
      ingredients:[
        {name:"Сливочный сыр",amount:700,unit:"г"},{name:"Сахар",amount:200,unit:"г"},
        {name:"Яйца",amount:5,unit:"шт"},{name:"Сметана",amount:200,unit:"г"},
        {name:"Ванильный экстракт",amount:1,unit:"ч.л."},{name:"Печенье",amount:200,unit:"г"},
        {name:"Сливочное масло",amount:80,unit:"г"}
      ],
      steps:[
        {text:"Смешайте измельчённое печенье с маслом, утрамбуйте в форму.",image:""},
        {text:"Взбейте сыр с сахаром, добавьте яйца по одному.",image:""},
        {text:"Добавьте сметану и ваниль. Вылейте на основу.",image:""},
        {text:"Выпекайте на водяной бане при 160°C — 60–70 минут.",image:""},
        {text:"Остудите в духовке 1 час, затем в холодильнике 4+ часа.",image:""}
      ],
      views:5670,featured:false
    },
    {
      id:13,title:"Шаурма с курицей",category:"meat",time:45,difficulty:"medium",calories:580,servings:3,
      image:"https://images.unsplash.com/photo-1561651823-34feb02250e4?w=800",
      description:"Домашняя шаурма — хрустящий лаваш, сочная курица, свежие овощи.",
      ingredients:[
        {name:"Куриное филе",amount:500,unit:"г"},{name:"Лаваш тонкий",amount:3,unit:"шт"},
        {name:"Капуста",amount:200,unit:"г"},{name:"Морковь по-корейски",amount:100,unit:"г"},
        {name:"Огурец",amount:1,unit:"шт"},{name:"Помидор",amount:1,unit:"шт"},
        {name:"Чеснок",amount:3,unit:"зуб."},{name:"Майонез",amount:3,unit:"ст.л."},
        {name:"Кетчуп",amount:2,unit:"ст.л."},{name:"Специя для шаурмы",amount:1,unit:"ст.л."}
      ],
      steps:[
        {text:"Нарежьте курицу полосками, замаринуйте в специях на 20 мин. Обжарьте до готовности.",image:""},
        {text:"Мелко нашинкуйте капусту, нарежьте овощи соломкой.",image:""},
        {text:"Смешайте майонез, кетчуп и чеснок — соус готов.",image:""},
        {text:"Выложите на лаваш слоями: капуста, морковь, овощи, курица. Заверните.",image:""},
        {text:"Подрумяньте на сковороде по 1–2 мин с каждой стороны.",image:""}
      ],
      views:7230,featured:false
    },
    {
      id:14,title:"Окрошка на кефире",category:"soup",time:20,difficulty:"easy",calories:180,servings:4,
      image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
      description:"Освежающий летний суп на кефире с колбасой и свежими огурцами.",
      ingredients:[
        {name:"Кефир 2.5%",amount:1000,unit:"мл"},{name:"Колбаса варёная",amount:300,unit:"г"},
        {name:"Огурцы",amount:3,unit:"шт"},{name:"Яйца варёные",amount:4,unit:"шт"},
        {name:"Картофель варёный",amount:3,unit:"шт"},{name:"Редис",amount:6,unit:"шт"},
        {name:"Укроп",amount:1,unit:"пучок"},{name:"Сметана",amount:4,unit:"ст.л."}
      ],
      steps:[
        {text:"Нарежьте все овощи и колбасу мелкими кубиками.",image:""},
        {text:"Натрите яйца на тёрке, мелко нарежьте укроп.",image:""},
        {text:"Смешайте в кастрюле, залейте кефиром. Добавьте сметану.",image:""},
        {text:"Охладите 30 минут. Подавайте холодной.",image:""}
      ],
      views:3120,featured:false
    },
    {
      id:15,title:"Плов со свининой",category:"meat",time:60,difficulty:"medium",calories:420,servings:6,
      image:"https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=800",
      description:"Ароматный рассыпчатый плов со свининой, морковью и луком.",
      ingredients:[
        {name:"Свинина",amount:600,unit:"г"},{name:"Рис длиннозёрный",amount:400,unit:"г"},
        {name:"Морковь",amount:3,unit:"шт"},{name:"Лук",amount:2,unit:"шт"},
        {name:"Чеснок",amount:1,unit:"головка"},{name:"Растительное масло",amount:80,unit:"мл"},
        {name:"Зира",amount:1,unit:"ч.л."},{name:"Куркума",amount:0.5,unit:"ч.л."}
      ],
      steps:[
        {text:"Замочите рис на 30 минут, промойте до прозрачной воды.",image:""},
        {text:"Обжарьте мясо до корочки, добавьте лук и морковь.",image:""},
        {text:"Влейте воду (на 1 см выше), доведите до кипения. Добавьте специи.",image:""},
        {text:"Выложите рис ровным слоем, воткните головку чеснока. Накройте.",image:""},
        {text:"Готовьте на минимальном огне 25–30 мин. Дайте постоять 10 мин.",image:""}
      ],
      views:4780,featured:false
    }
  ],

  // ===== LOAD =====
  async load() {
    if (this.recipes) return this.recipes;

    // Try cache first
    const cached = sessionStorage.getItem(this.cacheKey);
    if (cached) {
      try { this.recipes = JSON.parse(cached); return this.recipes; } catch (_) {}
    }

    // Try fetch (works with server)
    try {
      const response = await fetch('data/recipes.json');
      if (response.ok) {
        this.recipes = await response.json();
        sessionStorage.setItem(this.cacheKey, JSON.stringify(this.recipes));
        return this.recipes;
      }
    } catch (_) {}

    // Fallback: use inline data
    this.recipes = this.INLINE;
    return this.recipes;
  },

  getById(id) {
    if (!this.recipes) return null;
    return this.recipes.find(r => r.id === parseInt(id));
  },

  getByCategory(category) {
    if (!this.recipes) return [];
    return this.recipes.filter(r => r.category === category);
  },

  getFeatured() {
    if (!this.recipes) return [];
    return this.recipes.filter(r => r.featured);
  },

  getMostViewed() {
    if (!this.recipes || this.recipes.length === 0) return null;
    return [...this.recipes].sort((a, b) => (b.views||0) - (a.views||0))[0];
  },

  getLatest(limit = 6) {
    if (!this.recipes) return [];
    return [...this.recipes].reverse().slice(0, limit);
  },

  search(query) {
    if (!this.recipes || !query) return this.recipes;
    const q = query.toLowerCase();
    return this.recipes.filter(r =>
      r.title.toLowerCase().includes(q) ||
      (r.description && r.description.toLowerCase().includes(q))
    );
  }
};