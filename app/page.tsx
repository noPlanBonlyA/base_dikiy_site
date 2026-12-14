import { site } from "@/content/site";

// Временная заглушка: главная по Main.dc.html — шаг 2
export default function Home() {
  return (
    <section id="top" className="container-site flex flex-col gap-6 pt-8 pb-20">
      <p className="label-caps text-muted">
        {site.city} · {site.district}
      </p>
      <h1 className="font-display text-[clamp(56px,19vw,72px)] font-black leading-[0.88] tracking-[-0.04em] lg:text-[132px]">
        АЛОХА<span className="text-accent">.</span>
      </h1>
      <p className="max-w-[640px] font-display text-[20px] font-medium leading-[1.25] lg:text-[30px]">
        Дикие букеты от двух братьев. Без курсов, без вывески — на чуйке.
      </p>
      <p className="font-hand text-[40px] font-bold text-accent">записка проверка шрифта</p>
    </section>
  );
}
