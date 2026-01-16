import { motion } from "motion/react";
import {
  Code2,
  Database,
  Layers,
  BarChart3,
  CheckCircle2,
  Workflow
} from "lucide-react";

export function TechStackSection() {
  const techCategories = [
    {
      title: "Frontend",
      icon: Code2,
      color: "blue",
      technologies: ["Vue.js", "React", "Next.js", "JavaScript", "CSS Modules", "Bootstrap Vue"]
    },
    {
      title: "Gerenciamento de Estado",
      icon: Database,
      color: "green",
      technologies: ["Vuex", "Context API"]
    },
    {
      title: "Integrações",
      icon: Workflow,
      color: "purple",
      technologies: ["Axios", "APIs REST"]
    },
    {
      title: "UX & Visualização",
      icon: BarChart3,
      color: "orange",
      technologies: ["ECharts", "FullCalendar", "SweetAlert2"]
    },
    {
      title: "Qualidade & Arquitetura",
      icon: Layers,
      color: "teal",
      technologies: ["ESLint", "Arquitetura modular", "Component-driven development"]
    }
  ];

  const colorClasses = {
    blue: {
      bg: "bg-blue-100",
      icon: "text-blue-600",
      hover: "hover:bg-blue-600",
      border: "border-blue-200"
    },
    green: {
      bg: "bg-green-100",
      icon: "text-green-600",
      hover: "hover:bg-green-600",
      border: "border-green-200"
    },
    purple: {
      bg: "bg-purple-100",
      icon: "text-purple-600",
      hover: "hover:bg-purple-600",
      border: "border-purple-200"
    },
    orange: {
      bg: "bg-orange-100",
      icon: "text-orange-600",
      hover: "hover:bg-orange-600",
      border: "border-orange-200"
    },
    teal: {
      bg: "bg-teal-100",
      icon: "text-teal-600",
      hover: "hover:bg-teal-600",
      border: "border-teal-200"
    }
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-6 text-slate-900">
            Stack Tecnológica
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Ferramentas e tecnologias modernas para criar soluções escaláveis e eficientes.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {techCategories.map((category, index) => {
            const Icon = category.icon;
            const colors = colorClasses[category.color as keyof typeof colorClasses];

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`group bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border-2 ${colors.border} hover:scale-105`}
              >
                <div className={`w-14 h-14 ${colors.bg} ${colors.hover} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-all`}>
                  <Icon className={`w-7 h-7 ${colors.icon} group-hover:text-white transition-colors`} />
                </div>

                <h3 className="text-xl mb-4 text-slate-900">
                  {category.title}
                </h3>

                <ul className="space-y-2">
                  {category.technologies.map((tech, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-slate-600">
                      <CheckCircle2 className={`w-4 h-4 ${colors.icon} flex-shrink-0 mt-1`} />
                      <span className="text-sm">{tech}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
