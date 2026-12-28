import { lazy, Suspense, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import LazySection from "@/components/LazySection";
import PWAInstallPrompt from "@/components/PWAInstallPrompt";

// Lazy load seções abaixo da dobra
const About = lazy(() => import("@/components/About"));
const Cases = lazy(() => import("@/components/Cases"));
const Experience = lazy(() => import("@/components/Experience"));
const Education = lazy(() => import("@/components/Education"));
const Contact = lazy(() => import("@/components/Contact"));

const Index = () => {
  const { hash } = useLocation();

  // "Voltar aos cases" leva a /#cases; o React Router não rola até a âncora sozinho
  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (!target) return;

    // As seções acima carregam sob demanda e mudam de altura: realinha até a página estabilizar
    const align = () => target.scrollIntoView({ behavior: "instant" });
    align();
    const interval = window.setInterval(align, 100);
    const stop = () => window.clearInterval(interval);
    const timeout = window.setTimeout(stop, 1200);
    const userEvents = ["wheel", "touchstart", "keydown", "pointerdown"];
    userEvents.forEach((event) => window.addEventListener(event, stop, { once: true, passive: true }));

    return () => {
      stop();
      window.clearTimeout(timeout);
      userEvents.forEach((event) => window.removeEventListener(event, stop));
    };
  }, [hash]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero carrega imediatamente - acima da dobra */}
        <Hero />
        
        {/* Seções lazy - carregam quando próximas da viewport */}
        <LazySection fallbackHeight="300px">
          <Suspense fallback={null}>
            <About />
          </Suspense>
        </LazySection>
        
        <LazySection id="cases" fallbackHeight="600px">
          <Suspense fallback={null}>
            <Cases />
          </Suspense>
        </LazySection>
        
        <LazySection id="experience" fallbackHeight="500px">
          <Suspense fallback={null}>
            <Experience />
          </Suspense>
        </LazySection>
        
        <LazySection fallbackHeight="400px">
          <Suspense fallback={null}>
            <Education />
          </Suspense>
        </LazySection>
        
        <LazySection fallbackHeight="300px">
          <Suspense fallback={null}>
            <Contact />
          </Suspense>
        </LazySection>
      </main>
      <PWAInstallPrompt />
    </div>
  );
};

export default Index;
