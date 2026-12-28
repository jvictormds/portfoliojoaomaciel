import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Download, Linkedin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Reveal from "@/components/cases/Reveal";
import { useCaseMeta } from "@/hooks/use-case-meta";

interface Metric {
  value: string;
  label: string;
}

interface Item {
  name: string;
  description: string;
}

interface CardsSection {
  eyebrow: string;
  title: string;
  intro?: string;
  items: Item[];
}

export interface CaseContent {
  slug: string;
  theme: "case-theme-green" | "case-theme-blue" | "case-theme-rose" | "case-theme-amber";
  meta: { title: string; description: string };
  hero: { eyebrow: string; title: string; subtitle: string; metrics?: Metric[]; tags: string[] };
  challenge: { title: string; paragraphs: string[] };
  /** Seções de cards, na ordem em que aparecem. A primeira recebe a âncora "A solução". */
  solutions: CardsSection[];
  timeline?: { eyebrow: string; title: string; steps: { date: string; label: string }[]; note?: string };
  governance?: { title: string; items: string[] };
  comparison?: { title: string; before: string[]; after: string[] };
  results?: { eyebrow: string; title: string; items: string[]; note?: string };
  role: string[];
  relatedCase?: { label: string; to: string };
}

const Eyebrow = ({ children, onDeep = false }: { children: string; onDeep?: boolean }) => (
  <p
    className={`text-xs md:text-sm font-semibold uppercase tracking-[0.18em] mb-4 ${
      onDeep ? "text-case-on-deep" : "text-case"
    }`}
  >
    {children}
  </p>
);

/** Modelo das páginas de case: todo o conteúdo vem de um arquivo em src/data. */
const CaseTemplate = ({ content: c }: { content: CaseContent }) => {
  useCaseMeta(c.meta, c.slug);

  const anchors = [
    { id: "desafio", label: "O desafio" },
    { id: "solucao", label: "A solução" },
    ...(c.results ? [{ id: "resultados", label: "Resultados" }] : []),
    { id: "papel", label: "Meu papel" },
  ];

  return (
    <div className={`min-h-screen bg-background ${c.theme}`}>
      <nav className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/70">
        <div className="container mx-auto px-4 h-14 flex items-center gap-4 overflow-x-auto">
          <Link
            to="/#cases"
            className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            Cases
          </Link>
          <span className="h-5 w-px bg-border" aria-hidden="true" />
          <ul className="flex items-center gap-4">
            {anchors.map((anchor) => (
              <li key={anchor.id}>
                <a
                  href={`#${anchor.id}`}
                  className="text-sm text-muted-foreground hover:text-case transition-colors whitespace-nowrap"
                >
                  {anchor.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <main>
        <header className="pt-16 pb-16 md:pt-24 md:pb-20">
          <div className="container mx-auto px-4">
            <Reveal>
              <Eyebrow>{c.hero.eyebrow}</Eyebrow>
              <h1 className="max-w-4xl text-3xl md:text-5xl font-bold leading-tight">{c.hero.title}</h1>
              <p className="mt-6 max-w-[720px] text-lg text-muted-foreground">{c.hero.subtitle}</p>
            </Reveal>

            {c.hero.metrics && (
              <Reveal delay={120}>
                <dl className="mt-12 grid sm:grid-cols-3 gap-6 border-y border-border py-8">
                  {c.hero.metrics.map((metric) => (
                    <div key={metric.label}>
                      <dt className="text-3xl md:text-4xl font-bold text-case">{metric.value}</dt>
                      <dd className="mt-1 text-sm text-muted-foreground">{metric.label}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            )}

            <Reveal delay={160}>
              <div className="mt-8 flex flex-wrap gap-2">
                {c.hero.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs bg-muted/50">
                    {tag}
                  </Badge>
                ))}
              </div>
            </Reveal>
          </div>
        </header>

        <section id="desafio" className="scroll-mt-14 bg-case-deep text-case-deep-foreground py-16 md:py-24">
          <div className="container mx-auto px-4">
            <Reveal>
              <Eyebrow onDeep>O desafio</Eyebrow>
              <h2 className="max-w-3xl text-2xl md:text-4xl font-bold">{c.challenge.title}</h2>
              <div className="mt-6 max-w-[720px] space-y-4 text-case-deep-foreground/75">
                {c.challenge.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {c.solutions.map((section, s) => (
          <section
            key={section.title}
            id={s === 0 ? "solucao" : undefined}
            className={`scroll-mt-14 py-16 md:py-24 ${s % 2 === 1 ? "bg-muted/40" : ""}`}
          >
            <div className="container mx-auto px-4">
              <Reveal>
                <Eyebrow>{section.eyebrow}</Eyebrow>
                <h2 className="max-w-3xl text-2xl md:text-4xl font-bold">{section.title}</h2>
                {section.intro && (
                  <p className="mt-4 max-w-[720px] text-muted-foreground">{section.intro}</p>
                )}
              </Reveal>
              <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {section.items.map((item, i) => (
                  <Reveal key={item.name} delay={i * 70}>
                    <Card className="h-full p-6 border-t-4 border-t-case">
                      <h3 className="text-lg font-semibold">{item.name}</h3>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </Card>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        ))}

        {c.timeline && (
          <section className="pb-16 md:pb-24">
            <div className="container mx-auto px-4">
              <Reveal>
                <Eyebrow>{c.timeline.eyebrow}</Eyebrow>
                <h2 className="max-w-3xl text-2xl md:text-4xl font-bold">{c.timeline.title}</h2>
              </Reveal>
              <ol className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {c.timeline.steps.map((step, i) => (
                  <Reveal as="li" key={step.date} delay={i * 70} className="border-l-2 border-case pl-4">
                    <p className="text-sm font-bold text-case">{step.date}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{step.label}</p>
                  </Reveal>
                ))}
              </ol>
              {c.timeline.note && (
                <Reveal delay={120}>
                  <p className="mt-10 rounded-lg bg-case-soft px-6 py-5 text-sm md:text-base text-foreground/85">
                    {c.timeline.note}
                  </p>
                </Reveal>
              )}
            </div>
          </section>
        )}

        {c.governance && (
          <section className="bg-muted/40 py-16 md:py-24">
            <div className="container mx-auto px-4">
              <Reveal>
                <Eyebrow>Segurança e governança</Eyebrow>
                <h2 className="max-w-3xl text-2xl md:text-4xl font-bold">{c.governance.title}</h2>
              </Reveal>
              <Reveal delay={100}>
                <ul className="mt-10 grid sm:grid-cols-2 gap-4 max-w-4xl">
                  {c.governance.items.map((item) => (
                    <li key={item} className="flex gap-3 text-foreground/85">
                      <Check className="mt-1 w-4 h-4 flex-shrink-0 text-case" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </section>
        )}

        {c.comparison && (
          <section className="py-16 md:py-24">
            <div className="container mx-auto px-4">
              <Reveal>
                <Eyebrow>Antes e depois</Eyebrow>
                <h2 className="max-w-3xl text-2xl md:text-4xl font-bold">{c.comparison.title}</h2>
              </Reveal>
              <Reveal delay={100}>
                <div className="mt-12 grid md:grid-cols-[1fr_auto_1fr] gap-6 md:gap-4 items-center">
                  <Card className="h-full p-6 bg-muted/40">
                    <Badge variant="outline">Antes</Badge>
                    <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                      {c.comparison.before.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </Card>
                  <ArrowRight className="mx-auto w-6 h-6 rotate-90 md:rotate-0 text-case" aria-hidden="true" />
                  <Card className="h-full p-6 border-2 border-case">
                    <Badge className="bg-case text-case-foreground hover:bg-case">Depois</Badge>
                    <ul className="mt-4 space-y-2 text-sm text-foreground/85">
                      {c.comparison.after.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </Card>
                </div>
              </Reveal>
            </div>
          </section>
        )}

        {c.results && (
          <section id="resultados" className="scroll-mt-14 py-16 md:py-24">
            <div className="container mx-auto px-4">
              <Reveal>
                <Eyebrow>{c.results.eyebrow}</Eyebrow>
                <h2 className="max-w-3xl text-2xl md:text-4xl font-bold">{c.results.title}</h2>
                <ul className="mt-8 max-w-[760px] space-y-4">
                  {c.results.items.map((item) => (
                    <li key={item} className="flex gap-3 text-foreground/85">
                      <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-case" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {c.results.note && (
                  <p className="mt-6 text-sm text-muted-foreground">{c.results.note}</p>
                )}
              </Reveal>
            </div>
          </section>
        )}

        <section id="papel" className="scroll-mt-14 bg-case-deep text-case-deep-foreground py-16 md:py-24">
          <div className="container mx-auto px-4">
            <Reveal>
              <Eyebrow onDeep>Meu papel</Eyebrow>
              <h2 className="text-2xl md:text-4xl font-bold">O que eu fiz neste case</h2>
              <ul className="mt-8 max-w-[760px] space-y-4">
                {c.role.map((item) => (
                  <li key={item} className="flex gap-3 text-case-deep-foreground/85">
                    <ArrowRight className="mt-1 h-4 w-4 flex-shrink-0 text-case-on-deep" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 flex flex-col sm:flex-row flex-wrap gap-3">
            <Button asChild size="lg" className="bg-case text-case-foreground hover:bg-case/90">
              <Link to="/#cases">
                <ArrowLeft className="w-4 h-4" />
                Voltar aos cases
              </Link>
            </Button>
            {c.relatedCase && (
              <Button asChild variant="outline" size="lg">
                <Link to={c.relatedCase.to}>
                  {c.relatedCase.label}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            )}
            <Button asChild variant="outline" size="lg">
              <a href="https://www.linkedin.com/in/jvictormds/" target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="/curriculo-joao-maciel.pdf" target="_blank" rel="noopener noreferrer">
                <Download className="w-4 h-4" />
                Baixar CV
              </a>
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default CaseTemplate;
