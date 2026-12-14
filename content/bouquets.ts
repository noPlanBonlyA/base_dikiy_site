/**
 * Букеты-примеры. Это не товары со склада: каждый букет собирается заново,
 * поэтому цена «плюс-минус».
 *
 * Чтобы добавить букет: положи фото в public/photos/ и допиши объект в список.
 * fresh: true — букет попадает ещё и в блок «Свежак с базы» на главной.
 * approved: true — на карточке появляется стикер «АВГУСТ ОДОБРИЛ».
 */
export type BouquetCategory = "bouquet" | "jar" | "tropic";

/** Подписи категорий: так они выглядят в фильтре и на бейдже карточки */
export const categoryLabels: Record<BouquetCategory, string> = {
  bouquet: "Букеты",
  jar: "Банки",
  tropic: "Тропики",
};

export type Bouquet = {
  name: string;
  /** Состав одной строкой */
  note: string;
  /** Путь от папки public */
  image: string;
  /** Например "5 000" или заглушка "[ЦЕНА]" */
  price: string;
  category: BouquetCategory;
  fresh?: boolean;
  approved?: boolean;
};

export const bouquets: Bouquet[] = [
  {
    name: "Тропический замес",
    note: "Протея, пальма, нерине, краспедия, папоротник",
    image: "/photos/tropic1.jpg",
    price: "[ЦЕНА]",
    category: "tropic",
    fresh: true,
  },
  {
    name: "Синий дельфин",
    note: "Дельфиниум, гортензия, антуриум, подсолнух",
    image: "/photos/side.jpg",
    price: "[ЦЕНА]",
    category: "jar",
    fresh: true,
  },
  {
    name: "Орхидейный",
    note: "Цимбидиум, гербера, калла, эрингиум",
    image: "/photos/orchid1.jpg",
    price: "[ЦЕНА]",
    category: "tropic",
    fresh: true,
  },
  {
    name: "Большая банка",
    note: "Эвкалипт, гладиолус, краспедия, хризантема",
    image: "/photos/hero.jpg",
    price: "[ЦЕНА]",
    category: "jar",
  },
  {
    name: "Розовая протея",
    note: "Протея, амарант, капуста, орнитогалум",
    image: "/photos/tropic2.jpg",
    price: "[ЦЕНА]",
    category: "tropic",
    fresh: true,
    approved: true,
  },
  {
    name: "Лохматый",
    note: "Дельфиниум, гортензия, лейкоспермум, тюльпан",
    image: "/photos/close.jpg",
    price: "[ЦЕНА]",
    category: "bouquet",
  },
  {
    name: "Жёлтая орхидея",
    note: "Цимбидиум, калла, монстера, гвоздика",
    image: "/photos/orchid2.jpg",
    price: "[ЦЕНА]",
    category: "bouquet",
  },
];

export const freshBouquets = bouquets.filter((b) => b.fresh);
