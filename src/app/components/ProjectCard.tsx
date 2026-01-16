import { motion } from "motion/react";
import { Github, ExternalLink, Sparkles } from "lucide-react";

interface ProjectCardProps {
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  highlights?: string[];
  githubUrl?: string;
  liveUrl?: string;
  index: number;
}

export function ProjectCard({
  title,
  subtitle,
  description,
  technologies,
  highlights,
  githubUrl,
  liveUrl,
  index
}: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-slate-200 hover:border-blue-300 hover:scale-[1.02]"
    >
      <div className="p-8">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-2xl mb-2 text-slate-900 group-hover:text-blue-600 transition-colors">
              {title}
            </h3>
            <p className="text-sm text-blue-600 mb-3">{subtitle}</p>
          </div>
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors">
            <Sparkles className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
          </div>
        </div>

        <p className="text-slate-600 mb-6 leading-relaxed">{description}</p>

        {highlights && highlights.length > 0 && (
          <div className="mb-6">
            <p className="text-sm text-slate-500 mb-2">Destaques:</p>
            <ul className="space-y-2">
              {highlights.map((highlight, idx) => (
                <li key={idx} className="text-sm text-slate-700 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mb-6">
          <p className="text-sm text-slate-500 mb-3">Tecnologias:</p>
          <div className="flex flex-wrap gap-2">
            {technologies.map((tech, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm hover:bg-blue-100 hover:text-blue-700 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-all hover:scale-105 text-sm"
            >
              <Github className="w-4 h-4" />
              Ver no GitHub
            </a>
          )}
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 border-2 border-slate-200 text-slate-700 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-all hover:scale-105 text-sm"
            >
              <ExternalLink className="w-4 h-4" />
              Ver Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
