export type MenuSectionId = 'pizza' | 'bakery' | 'deli' | 'drinks';

export type PageId =
  | 'home'
  | 'pizza'
  | 'bakery'
  | 'deli'
  | 'drinks'
  | 'promos'
  | 'about';

export interface MenuSection {
  id: MenuSectionId;
  indexLabel: string;
  navLabel: string;
  title: string;
  subtitle: string;
}

export interface MenuItem {
  id: string;
  sectionId: MenuSectionId | 'promos';
  categoryLabel: string;
  name: string;
  weight: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  note?: string;
  isBestseller?: boolean;
  isNew?: boolean;
}

export const HERO_IMAGE = '/src/assets/images/hero_woodfired_pizza_1795803629489.jpg';

export const MENU_SECTIONS: MenuSection[] = [
  {
    id: 'pizza',
    indexLabel: '01',
    navLabel: 'Піца',
    title: 'Піца з печі',
    subtitle: 'На тісті тривалої ферментації з італійським борошном',
  },
  {
    id: 'bakery',
    indexLabel: '02',
    navLabel: 'Випічка та хліб',
    title: 'Свіжа випічка та хліб на заквасці',
    subtitle:
      'Випікаємо щоранку зі справжнього вершкового масла та живої закваски',
  },
  {
    id: 'deli',
    indexLabel: '03',
    navLabel: 'Делікатеси',
    title: 'Італійські делікатеси та сири',
    subtitle: 'Добірні сири, м’ясні делікатеси та антипасті до вашого столу',
  },
  {
    id: 'drinks',
    indexLabel: '04',
    navLabel: 'Напої',
    title: 'Напої та кава',
    subtitle: 'Ідеальне доповнення до випічки та піци',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Section 1: Піца з печі
  {
    id: 'pizza-margherita',
    sectionId: 'pizza',
    categoryLabel: 'Піца з печі',
    name: 'Піца «Маргарита»',
    weight: '420 г · 30 см',
    description:
      'Томати Сан-Марцано, ніжна моцарела фьор ді латте, свіже листя базиліку та оливкова олія Extra Virgin.',
    price: 245,
    image: '/src/assets/images/pizza_margherita_1795801892473.jpg',
    note: 'Хіт пекарні',
    isBestseller: true,
  },
  {
    id: 'pizza-pepperoni',
    sectionId: 'pizza',
    categoryLabel: 'Піца з печі',
    name: 'Піца «Пепероні»',
    weight: '460 г · 30 см',
    description:
      'Пікантна італійська салямі пепероні, моцарела, ароматний томатний соус, дикий орегано та крапля меду з чилі.',
    price: 295,
    image: '/src/assets/images/pizza_pepperoni_1795801893083.jpg',
    isBestseller: true,
  },
  {
    id: 'pizza-quattro-formaggi',
    sectionId: 'pizza',
    categoryLabel: 'Піца з печі',
    name: 'Піца «Чотири сири»',
    weight: '440 г · 30 см',
    description:
      'Моцарела фьор ді латте, горгонзола піканте, витриманий пармезан 24 міс., таледжо та свіжомелений чорний перець.',
    price: 310,
    image: '/src/assets/images/pizza_quattro_formaggi_1795801893338.jpg',
    isNew: true,
  },
  {
    id: 'pizza-prosciutto-rucola',
    sectionId: 'pizza',
    categoryLabel: 'Піца з печі',
    name: 'Піца «Прошуто та рукола»',
    weight: '470 г · 30 см',
    description:
      'Тонкі слайси прошуто крудо, свіжа рукола, пластівці пармезану, томатна основа та моцарела.',
    price: 335,
    image: '/src/assets/images/pizza_prosciutto_rucola_1795802187186.jpg',
    note: 'Від шефа',
    isBestseller: true,
  },

  // Section 2: Свіжа випічка та хліб на заквасці
  {
    id: 'croissant-almond',
    sectionId: 'bakery',
    categoryLabel: 'Випічка та хліб',
    name: 'Круасан мигдалевий',
    weight: '115 г',
    description:
      'Хрустке листкове тісто на французькому вершковому маслі, крем франжипан та обсмажені мигдалеві пластівці.',
    price: 110,
    image: '/src/assets/images/croissant_almond_1795801894020.jpg',
    note: 'Ранкова випічка',
    isBestseller: true,
  },
  {
    id: 'bread-ciabatta',
    sectionId: 'bakery',
    categoryLabel: 'Випічка та хліб',
    name: 'Чіабата класична',
    weight: '320 г',
    description:
      'Пористий італійський хліб тривалої 24-годинної ферментації з тонкою хрусткою скоринкою.',
    price: 75,
    image: '/src/assets/images/bread_ciabatta_1795801894417.jpg',
    note: 'На заквасці',
    isBestseller: true,
  },
  {
    id: 'bread-buckwheat',
    sectionId: 'bakery',
    categoryLabel: 'Випічка та хліб',
    name: 'Хліб гречаний на заквасці',
    weight: '520 г',
    description:
      'Ароматний ремісничий хліб із зеленої та обсмаженої гречки на живій заквасці з насиченим горіховим посмаком.',
    price: 115,
    image: '/src/assets/images/bread_buckwheat_1795802187755.jpg',
    note: 'На заквасці',
    isNew: true,
  },
  {
    id: 'pastry-cinnamon-roll',
    sectionId: 'bakery',
    categoryLabel: 'Випічка та хліб',
    name: 'Равлик з корицею',
    weight: '130 г',
    description:
      'Ніжна листкова здоба на вершковому маслі з цейлонською корицею, тростинним цукром та легкою глазур’ю.',
    price: 95,
    image: '/src/assets/images/pastry_cinnamon_roll_1795802188619.jpg',
  },
  {
    id: 'bread-focaccia',
    sectionId: 'bakery',
    categoryLabel: 'Випічка та хліб',
    name: 'Фокача з розмарином',
    weight: '350 г',
    description:
      'Пухке тісто на оливковій олії першого віджиму зі свіжим розмарином та пластівцями морської солі.',
    price: 95,
    image: '/src/assets/images/bread_focaccia_1795801894846.jpg',
  },

  // Section 3: Італійські делікатеси та сири
  {
    id: 'deli-prosciutto',
    sectionId: 'deli',
    categoryLabel: 'Делікатеси та сири',
    name: 'Прошуто Крудо',
    weight: '100 г',
    description:
      'Італійський в’ялений окіст 14-місячної витримки, делікатна нарізка під замовлення у пергаменті або вакуумі.',
    price: 195,
    image: '/src/assets/images/deli_prosciutto_1795801895397.jpg',
    note: 'Італія',
    isBestseller: true,
  },
  {
    id: 'deli-parmesan',
    sectionId: 'deli',
    categoryLabel: 'Делікатеси та сири',
    name: 'Сир Пармезан 24 міс.',
    weight: '150 г',
    description:
      'Витриманий Parmigiano Reggiano DOP з багатим горіховим ароматом та благородною кристалічною текстурою.',
    price: 230,
    image: '/src/assets/images/deli_parmesan_1795801896358.jpg',
    note: '24 міс. витримки',
  },
  {
    id: 'deli-olives-kalamata',
    sectionId: 'deli',
    categoryLabel: 'Делікатеси та сири',
    name: 'Оливки Каламата',
    weight: '180 г',
    description:
      'Соковиті темні оливки Каламата, мариновані в оливковій олії Extra Virgin з чебрецем і цедрою лимона.',
    price: 145,
    image: '/src/assets/images/deli_olives_kalamata_1795802188911.jpg',
  },
  {
    id: 'deli-sundried-tomatoes',
    sectionId: 'deli',
    categoryLabel: 'Делікатеси та сири',
    name: 'В’ялені томати в олії',
    weight: '200 г',
    description:
      'Солодкі сицилійські томати, висушені на сонці та настояні в ароматній олії з часником, орегано й каперсами.',
    price: 165,
    image: '/src/assets/images/deli_sundried_tomatoes_1795802189601.jpg',
    isNew: true,
  },

  // Section 4: Напої та кава
  {
    id: 'drink-cappuccino',
    sectionId: 'drinks',
    categoryLabel: 'Напої та кава',
    name: 'Капучино',
    weight: '250 мл',
    description:
      'Подвійний еспресо 100% спешелті арабіки середнього обсмаження з шовковистою молочною піною.',
    price: 75,
    image: '/src/assets/images/drink_cappuccino_1795801897077.jpg',
    isBestseller: true,
  },
  {
    id: 'drink-limonata',
    sectionId: 'drinks',
    categoryLabel: 'Напої та кава',
    name: 'Лимонад домашній цитрусовий',
    weight: '350 мл',
    description:
      'Освіжаючий напій зі свіжовичавленого лимонного соку, цедри, тростинного цукру, газованої води та м’яти.',
    price: 90,
    image: '/src/assets/images/drink_limonata_1795801926400.jpg',
    isBestseller: true,
  },
  {
    id: 'drink-orange-fresh',
    sectionId: 'drinks',
    categoryLabel: 'Напої та кава',
    name: 'Сік апельсиновий фреш',
    weight: '250 мл',
    description:
      'Натуральний свіжовичавлений сік зі стиглих солодких апельсинів без додавання цукру та льоду.',
    price: 115,
    image: '/src/assets/images/drink_orange_fresh_1795802188600.jpg',
    isNew: true,
  },
];

export const COMBO_ITEMS: MenuItem[] = [
  {
    id: 'combo-family-pizza',
    sectionId: 'promos',
    categoryLabel: 'Акційне комбо',
    name: 'Комбо «Сімейна вечеря»',
    weight: '1580 г · 4 позиції',
    description:
      'Піца «Маргарита» (30 см) + Піца «Пепероні» (30 см) + 2 домашні цитрусові лимонади за спеціальною ціною.',
    price: 590,
    originalPrice: 720,
    image: '/src/assets/images/hero_il_pane_1795801893433.jpg',
    note: 'Вигода 130 ₴',
  },
  {
    id: 'combo-italian-evening',
    sectionId: 'promos',
    categoryLabel: 'Акційне комбо',
    name: 'Комбо «Італійський вечір»',
    weight: '780 г · 4 позиції',
    description:
      'Прошуто Крудо (100 г) + Сир Пармезан 24 міс. (150 г) + Оливки Каламата (180 г) + Фокача з розмарином.',
    price: 560,
    originalPrice: 665,
    image: '/src/assets/images/deli_olives_burrata_1795801896933.jpg',
    note: 'Вигода 105 ₴',
  },
  {
    id: 'combo-morning-coffee',
    sectionId: 'promos',
    categoryLabel: 'Акційне комбо',
    name: 'Комбо «Ранкова кава та круасан»',
    weight: '365 г · 2 позиції',
    description:
      'Свіжий мигдалевий круасан на французькому маслі та подвійний капучино на спешелті арабіці щодня до 12:00.',
    price: 155,
    originalPrice: 185,
    image: '/src/assets/images/croissant_almond_1795801894020.jpg',
    note: 'Ранкова знижка',
  },
  {
    id: 'combo-bread-basket',
    sectionId: 'promos',
    categoryLabel: 'Акційне комбо',
    name: 'Комбо «Хлібний кошик додому»',
    weight: '1190 г · 3 позиції',
    description:
      'Чіабата класична + Хліб гречаний на живій заквасці + Фокача з розмарином та морською сіллю.',
    price: 245,
    originalPrice: 285,
    image: '/src/assets/images/bread_tartine_1795801895552.jpg',
    note: 'Вигода 40 ₴',
  },
];

export const ALL_ORDERABLE_ITEMS: MenuItem[] = [...MENU_ITEMS, ...COMBO_ITEMS];
