import type { Metadata } from "next";
import { JarBuilder } from "@/components/constructor/JarBuilder";
import { constructorText } from "@/content/constructor";

export const metadata: Metadata = {
  title: "Конструктор банки",
  description: `Собери свою фирменную банку с букетом. ${constructorText.text}`,
  alternates: { canonical: "/constructor" },
};

export default function ConstructorPage() {
  return <JarBuilder />;
}
