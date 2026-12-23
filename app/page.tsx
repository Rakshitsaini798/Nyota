import { OccasionFilterProvider } from "@/components/OccasionFilter";
import { SiteHeader } from "@/components/SiteHeader";
import { Closing, SiteFooter } from "@/components/sections/Closing";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Occasions } from "@/components/sections/Occasions";
import { Personalise } from "@/components/sections/Personalise";
import { Templates } from "@/components/sections/Templates";
import { Why } from "@/components/sections/Why";

export default function Page() {
  return (
    <>
      <a href="#main" className="skip-link btn btn-primary">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <OccasionFilterProvider>
          <Occasions />
          <Templates />
        </OccasionFilterProvider>
        <HowItWorks />
        <Personalise />
        <Why />
        <Faq />
        <Closing />
      </main>
      <SiteFooter />
    </>
  );
}
