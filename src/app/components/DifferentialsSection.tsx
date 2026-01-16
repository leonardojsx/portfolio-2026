import { motion } from "motion/react";
import { Rocket, Brain, BarChart3, Puzzle, Smartphone } from "lucide-react";

export function DifferentialsSection() {
  const differentials = [
    {
      icon: Rocket,
      title: "Performance e escalabilidade",
      description: "Aplicações otimizadas para crescimento e alto volume de dados"
    },
    {
      icon: Brain,
      title: "Domínio de regras de negócio",
      description: "Compreensão profunda de processos empresariais complexos"
    },
    {
      icon: BarChart3,
      title: "Dashboards e relatórios complexos",
      description: "Visualização de dados clara e interativa para tomada de decisões"
    },
    {
      icon: Puzzle,
      title: "Componentes reutilizáveis",
      description: "Arquitetura modular que acelera desenvolvimento e manutenção"
    },
    {
      icon: Smartphone,
      title: "Design responsivo e acessível",
      description: "Experiências consistentes em todos os dispositivos"
    }
  ];

  return (
    <section className="py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-6">
            Diferenciais
          </h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto mb-6"></div>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            O que me torna um parceiro estratégico para seu projeto.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {differentials.map((diff, index) => {
            const Icon = diff.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-slate-800 rounded-xl p-6 hover:bg-slate-700 transition-all duration-300 border border-slate-700 hover:border-blue-500 hover:scale-105 hover:shadow-2xl"
              >
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-500 transition-all group-hover:scale-110">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl mb-3 group-hover:text-blue-400 transition-colors">
                  {diff.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {diff.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
