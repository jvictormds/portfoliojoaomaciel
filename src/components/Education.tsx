import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, GraduationCap, Award, Languages, Users } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const contentByLanguage = {
  pt: {
    education: [
      {
        degree: "Business analytics",
        institution: "Harvard Business School",
        period: "Ago - Out 2025",
        type: "Curso de curta duração",
        description: "Análise de dados, Análise estatística, Análise de negócios, Inteligência Artificial (AI), Desenvolvimento de produtos, Estratégia digital e empresarial.",
      },
      {
        degree: "Gestão e desenvolvimento de produtos digitais",
        institution: "PUC Minas",
        period: "2022 - 2023",
        type: "Pós-graduação Lato Sensu",
        description: "Inteligência de negócios (BI), Operações de TI, Gestão de projetos, Gestão de produtos, Metodologias ágeis.",
      },
      {
        degree: "Bacharelado em Letras",
        institution: "Universidade Federal de Minas Gerais (UFMG)",
        period: "2016 - 2021",
        type: "Graduação",
        description: "Comunicação, inglês avançado, negociação, técnicas de argumentação, técnicas de discurso, retórica e argumentação.",
      },
    ],
    certifications: [
      {
        name: "AI Product Specialist",
        issuer: "PM3",
        date: "Fevereiro 2026",
        description: "Gestão de produtos de IA: discovery, avaliação e métricas de soluções com IA generativa.",
        level: "Especialização",
      },
      {
        name: "Professional Scrum Product Owner™ II (PSPO II)",
        issuer: "Scrum.org",
        date: "Janeiro 2024",
        description: "Certificação avançada em gestão de produtos sob o framework Scrum, indicando profundo domínio sobre entrega de valor.",
        level: "Avançado",
        featured: true,
      },
      {
        name: "Professional Scrum Product Owner™ I (PSPO I)",
        issuer: "Scrum.org",
        date: "Janeiro 2023",
        description: "Fundamentação sólida em fundamentos de Scrum e gestão de backlog.",
        level: "Fundamental",
      },
      {
        name: "Cloud Digital Leader Certification",
        issuer: "Google",
        date: "Fevereiro 2025",
        expiry: "Fevereiro 2028",
        description: "Conhecimento estratégico sobre soluções em nuvem (GCP) e análise digital.",
        level: "Profissional",
      },
      {
        name: "Design de Serviço",
        issuer: "PM3",
        date: "Janeiro 2024",
        description: "Competências em Design Thinking e abordagem centrada no usuário para produtos e serviços.",
        level: "Especialização",
      },
    ],
    languages: [
      { name: "Português", level: "Nativo" },
      { name: "Inglês", level: "Fluente" },
      { name: "Espanhol", level: "Intermediário" },
    ],
    community: [
      "Coordenador do Pocket PCamp BH (PM3), desde 2026",
      "Case Onde Ir selecionado para o AWS Summit São Paulo 2026",
    ],
  },
  en: {
    education: [
      {
        degree: "Business Analytics",
        institution: "Harvard Business School",
        period: "Aug - Oct 2025",
        type: "Short course",
        description: "Data analysis, statistical analysis, business analysis, artificial intelligence (AI), product development, digital and business strategy.",
      },
      {
        degree: "Digital Product Management and Development",
        institution: "PUC Minas",
        period: "2022 - 2023",
        type: "Postgraduate certificate",
        description: "Business intelligence (BI), IT operations, project management, product management, agile methodologies.",
      },
      {
        degree: "Bachelor's Degree in Languages and Literature",
        institution: "Federal University of Minas Gerais (UFMG)",
        period: "2016 - 2021",
        type: "Undergraduate degree",
        description: "Communication, advanced English, negotiation, argumentation, discourse and rhetoric.",
      },
    ],
    certifications: [
      {
        name: "AI Product Specialist",
        issuer: "PM3",
        date: "February 2026",
        description: "AI product management: discovery, evaluation and metrics for generative AI solutions.",
        level: "Specialization",
      },
      {
        name: "Professional Scrum Product Owner™ II (PSPO II)",
        issuer: "Scrum.org",
        date: "January 2024",
        description: "Advanced certification in product management under the Scrum framework, focused on value delivery.",
        level: "Advanced",
        featured: true,
      },
      {
        name: "Professional Scrum Product Owner™ I (PSPO I)",
        issuer: "Scrum.org",
        date: "January 2023",
        description: "Solid grounding in Scrum fundamentals and backlog management.",
        level: "Foundational",
      },
      {
        name: "Cloud Digital Leader Certification",
        issuer: "Google",
        date: "February 2025",
        expiry: "February 2028",
        description: "Strategic knowledge of cloud solutions (GCP) and digital analytics.",
        level: "Professional",
      },
      {
        name: "Service Design",
        issuer: "PM3",
        date: "January 2024",
        description: "Design Thinking and a user-centered approach to products and services.",
        level: "Specialization",
      },
    ],
    languages: [
      { name: "Portuguese", level: "Native" },
      { name: "English", level: "Fluent" },
      { name: "Spanish", level: "Intermediate" },
    ],
    community: [
      "Coordinator of Pocket PCamp BH (PM3), since 2026",
      "Onde Ir case selected for AWS Summit São Paulo 2026",
    ],
  },
};

const Education = () => {
  const { t, language } = useLanguage();
  const { education, certifications, languages, community } = contentByLanguage[language];

  return (
    <section id="education" className="pt-16 pb-16 bg-muted/30">
      <div className="container mx-auto px-4">

        {/* Education */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold mb-8 flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-primary" />
            {t.education.academic}
          </h3>
          <div className="space-y-6">
            {education.map((edu, index) => (
              <Card key={index} className="shadow-medium hover:shadow-strong transition-smooth">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <h4 className="text-xl font-semibold text-primary">{edu.degree}</h4>
                      <h5 className="text-lg font-medium">{edu.institution}</h5>
                    </div>
                    <div className="flex flex-col md:items-end gap-2">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        {edu.period}
                      </div>
                      <Badge variant="outline">{edu.type}</Badge>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{edu.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold mb-8 flex items-center gap-2">
            <Award className="w-6 h-6 text-primary" />
            {t.education.certifications}
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <Card key={index} className="shadow-soft hover:shadow-medium transition-smooth">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h4 className="font-semibold text-primary leading-tight">{cert.name}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{cert.issuer}</p>
                    </div>
                    <Badge variant={"featured" in cert ? "default" : "secondary"} className="text-xs">
                      {cert.level}
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      {cert.date}
                    </div>
                    {"expiry" in cert && (
                      <span className="text-xs text-muted-foreground">
                        {t.education.expires}: {cert.expiry}
                      </span>
                    )}
                  </div>
                  
                  <p className="text-sm text-muted-foreground">{cert.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <Languages className="w-6 h-6 text-primary" />
              {t.education.languages}
            </h3>
            <ul className="space-y-3">
              {languages.map((item) => (
                <li key={item.name} className="flex items-center justify-between gap-4 border-b border-border pb-3">
                  <span className="font-medium">{item.name}</span>
                  <Badge variant="outline">{item.level}</Badge>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <Users className="w-6 h-6 text-primary" />
              {t.education.community}
            </h3>
            <ul className="space-y-3">
              {community.map((item) => (
                <li key={item} className="flex gap-2 text-muted-foreground">
                  <span className="text-primary">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;