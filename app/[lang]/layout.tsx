import type { Metadata, Viewport } from "next";
import { getLanguage } from "../lib/language";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../globals.css";

export async function generateStaticParams() {
    return [{ lang: "en" }, { lang: "ar" }];
}

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    viewportFit: "cover",
};

export async function generateMetadata({
    params,
}: {
    params: Promise<{ lang: string }>;
}): Promise<Metadata> {
    const { lang } = await params;
    const { t } = getLanguage(lang);

    return {
        metadataBase: new URL("https://vebqatar.com/"),
        title: t.meta.title,
        description: t.meta.description,
        robots: {
            index: false,
            follow: true,
        },
        icons: {
            icon: [
                { url: "/assets/short-logo.svg", type: "image/svg+xml" },
                { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
                { url: "/favicon.svg", type: "image/svg+xml" },
            ],
            shortcut: "/favicon.ico",
            apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
        },
        appleWebApp: {
            title: "VEB",
        },
        manifest: "/site.webmanifest",
    };
}

export default async function RootLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ lang: string }>;
}) {
    const { lang } = await params;
    const { isRTL } = getLanguage(lang);
    return (
        <html lang={lang} dir={isRTL ? "rtl" : "ltr"} className={`h-full antialiased`}>
            <head>
                <link
                    rel="preconnect"
                    href="https://fonts.googleapis.com"
                />
                <link
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin="anonymous"
                />
                <link
                    href="https://fonts.googleapis.com/css2?family=Afacad+Flux:wght@100..1000&family=Cairo:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700;800&display=swap"
                    rel="stylesheet"
                />
            </head>

            <body
                className={`min-h-full flex flex-col ${isRTL ? "rtl" : "ltr"}`}
            >
                <Navbar lang={lang} />
                {children}
                <Footer lang={lang} />
            </body>
        </html>
    );
}
