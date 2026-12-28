import type { CaseContent } from "@/components/cases/CaseTemplate";

export const copilotosSolCase: CaseContent = {
  slug: "copilotos-sol",
  theme: "case-theme-blue",
  meta: {
    title: "Copilotos de IA para médicos — Case | João Maciel",
    description:
      "Como medimos o uso de copilotos de IA generativa por médicos cooperados e usamos os dados para decidir onde ampliar.",
  },
  hero: {
    eyebrow: "GenAI · Healthcare · Unimed-BH · 2026",
    title: "Copilotos de IA no consultório: adoção como métrica de produto",
    subtitle:
      "Como medimos o uso de copilotos de IA generativa por médicos cooperados e usamos os dados para decidir onde ampliar.",
    metrics: [
      { value: "74%", label: "dos médicos da base usaram algum copiloto" },
      { value: "91%", label: "abriram o painel de copilotos" },
      { value: "~2×", label: "engajamento do copiloto de Síntese em relação aos demais" },
    ],
    tags: ["GenAI", "Copilotos", "RAG", "Healthcare AI", "Métricas de adoção", "Governança de IA"],
  },
  challenge: {
    title: "A informação existia, mas custava tempo de consulta",
    paragraphs: [
      "Médicos perdiam tempo buscando informações do paciente, protocolos e respostas administrativas durante o atendimento.",
    ],
  },
  solutions: [
    {
      eyebrow: "A solução",
      title: "Um portfólio de copilotos dentro do sistema do consultório",
      items: [
        {
          name: "Síntese de Informações",
          description: "Resume o histórico do paciente. Piloto ampliado.",
        },
        {
          name: "Protocolos Clínicos",
          description: "Responde com base nos protocolos da operadora. Em produção.",
        },
        {
          name: "Dúvidas Frequentes",
          description: "Apoia médicos e secretárias em questões administrativas. Em produção.",
        },
      ],
    },
  ],
  governance: {
    title: "O médico vê de onde veio cada resposta",
    items: [
      "Fonte exibida em cada resposta",
      "Aviso de conteúdo gerado por IA",
      "Validação médica antes de cada ampliação",
      "Documentação e evidências centralizadas",
    ],
  },
  results: {
    eyebrow: "Resultados",
    title: "Os primeiros 4 meses de uso",
    items: [
      "74% dos médicos da base usaram algum copiloto.",
      "Distribuição de uso: Síntese 46,6%, Protocolos 33,2% e Dúvidas 20,2%.",
      "O Síntese teve cerca de 2× mais eventos por médico que os demais, o que justificou sua ampliação.",
      "17 itens de backlog priorizados, com 10 entregues no período.",
    ],
  },
  role: [
    "Consolidei as métricas de adoção e uso, o backlog e a governança documental dos copilotos.",
    "Usei os dados de engajamento para justificar a ampliação do copiloto de Síntese.",
    "Cobrei e acompanhei a observabilidade da solução: rastreio de sessão, custos e roteamento.",
    "Investiguei divergências de dados mapeando as fontes do copiloto contra as do sistema de origem.",
    "Estruturei o posicionamento do copiloto de Síntese para clientes externos.",
  ],
};
