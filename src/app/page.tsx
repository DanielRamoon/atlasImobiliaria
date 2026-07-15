import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Properties } from "@/components/Properties";
import { SellOrRent } from "@/components/SellOrRent";
import { WhatsAppFloat } from "@/components/WhatsAppButton";
import { getContainer } from "@/infrastructure/composition/container";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { listProperties } = getContainer();
  const properties = await listProperties.execute();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Properties properties={properties} />
        <HowItWorks />
        <About />
        <SellOrRent />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
