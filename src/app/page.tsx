import { Navbar } from "@/components/portfolio/navbar";
import { Hero } from "@/components/portfolio/hero";
import { Activities } from "@/components/portfolio/activities";
import { Services } from "@/components/portfolio/services";
import { About } from "@/components/portfolio/about";
import { Journey } from "@/components/portfolio/journey";
import { Skills } from "@/components/portfolio/skills";
import { Testimonials } from "@/components/portfolio/testimonials";
import { Contact } from "@/components/portfolio/contact";
import { Footer } from "@/components/portfolio/footer";
import { ChatWidget } from "@/components/portfolio/chat-widget";
import { ContentHub } from "@/components/portfolio/content-hub";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col pb-20 lg:pb-0">
      <Navbar />
      <main>
        <Hero />
        <Activities />
        <Services />
        <About />
        <Journey />
        <Skills />
        <Testimonials />
        <section className="space-y-20 py-24 md:py-32">
          <ContentHub />
        </section>
        <Contact />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}
