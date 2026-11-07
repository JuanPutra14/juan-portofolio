import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { certificates } from "@/data/content";

export const Certificates = () => {
  return (
    <section id="certificates" className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-crimson-500 font-semibold tracking-widest uppercase text-sm">
            My Certificates
          </span>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Certificates and achievements that represent my learning journey and
            professional growth.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((certificate, index) => (
            <motion.div
              key={certificate.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group rounded-2xl overflow-hidden
                bg-white/5 border border-white/10
                hover:border-crimson-500/50
                transition-all duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-white">
                <img
                  src={certificate.image}
                  alt={certificate.title}
                  loading="lazy"
                  decoding="async"
                  width={800}
                  height={600}
                  className="w-full h-full object-contain
                    group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 text-crimson-400 mb-3">
                  <Award size={18} />
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    {certificate.date}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2">
                  {certificate.title}
                </h3>

                <p className="text-sm text-crimson-400 mb-3">
                  {certificate.issuer}
                </p>

                <p className="text-gray-400 text-sm leading-relaxed mb-5">
                  {certificate.description}
                </p>

                <a
                  href={certificate.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2
                    text-white text-sm font-medium
                    hover:text-crimson-400 transition-colors"
                >
                  View Certificate
                  <ExternalLink size={15} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
