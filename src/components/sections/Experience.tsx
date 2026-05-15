import { motion } from 'framer-motion';
import { Briefcase, Calendar, Building2, ChevronRight } from 'lucide-react';
import { experiences } from '@/data/content';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Card } from '@/components/ui/Card';
import { fadeInUp, staggerContainer } from '@/lib/utils';

export const Experience = () => {
  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-crimson-600/5 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />

      <div className="container-custom relative z-10">
        <SectionTitle 
          title="Experience" 
          subtitle="Journey"
        />

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative">
            {/* Central timeline line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-crimson-500/50 via-crimson-500/30 to-transparent md:-translate-x-1/2" />

            {experiences.map((exp, index) => {
              const isLeft = index % 2 === 0;

              return (
                <motion.div 
                  key={exp.id}
                  variants={fadeInUp}
                  className={`relative mb-12 md:mb-0 md:grid md:grid-cols-2 md:gap-8 ${
                    index !== experiences.length - 1 ? 'md:pb-16' : ''
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-8 md:left-1/2 top-0 w-4 h-4 rounded-full bg-crimson-500 border-4 border-obsidian shadow-lg shadow-crimson-500/30 md:-translate-x-1/2 z-10" />

                  {/* Content */}
                  <div className={`pl-20 md:pl-0 ${isLeft ? 'md:pr-12 md:text-right' : 'md:col-start-2 md:pl-12'}`}>
                    <Card className="relative group">
                      {/* Glow effect on hover */}
                      <div className="absolute inset-0 rounded-2xl bg-crimson-600/0 group-hover:bg-crimson-600/5 transition-colors duration-500" />

                      <div className="relative">
                        {/* Period badge */}
                        <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-crimson-950/50 border border-crimson-500/20 text-crimson-300 text-sm font-medium mb-4 ${isLeft ? 'md:ml-auto' : ''}`}>
                          <Calendar size={14} />
                          {exp.period}
                        </div>

                        <div className="flex items-start gap-4 mb-4">
                          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-crimson-600 to-crimson-800 flex items-center justify-center flex-shrink-0 ${isLeft ? 'md:order-2' : ''}`}>
                            <Briefcase size={22} className="text-white" />
                          </div>
                          <div className={`${isLeft ? 'md:text-right md:order-1' : ''}`}>
                            <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                            <div className="flex items-center gap-2 mt-1 text-gray-400">
                              <Building2 size={14} />
                              <span className="text-sm">{exp.company}</span>
                            </div>
                          </div>
                        </div>

                        <p className="text-gray-400 leading-relaxed text-sm">
                          {exp.description}
                        </p>

                        {/* Decorative corner */}
                        <div className={`absolute top-4 ${isLeft ? 'left-4' : 'right-4'} opacity-0 group-hover:opacity-100 transition-opacity`}>
                          <ChevronRight size={16} className="text-crimson-500" />
                        </div>
                      </div>
                    </Card>
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className={`hidden md:block ${isLeft ? 'md:col-start-2' : 'md:col-start-1 md:row-start-1'}`} />
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
