import { AdditionalServices } from "@/components/AdditionalServices";
import { About } from "@/components/About";
import { CibilCheck } from "@/components/CibilCheck";
import { Credentials } from "@/components/Credentials";
import { EmiCalculator } from "@/components/EmiCalculator";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Partners } from "@/components/Partners";
import { Reviews } from "@/components/Reviews";
import { Services } from "@/components/Services";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WhyChoose } from "@/components/WhyChoose";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <WhyChoose />
        <AdditionalServices />
        <EmiCalculator />
        <About />
        <CibilCheck />
        <Credentials />
        <Partners />
        <Reviews />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
