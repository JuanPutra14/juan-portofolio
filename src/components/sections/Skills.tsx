import { motion } from "framer-motion";
import { Code2, Database, Globe, Wrench, Terminal, Cpu } from "lucide-react";
import { techStacks } from "@/data/content";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Card } from "@/components/ui/Card";
import { fadeInUp, staggerContainer } from "@/lib/utils";

const categoryIcons: Record<string, React.ReactNode> = {
  Languages: <Code2 size={24} />,
  Frontend: <Globe size={24} />,
  Backend: <Terminal size={24} />,
  Database: <Database size={24} />,
  Tools: <Wrench size={24} />,
};

const categoryColors: Record<string, string> = {
  Languages:
    "from-amber-500/20 to-orange-600/20 text-amber-400 border-amber-500/20",
  Frontend:
    "from-crimson-500/20 to-red-600/20 text-crimson-400 border-crimson-500/20",
  Backend: "from-blue-500/20 to-indigo-600/20 text-blue-400 border-blue-500/20",
  Database:
    "from-emerald-500/20 to-teal-600/20 text-emerald-400 border-emerald-500/20",
  Tools:
    "from-purple-500/20 to-violet-600/20 text-purple-400 border-purple-500/20",
};

export const Skills = () => {
  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-crimson-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10">
        <SectionTitle title="Tech Stack" subtitle="Expertise" />

        {/* Featured skills marquee-style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 overflow-hidden"
        >
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "JavaScript",
              "TypeScript",
              "React.js",
              "Next.js",
              "Node.js",
              "Golang",
              "MySQL",
              "PostgreSQL",
              "Docker",
              "Git",
            ].map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.1, y: -2 }}
                className="px-5 py-2.5 rounded-full bg-gradient-to-r from-crimson-950/50 to-crimson-900/30 border border-crimson-500/20 text-crimson-300 text-sm font-medium backdrop-blur-sm hover:border-crimson-500/40 hover:from-crimson-900/50 hover:to-crimson-800/30 transition-all duration-300 cursor-default"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Category Cards */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {techStacks.map((stack) => (
            <motion.div key={stack.category} variants={fadeInUp}>
              <Card className="group h-full">
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${categoryColors[stack.category]} flex items-center justify-center border`}
                  >
                    {categoryIcons[stack.category]}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {stack.category}
                    </h3>
                    <p className="text-gray-500 text-xs">
                      {stack.items.length} technologies
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {stack.items.map((item) => (
                    <motion.span
                      key={item}
                      whileHover={{ scale: 1.05 }}
                      className="px-3 py-2 rounded-lg bg-white/[0.05] text-gray-300 text-sm font-medium border border-white/[0.08] hover:bg-crimson-950/30 hover:text-crimson-300 hover:border-crimson-500/20 transition-all duration-300 cursor-default"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Tools section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
            <Cpu size={18} className="text-crimson-400" />
            <span className="text-gray-400 text-sm">
              Always learning and exploring new technologies
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
