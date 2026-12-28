import type { CaseContent } from "@/components/cases/CaseTemplate";

export const ondeIrDigitalCase: CaseContent = {
  slug: "onde-ir-digital",
  theme: "case-theme-green",
  meta: {
    title: "Onde Ir Digital — Produtização de IA em saúde | João Maciel",
    description:
      "Como um agente de IA que funcionava para uma operadora virou um produto instalável em outras operadoras do Sistema Unimed.",
  },
  hero: {
    eyebrow: "Product Strategy · Go-to-Market · Horizontes Hub · 2026",
    title: "De produto interno a produto de mercado",
    subtitle:
      "Como transformei um agente de IA que funcionava para uma operadora em um produto instalável em outras operadoras do Sistema Unimed.",
    tags: ["Produtização", "Go-to-Market", "API-first", "B2B", "Pricing", "SaaS", "Saúde Digital"],
  },
  challenge: {
    title: "Havia resultado e demanda, mas não havia oferta",
    paragraphs: [
      "O Onde Ir tinha resultado comprovado na Unimed-BH e demanda de outras operadoras, mas não havia oferta, preço nem integração padronizados.",
      "Cada operadora tem as próprias saídas clínicas, canais e rede de prestadores.",
    ],
  },
  solutions: [
    {
      eyebrow: "A solução",
      title: "Um produto que outra operadora consegue contratar e integrar",
      items: [
        {
          name: "MVP API-first",
          description:
            "REST/JSON, autenticação JWT, documentação OpenAPI (Swagger) e ambiente sandbox para integração.",
        },
        {
          name: "Três versões comerciais",
          description: "Do agente de triagem à jornada completa, com agendamento.",
        },
        {
          name: "Simuladores de custo",
          description: "Custo por versão, para apoiar a negociação com cada operadora.",
        },
        {
          name: "Discovery comercial padronizado",
          description: "Formulário para mapear canais, saídas clínicas e integrações de cada cliente.",
        },
        {
          name: "Saídas clínicas por operadora",
          description: "Regras por grupo de prestador, com exceções tratadas à parte.",
        },
        {
          name: "Modelo SaaS (em validação)",
          description: "Proposta para reduzir o custo de entrada de operadoras de pequeno porte.",
        },
      ],
    },
  ],
  results: {
    eyebrow: "Onde está hoje",
    title: "Propostas e pilotos em estruturação",
    items: [
      "Conversas com federações e cooperativas do Sistema Unimed.",
      "Reuniões técnicas sobre modelo de dados, saídas clínicas e escopo de piloto.",
    ],
  },
  role: [
    "Defini o MVP API-first, as fases e o cronograma da produtização.",
    "Estruturei as versões comerciais e os simuladores de custo.",
    "Conduzi reuniões técnicas com federações e cooperativas, diferenciando POC de piloto operacional.",
    "Propus o modelo SaaS a partir dos feedbacks dos clientes.",
  ],
  relatedCase: { label: "Ver o case Onde Ir", to: "/cases/onde-ir" },
};
