export const SITE = {
  name: "ANGOPETRO Trade & Energy",
  email: "geral@angopetro.com",
  phone: "+244 923 624 930",
  tel: "+244923624930",
  whatsapp: "https://wa.me/244923624930",
  address: "Av. 21 de Janeiro, Casa 112, Morro Bento, Município da Samba, Luanda – Angola.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://angopetro-website.vercel.app",
} as const;

export interface Service { id: string; title: string; text: string; cta: string }

export const SERVICES: readonly Service[] = [
  { id: "licenciamento", title: "Licenciamento e autorizações", cta: "Pedir informação sobre licenciamento",
    text: "Assessoria e acompanhamento de processos de licenciamento para abastecimento de aeronaves, organização documental e renovação de autorizações." },
  { id: "contratual", title: "Arbitragem e gestão contratual", cta: "Pedir informação sobre gestão contratual",
    text: "Análise de contratos, identificação de riscos, apoio à negociação e prevenção de conflitos, incluindo mediação e arbitragem no âmbito contratado." },
  { id: "energia", title: "Consultoria petrolífera e energética", cta: "Pedir informação sobre consultoria energética",
    text: "Análise de oportunidades, diagnóstico empresarial, estruturação de projectos e avaliação de riscos comerciais e operacionais." },
  { id: "aviacao", title: "Consultoria para aviação", cta: "Pedir informação sobre aviação",
    text: "Apoio documental, administrativo e estratégico a projectos relacionados com operações de abastecimento de aeronaves e actividades conexas." },
  { id: "empresarial", title: "Consultoria empresarial", cta: "Pedir informação sobre consultoria empresarial",
    text: "Organização de projectos, avaliação de oportunidades, estruturação de negócios e acompanhamento de parceiros." },
];

export const SECTORS = ["Aviação", "Petróleo e gás", "Energia", "Logística", "Comércio e serviços", "Investimento", "Empresas nacionais", "Investidores estrangeiros"] as const;

export const STEPS = [
  ["Diagnóstico", "Compreensão do objectivo e dos principais desafios."],
  ["Análise", "Recolha de documentação, requisitos e riscos."],
  ["Planeamento", "Definição de etapas, responsabilidades e prioridades."],
  ["Execução", "Acompanhamento das diligências acordadas."],
  ["Monitorização", "Comunicação dos avanços e das pendências."],
  ["Conclusão", "Consolidação de resultados e recomendações."],
] as const;

export const SERVICE_OPTIONS = [...SERVICES.map((s) => s.title), "Outro assunto"] as const;
