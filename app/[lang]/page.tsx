import type { Metadata } from "next";
import { getLanguage } from "../lib/language";
import HomePage from "../pages/HomePage";

const SITE_URL = "https://vebqatar.com/";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ lang: string }>;
}): Promise<Metadata> {
    const { lang } = await params;
    const { t } = getLanguage(lang);

    return {
        title: t.meta.title,
        description: t.meta.description,
        robots: {
            index: true,
            follow: true,
        },
        alternates: {
            canonical: SITE_URL,
        },
    };
}

export default async function Home({
    params,
}: {
    params: Promise<{ lang: string }>;
}) {
    return (
        <>
            <HomePage lang={params} />
        </>
    );
}
