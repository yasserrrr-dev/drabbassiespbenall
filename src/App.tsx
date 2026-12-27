import { useEffect, useRef } from "react";
import { LangProvider } from "./lib/lang";
import { Splash } from "./components/Splash";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { Steps } from "./components/Steps";
import { Gallery } from "./components/Gallery";
import { Faq } from "./components/Faq";
import { CtaBanner } from "./components/CtaBanner";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { FloatingActions } from "./components/FloatingActions";

function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? Math.min(1, window.scrollY / h) : 0;
      if (ref.current) ref.current.style.transform = `scaleX(${p})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px]">
      <div
        ref={ref}
        className="h-full origin-left bg-linear-to-r from-brand-300 via-brand-500 to-amber-400 rtl:origin-right"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Splash />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Steps />
        <Gallery />
        <Faq />
        <CtaBanner />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </LangProvider>
  );
}
