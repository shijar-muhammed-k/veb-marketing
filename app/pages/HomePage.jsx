import { getLanguage } from '../lib/language';
import Hero from '../components/Hero';
import Metrics from '../components/Metrics';
import About from '../components/About';
import CtaBanner from '../components/CtaBanner';
import Features from '../components/Features';
import Solutions from '../components/Solutions';
import Testimonials from '../components/Testimonials';
import Faq from '../components/Faq';
import Contact from '../components/Contact';

export default async function HomePage({ lang }) {
    const l = await lang;
    const { t } = getLanguage(l.lang);

    return <>
        <main>
            <Hero lang={l.lang} />
            <Metrics lang={l.lang} />
            <About lang={l.lang} />

            {/* CTA Banner 1 */}
            <CtaBanner
                title={t.ctaBanners.banner1.title}
                description={t.ctaBanners.banner1.description}
                primaryBtnText={t.ctaBanners.banner1.primaryBtn}
                imageSrc="/extracted_assets/image4_14_197.png"
                imageAlt="E-Procurement Platform Concept Graphic"
            />

            <Features lang={l.lang} />
            <Solutions lang={l.lang} />

            {/* CTA Banner 2 */}
            <CtaBanner
                title={t.ctaBanners.banner2.title}
                description={t.ctaBanners.banner2.description}
                primaryBtnText={t.ctaBanners.banner2.primaryBtn}
                imageSrc="/extracted_assets/image15_14_197.jpeg"
                imageAlt="Warehouse Logistics Management Graphic"
                isWide={true}
            />

            {/* <Testimonials lang={l.lang} /> */}

            <Faq lang={l.lang} />

            {/* CTA Banner 3 */}
            <CtaBanner
                title={t.ctaBanners.banner3.title}
                description={t.ctaBanners.banner3.description}
                primaryBtnText={t.ctaBanners.banner3.primaryBtn}
                imageSrc="/extracted_assets/image4_14_197.png"
                imageAlt="E-Procurement Platform Concept Graphic"
            />

            <Contact lang={l.lang} />
        </main>
    </>
}