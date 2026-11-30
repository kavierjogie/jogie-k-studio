import { About, Audiences, Contact, Hero, Pricing, Process, Services, Work } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <Audiences />
      <Services />
      <Work />
      <Process />
      <Pricing />
      <About />
      <Contact />
    </>
  );
}
