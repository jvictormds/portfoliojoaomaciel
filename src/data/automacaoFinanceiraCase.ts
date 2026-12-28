import type { CaseContent } from "@/components/cases/CaseTemplate";

export const automacaoFinanceiraCase: CaseContent = {
  slug: "automacao-financeira",
  theme: "case-theme-amber",
  meta: {
    title: "Automação financeira com IA — Case | João Maciel",
    description:
      "Como prototipagem rápida e agentes corporativos provaram automações em processos financeiros sem depender do ciclo longo de TI.",
  },
  hero: {
    eyebrow: "AI Automation · Rapid Prototyping · 2026",
    title: "Automação financeira com IA, do mapeamento ao app em uso",
    subtitle:
      "Como prototipagem rápida e agentes corporativos provaram automações em processos financeiros sem depender do ciclo longo de TI.",
    tags: [
      "AI Automation",
      "Prototipagem rápida",
      "Lovable",
      "Copilot Studio",
      "Agentes de IA",
      "Processos financeiros",
    ],
  },
  challenge: {
    title: "Dois processos manuais no topo da lista",
    paragraphs: [
      "Um discovery de IA na área financeira priorizou dois processos: a conciliação de recebimentos, ainda feita em planilhas, e a conferência de notas fiscais sem ordem de compra, feita nota a nota.",
    ],
  },
  solutions: [
    {
      eyebrow: "A solução",
      title: "Duas frentes, cada uma com a ferramenta adequada",
      items: [
        {
          name: "Conciliação de recebimentos",
          description:
            "App desktop com 6 classificações de conciliação, fila de exceções auditada, repasses incrementais e fechamento de competência.",
        },
        {
          name: "Conferência de notas fiscais",
          description:
            "Agente no Copilot Studio com instruções, 4 habilidades, base de conhecimento e roteiro de testes. Em homologação, depende de integrações com os sistemas de origem.",
        },
      ],
    },
  ],
  timeline: {
    eyebrow: "Conciliação de recebimentos",
    title: "Do mapeamento ao app em quatro meses",
    steps: [
      { date: "Jun 2026", label: "Mapeamento do processo e das regras com o usuário-chave" },
      { date: "Jul 2026", label: "POC web no Lovable" },
      { date: "Set 2026", label: "Segunda iteração validada pelo usuário-chave" },
      { date: "Out 2026", label: "App desktop com as fases 1 a 7 concluídas" },
    ],
    note: "A POC virou app desktop para que os dados financeiros ficassem apenas na máquina do usuário.",
  },
  comparison: {
    title: "O que muda para quem opera",
    before: [
      "Planilhas com PROCV e tabelas dinâmicas",
      "Conferência nota a nota",
      "Dependência de quem conhece o processo",
    ],
    after: [
      "Regras padronizadas",
      "Exceções auditadas",
      "Agente que orienta a conferência",
    ],
  },
  role: [
    "Mapeei os processos com as áreas e consolidei as regras de negócio.",
    "Construí a POC e depois o app desktop de conciliação, com validações a cada iteração.",
    "Construí o agente de conferência no Copilot Studio.",
  ],
};
