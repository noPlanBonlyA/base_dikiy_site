/**
 * Букеты-примеры. Это не товары со склада: каждый букет собирается заново,
 * поэтому цена «плюс-минус».
 *
 * Чтобы добавить букет: положи фото в public/photos/ и допиши объект в список.
 * fresh: true — букет попадает в блок «Свежак с базы» на главной.
 */
export type BouquetCategory = "bouquet" | "jar" | "tropic";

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
};

export const bouquets: Bouquet[] = [
  {
    name: "Тропический замес",
    note: "Протея, пальма, нерине, краспедия",
    image: "/photos/tropic1.jpg",
    price: "[ЦЕНА]",
    category: "tropic",
    fresh: true,
  },
  {
    name: "Орхидейный",
    note: "Цимбидиум, гербера, калла, эрингиум",
    image: "/photos/orchid1.jpg",
    price: "[ЦЕНА]",
    category: "bouquet",
    fresh: true,
  },
  {
    name: "Синий дельфин",
    note: "Дельфиниум, гортензия, антуриум",
    image: "/photos/close.jpg",
    price: "[ЦЕНА]",
    category: "bouquet",
    fresh: true,
  },
  {
    name: "Розовая протея",
    note: "Протея, амарант, капуста, орнитогалум",
    image: "/photos/tropic2.jpg",
    price: "[ЦЕНА]",
    category: "tropic",
    fresh: true,
  },
];

export const freshBouquets = bouquets.filter((b) => b.fresh);
