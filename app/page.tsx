import { Corporate } from "@/components/home/Corporate";
import { Fresh } from "@/components/home/Fresh";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Jar } from "@/components/home/Jar";
import { Marquee } from "@/components/home/Marquee";
import { OrderWizard } from "@/components/order/OrderWizard";

export default function Home() {
  return (
    <div className="overflow-x-clip">
      <Hero />
      <Marquee />
      <Jar />
      <Fresh />
      {/* Сюда встанет лента «Что приехало сегодня» (FEATURES.md, фишка 6) */}
      <HowItWorks />
      <OrderWizard />
      <Corporate />
    </div>
  );
}
