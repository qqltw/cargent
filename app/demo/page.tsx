import type { Metadata } from "next";
import DemoFlow from "@/components/DemoFlow";

export const metadata: Metadata = {
  title: "Демо-доступ — Cargent",
  description: "20 минут на платформе Cargent: позвоните агенту как перевозчик и посмотрите, как он заносит карточку.",
};

export default function DemoPage() {
  return <DemoFlow />;
}
