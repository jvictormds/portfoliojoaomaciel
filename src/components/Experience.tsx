import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface ExperienceItem {
  id: "unimed" | "mercantil-po" | "mercantil-dados";
  title: string;
  company: string;
  period: string;
  description: string;
  achievements: string[];
  skills: string[];
}

const experiencesByLanguage: Record<"pt" | "en", ExperienceItem[]> = {
  pt: [
    {
      id: "unimed",
      title: "Especialista em Produtos de Inovação e IA · Product Lead da Squad de IA",
      company: "Unimed-BH · Horizontes Hub",
      period: "Janeiro 2026 - Presente",
      description:
        "Lidero produtos de IA generativa em produção na Unimed-BH e os transformo em ofertas para outras operadoras do Sistema Unimed: discovery, desenho da solução, governança clínica, precificação e propostas técnicas.",
      achievements: [
        "Onde Ir: −53% a −58% no custo diário e −57% de tokens por interação após a evolução para arquitetura multiagente na AWS",
        "Copilotos de IA no SOL: 74% dos médicos da base usaram algum copiloto nos primeiros 4 meses",
        "Copiloto de Atendimento: caso de escala estruturado a partir do piloto (−19,5% no TMA), com economia projetada de ~R$ 545 mil/ano",
        "Produtização do Onde Ir para federações e cooperativas do Sistema Unimed: MVP API-first, versões comerciais e simuladores",
      ],
      skills: ["Product Management", "IA Generativa", "Agentes de IA", "Saúde Digital", "Produtização B2B", "Governança de IA"],
    },
    {
      id: "mercantil-po",
      title: "Product Owner Sênior · App Mercantil",
      company: "Banco Mercantil",
      period: "2021 - 2026",
      description:
        "Liderança de roadmap e visão estratégica para o aplicativo Mercantil, alinhando requisitos ao plano de negócios do banco.",
      achievements: [
        "+34% na base de clientes ativos no app (2020–2021)",
        "+15 p.p. na penetração de clientes do banco usando o aplicativo",
        "+28 p.p. na ativação de clientes desde 2023",
        "+5,7 milhões de clientes ativados no app",
        "90% de reuso mensal entre os clientes do app",
        "124% de crescimento em valor de contratação de crédito YoY no aplicativo",
        "−15% na perda de cadastros iniciados, com a revisão do reconhecimento facial",
        "Ciclo de lançamentos do app de mensal/bimestral para semanal/quinzenal",
      ],
      skills: ["Product Management", "Metodologias Ágeis", "Liderança", "KPIs", "Growth"],
    },
    {
      id: "mercantil-dados",
      title: "Analista de Dados e Canais Digitais",
      company: "Banco Mercantil",
      period: "2019 - 2021",
      description:
        "Análise de performance de canais digitais, com atuação em BI, planejamento e gestão de produtos.",
      achievements: [
        "Implantação da assistente virtual Mel (IA conversacional) no app e no WhatsApp",
        "Dashboards em Power BI para os KPIs dos canais digitais, usados pela diretoria",
        "+31% de utilização de transações no aplicativo (2019–2020)",
        "+18% de utilização de transações no aplicativo (2020–2021)",
        "+94% de originação de crédito no aplicativo",
        "50% de todas as transações feitas diretamente pelos clientes no app",
        "+59% no atendimento das solicitações dos clientes pela Mel no WhatsApp",
        "+75 milhões de originação de crédito no novo canal WhatsApp",
      ],
      skills: ["Power BI", "SQL", "SSIS", "APIs", "Análise de Dados", "Business Intelligence"],
    },
  ],
  en: [
    {
      id: "unimed",
      title: "Innovation and AI Product Specialist · Product Lead, AI Squad",
      company: "Unimed-BH · Horizontes Hub",
      period: "January 2026 - Present",
      description:
        "I lead generative AI products in production at Unimed-BH and turn them into offers for other operators in the Unimed System: discovery, solution design, clinical governance, pricing and technical proposals.",
      achievements: [
        "Onde Ir: −53% to −58% in daily cost and −57% tokens per interaction after moving to a multi-agent architecture on AWS",
        "AI Copilots in SOL: 74% of the physicians in scope used a copilot in the first 4 months",
        "Customer Service Copilot: case for scaling built from the pilot (−19.5% average handling time), with projected savings of ~R$ 545K/year",
        "Productization of Onde Ir for federations and cooperatives in the Unimed System: API-first MVP, commercial tiers and simulators",
      ],
      skills: ["Product Management", "Generative AI", "AI Agents", "Digital Health", "B2B Productization", "AI Governance"],
    },
    {
      id: "mercantil-po",
      title: "Senior Product Owner · Mercantil App",
      company: "Banco Mercantil",
      period: "2021 - 2026",
      description:
        "Roadmap leadership and strategic vision for the Mercantil app, aligning requirements with the bank's business plan.",
      achievements: [
        "+34% in active app customers (2020–2021)",
        "+15 p.p. in the share of bank customers using the app",
        "+28 p.p. in customer activation since 2023",
        "+5.7 million customers activated in the app",
        "90% monthly reuse among app customers",
        "124% YoY growth in credit contracted through the app",
        "−15% in abandoned sign-ups after revising facial recognition",
        "App release cycle cut from monthly/bimonthly to weekly/biweekly",
      ],
      skills: ["Product Management", "Agile", "Leadership", "KPIs", "Growth"],
    },
    {
      id: "mercantil-dados",
      title: "Data and Digital Channels Analyst",
      company: "Banco Mercantil",
      period: "2019 - 2021",
      description: "Performance analysis of digital channels, working across BI, planning and product management.",
      achievements: [
        "Rollout of the virtual assistant Mel (conversational AI) in the app and on WhatsApp",
        "Power BI dashboards for digital channel KPIs, used by the executive board",
        "+31% in app transaction usage (2019–2020)",
        "+18% in app transaction usage (2020–2021)",
        "+94% in credit origination through the app",
        "50% of all transactions made directly by customers in the app",
        "+59% in customer requests handled by Mel on WhatsApp",
        "+R$ 75 million in credit origination through the new WhatsApp channel",
      ],
      skills: ["Power BI", "SQL", "SSIS", "APIs", "Data Analysis", "Business Intelligence"],
    },
  ],
};

const Experience = () => {
  const { t, language } = useLanguage();
  const experiences = experiencesByLanguage[language];

  return (
    <section className="pt-16 pb-16">
      <div className="container mx-auto px-4">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            {t.experience.title}
          </h2>
        </div>

        <div className="space-y-8">
          {experiences.map((exp) => (
            <Card key={exp.id} className="shadow-medium hover:shadow-strong transition-smooth">
              <CardHeader className="pb-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h3 className={`text-xl font-semibold ${exp.id === "unimed" ? "text-emerald-700 dark:text-emerald-500" : "text-primary"}`}>{exp.title}</h3>
                    <h4 className="text-lg font-medium">{exp.company}</h4>
                  </div>
                  <div className="flex flex-col md:items-end gap-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      {exp.period}
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <p className="text-muted-foreground">{exp.description}</p>
                
                {/* Achievements */}
                <div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {exp.achievements.map((achievement, achIndex) => (
                      <div key={achIndex} className="flex items-start gap-2 text-sm">
                        <span className="text-primary">•</span>
                        <span>{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills */}
                <div>
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;