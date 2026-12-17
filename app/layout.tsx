import type { Metadata } from "next";
import "./globals.css";
import "./dark-theme.css";
import AdditionalEnglishTranslations from "@/components/AdditionalEnglishTranslations";
import HemorrhoidEnglishTranslation from "@/components/HemorrhoidEnglishTranslation";
import ProstateEnglishTranslation from "@/components/ProstateEnglishTranslation";
import HypertensionEnglishTranslation from "@/components/HypertensionEnglishTranslation";
import HypotensionEnglishTranslation from "@/components/HypotensionEnglishTranslation";
import MediaProtection from "@/components/MediaProtection";
import ScreenWatermark from "@/components/ScreenWatermark";

export const metadata: Metadata = {
  title: "Pharmacopee | Vitalité & Fertilité",
  description:
    "Découvrez des plantes, tisanes et produits naturels proposés pour accompagner la vitalité sexuelle et le bien-être reproductif.",
};

const themeScript = `(() => {
  try {
    const saved = localStorage.getItem("pharmacopee-theme");
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = saved === null ? systemDark : saved === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  } catch (_) {
    document.documentElement.setAttribute("data-theme", "light");
  }
})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
        <MediaProtection />
        <ScreenWatermark />
        <AdditionalEnglishTranslations />
        <HemorrhoidEnglishTranslation />
        <ProstateEnglishTranslation />
        <HypertensionEnglishTranslation />
        <HypotensionEnglishTranslation />
      </body>
    </html>
  );
}
