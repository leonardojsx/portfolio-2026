import { motion } from "motion/react";
import { ProjectCard } from "./ProjectCard";

export function ProjectsSection() {
  const projects = [
    {
      title: "Sistema de Gestão de Salários e Comissionamento",
      subtitle: "Sistema de Gestão com Cálculo Automático de INSS",
      description: "Sistema web completo para automação de cálculos salariais e gestão de comissionamento, com cálculo automático e progressivo de INSS conforme tabela oficial de 2025. Solução robusta com dashboard interativo, gestão de usuários, agendamento, treinamentos e sistema de descontos.",
      technologies: [
        "Node.js",
        "Express.js",
        "React 19",
        "MySQL",
        "Knex.js",
        "JWT",
        "Chart.js",
        "Docker",
        "Vite"
      ],
      highlights: [
        "Cálculo progressivo de INSS com recálculo em tempo real",
        "Arquitetura MVC com padrão Repository/Service",
        "Dashboard com gráficos interativos",
        "API RESTful bem documentada",
        "Deploy automatizado na Vercel"
      ]
    },
    {
      title: "Compêndio Mobile – Consulta Agropecuária",
      subtitle: "Compêndio Mobile (Agro)",
      description: "Sistema web responsivo para consulta de agrotóxicos, culturas e pragas com classificação toxicológica por cores, filtros avançados, paginação e modais informativos. Público-alvo: profissionais do agronegócio.",
      technologies: ["Next.js", "React", "CSS Modules", "Axios"],
      highlights: [
        "Alta performance",
        "UX especializada",
        "Arquitetura escalável"
      ]
    },
    {
      title: "NotaFácil Web",
      subtitle: "Sistema de Gestão Empresarial – ERP",
      description: "Sistema completo de vendas, financeiro, estoque e emissão fiscal com dashboards com gráficos interativos, múltiplos módulos integrados e SPA com navegação fluida.",
      technologies: ["Vue.js 2", "Vuex", "Vue Router", "Bootstrap Vue", "ECharts"],
      highlights: [
        "Gestão de estado complexa",
        "Componentes reutilizáveis",
        "Sistemas empresariais em larga escala"
      ]
    },
    {
      title: "ERP para Óticas",
      subtitle: "Sistema de Gestão para Óticas",
      description: "ERP especializado no setor óptico com módulos de vendas, prescrições, estoque, financeiro e CRM. Consultor óptico, pupilômetro digital e gestão de prescrições. Mais de 50 módulos desenvolvidos.",
      technologies: ["Vue.js", "Vuex", "Bootstrap Vue", "FullCalendar", "ECharts"],
      highlights: [
        "UX especializada por domínio",
        "Arquitetura robusta",
        "Sistema altamente escalável"
      ]
    }
  ];

  return (
    <section id="projects" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-6 text-slate-900">
            Projetos em Destaque
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Soluções empresariais robustas e sistemas especializados desenvolvidos com foco em performance e experiência do usuário.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}