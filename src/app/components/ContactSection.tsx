import { motion } from "motion/react";
import { Github, Linkedin, Mail, Send } from "lucide-react";

export function ContactSection() {
  const contacts = [
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/leonardo-jose-b72460368/",
      color: "bg-blue-600 hover:bg-blue-700"
    },
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/leonardojsx",
      color: "bg-slate-900 hover:bg-slate-800"
    },
    {
      icon: Mail,
      label: "E-mail",
      href: "mailto:leonardojsdev@gmail.com",
      color: "bg-green-600 hover:bg-green-700"
    }
  ];

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-blue-50 via-slate-50 to-blue-50">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full mb-6">
              <Send className="w-4 h-4" />
              <span className="text-sm">Entre em contato</span>
            </div>
          </div>

          <h2 className="text-4xl md:text-5xl mb-6 text-slate-900">
            Vamos construir algo juntos?
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-lg text-slate-600 mb-12 max-w-2xl mx-auto">
            Estou disponível para novos projetos e oportunidades. Entre em contato através das redes abaixo.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            {contacts.map((contact, index) => {
              const Icon = contact.icon;
              return (
                <motion.a
                  key={index}
                  href={contact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className={`group flex items-center gap-3 px-8 py-4 ${contact.color} text-white rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{contact.label}</span>
                </motion.a>
              );
            })}
          </motion.div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-24 pt-8 border-t border-slate-200 text-center"
      >
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} Leonardo José da Silva. Desenvolvido com React e Tailwind CSS.
        </p>
      </motion.div>
    </section>
  );
}