import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { WhyChoose } from '@/components/sections/WhyChoose';
import { Products } from '@/components/sections/Products';
import { Capabilities } from '@/components/sections/Capabilities';
import { TechStack } from '@/components/sections/TechStack';
import { Process } from '@/components/sections/Process';
import { Industries } from '@/components/sections/Industries';
import { Stats } from '@/components/sections/Stats';
import { Testimonials } from '@/components/sections/Testimonials';
import { FAQ } from '@/components/sections/FAQ';
import { Contact } from '@/components/sections/Contact';

export function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <WhyChoose />
      <Products />
      <Capabilities />
      <TechStack />
      <Process />
      <Industries />
      <Stats />
      <Testimonials />
      <FAQ />
      <Contact />
    </main>
  );
}
