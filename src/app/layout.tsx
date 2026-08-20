import type { Metadata } from "next";
import { AnalyticsEvents } from "@/components/AnalyticsEvents";
import { AnalyticsScripts, GoogleTagManagerNoScript, YandexMetrikaNoScript } from "@/components/AnalyticsScripts";
import { Header } from "@/components/Header";
import "../styles/globals.scss";

export const metadata: Metadata = {
    title: "Dell — техника для работы и бизнеса",
    description: "Одностраничный лендинг Dell с переходом на официальный сайт бренда.",
};

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="ru">
        <body>
        <GoogleTagManagerNoScript />
        <YandexMetrikaNoScript />
        <AnalyticsScripts />
        <AnalyticsEvents />
        <Header />
        <main>{children}</main>
        </body>
        </html>
    );
}
