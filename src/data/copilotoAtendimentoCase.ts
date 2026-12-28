import type { CaseContent } from "@/components/cases/CaseTemplate";

export const copilotoAtendimentoCase: CaseContent = {
  slug: "copiloto-atendimento",
  theme: "case-theme-rose",
  meta: {
    title: "Copiloto de Atendimento — Do piloto ao business case | João Maciel",
    description:
      "Como um piloto com bons resultados virou um plano de escala com argumento financeiro e integração aos sistemas do atendimento.",
  },
  hero: {
    eyebrow: "GenAI · Customer Service · Unimed-BH · 2026",
    title: "Do piloto ao business case: escalando um copiloto de atendimento",
    subtitle:
      "Como um piloto com bons resultados virou um plano de escala com argumento financeiro e integração aos sistemas do atendimento.",
    metrics: [
      { value: "−19,5%", label: "no tempo médio de atendimento, no piloto" },
      { value: "+11%", label: "no volume de atendimentos, no piloto" },
      { value: "~R$ 545 mil/ano", label: "economia projetada em escala" },
    ],
    tags: ["GenAI", "Copilotos", "RAG", "Customer Service", "Business Case", "ROI", "Integrações"],
  },
  challenge: {
    title: "O piloto mostrou ganho, mas não havia plano para escalar",
    paragraphs: [
      "Atendentes precisavam ler documentos extensos para encontrar a resposta certa. O copiloto consulta as bases internas e sugere respostas padronizadas.",
      "Faltavam o plano e o argumento financeiro para levar a solução a toda a operação.",
    ],
  },
  solutions: [
    {
      eyebrow: "O plano de escala",
      title: "Do resultado do piloto ao planejamento de 2027",
      items: [
        {
          name: "Racional de ROI",
          description:
            "Cenários de ganho de 5% a 20%, com economia projetada de ~R$ 45 mil/mês (~R$ 545 mil/ano) em escala.",
        },
        {
          name: "Interface integrada",
          description:
            "Login único (SSO) e integração com os sistemas de atendimento e de chamados.",
        },
        {
          name: "Priorização",
          description: "Inclusão no planejamento integrado de 2027.",
        },
        {
          name: "Próximos passos",
          description:
            "Revisor automático de respostas e assistente para dúvidas sobre o plano.",
        },
      ],
    },
  ],
  results: {
    eyebrow: "Resultados do piloto",
    title: "O que o piloto mostrou",
    items: [
      "−19,5% no tempo médio de atendimento (TMA).",
      "+11% no volume de atendimentos.",
      "NPS 100 entre os atendentes avaliados.",
    ],
    note: "Amostra pequena: piloto com 15 atendentes, 3 deles com medição quantitativa.",
  },
  role: [
    "Assumi o produto depois do piloto e estruturei a estratégia de escala.",
    "Consolidei o racional de ROI e a apresentação executiva do piloto à escala.",
    "Propus a nova interface integrada e planejei as integrações.",
    "Montei, com o comercial, a apresentação da solução para outras operadoras.",
  ],
};
