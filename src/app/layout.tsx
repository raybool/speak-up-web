import type { Metadata } from "next";
import "../styles/globals.scss";

export const metadata: Metadata = {
  title: "SpeakUp! — Онлайн-школа английского языка",
  description: "Запишитесь на бесплатный пробный урок и получите персональный план обучения английскому языку",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>
        {children}
      </body>
    </html>
  );
}
