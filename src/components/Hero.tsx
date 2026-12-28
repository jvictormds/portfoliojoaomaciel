import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, ArrowDown, Linkedin, TrendingDown, Users, Award } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

// Usar imagem do public/ para evitar bundling e permitir preload
const profileImageWebP = "/profile-hero.webp";
const profileImageJpg = "/profile-hero.jpg";

const Hero = () => {
  const { t } = useLanguage();
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth"
      });
    }
  };
  const highlights = [
    { ...t.hero.highlights.cost, icon: TrendingDown },
    { ...t.hero.highlights.adoption, icon: Users },
    { ...t.hero.highlights.summit, icon: Award }
  ];
  return <section id="home" className="min-h-screen flex items-center justify-center pt-24 pb-16 lg:pt-0 lg:-mt-16 mb-16">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <div className="space-y-6 animate-fade-in order-2 lg:order-1">
            <div className="space-y-5">
              <Badge variant="secondary" className="w-fit mb-2">
                {t.hero.role}
              </Badge>
              
              <div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  {t.hero.name}
                </h1>
                <h2 className="text-xl md:text-2xl text-muted-foreground mt-3">
                  {t.hero.subtitle}
                </h2>
              </div>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t.hero.description}
              </p>

              {/* Highlights */}
              <div className="flex flex-col gap-4 pt-2">
                {highlights.map((highlight, index) => {
                  const IconComponent = highlight.icon;
                  return (
                    <div 
                      key={index} 
                      className="p-5 bg-card rounded-lg shadow-medium border-2 border-border/50 hover:border-primary/30 transition-colors animate-fade-in w-full max-w-sm"
                      style={{ animationDelay: `${index * 150}ms` }}
                    >
                      <div className="flex items-center gap-3">
                        <IconComponent className="w-5 h-5 text-primary flex-shrink-0" />
                        <div className="text-left">
                          <div className="text-lg font-bold text-primary leading-snug">{highlight.value}</div>
                          <div className="text-sm text-muted-foreground leading-snug">{highlight.label}</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3">
              <Button variant="hero" size="lg" onClick={() => scrollToSection("cases")}>
                {t.hero.cta.viewProjects}
                <ArrowDown className="w-4 h-4" />
              </Button>
              
              <Button variant="outline" size="lg" asChild>
                <a href="/curriculo-joao-maciel.pdf" download="curriculo-joao-maciel.pdf" target="_blank" rel="noopener noreferrer">
                  <Download className="w-4 h-4" />
                  {t.hero.cta.downloadCV}
                </a>
              </Button>
              
              <Button variant="ghost" size="lg" asChild>
                <a href="https://www.linkedin.com/in/jvictormds/" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="w-4 h-4" />
                  {t.hero.cta.linkedin}
                </a>
              </Button>
            </div>
          </div>

          {/* Right Column - Profile Image */}
          <div className="flex justify-center lg:justify-end animate-slide-up order-1 lg:order-2">
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden shadow-strong ring-4 ring-border/20">
                <picture>
                  <source srcSet={profileImageWebP} type="image/webp" />
                  <img 
                    src={profileImageJpg} 
                    alt="João Maciel, Product Manager de IA aplicada à saúde" 
                    className="w-full h-full object-cover object-top"
                    width={384}
                    height={384}
                    loading="eager"
                    decoding="async"
                  />
                </picture>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default Hero;