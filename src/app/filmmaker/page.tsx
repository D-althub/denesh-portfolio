import type { Metadata } from "next";
import AboutPage from "../about/page";

export const metadata: Metadata = {
  title: "Filmmaker | Denesh Satya Sai",
  description:
    "Explore the creative philosophy, cinematic manifesto, and auteur vision of writer and director Denesh Satya Sai.",
  openGraph: {
    title: "Filmmaker | Denesh Satya Sai",
    description:
      "Why cinema exists, why stories endure, and the artistic blueprint of Denesh Satya Sai.",
    type: "website",
  },
};

export default function FilmmakerPage() {
  return <AboutPage />;
}
