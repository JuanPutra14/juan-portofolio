import { motion } from "framer-motion";
import {
  MapPin,
  Calendar,
  Mail,
  Phone,
  GraduationCap,
  Award,
  Zap,
  Target,
  TrendingUp,
} from "lucide-react";
import { personalInfo, education, achievements } from "@/data/content";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Card } from "@/components/ui/Card";
import { fadeInLeft, fadeInRight, staggerContainer } from "@/lib/utils";

export const About = () => {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-crimson-950/10 to-transparent pointer-events-none" />

      <div className="container-custom relative z-10">
        <SectionTitle title="About Me" subtitle="Profile" />

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Column - Personal Info & Stats */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-8"
          >
            {/* Profile Card */}
            <motion.div variants={fadeInLeft}>
              <Card className="relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-crimson-600/10 rounded-full blur-3xl" />

                <div className="relative">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-crimson-500 to-crimson-700 flex items-center justify-center text-white font-bold text-2xl">
                      JP
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">
                        {personalInfo.name}
                      </h3>
                      <p className="text-crimson-400 text-sm">
                        {personalInfo.title}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {[
                      {
                        icon: Calendar,
                        label: "Born",
                        value: personalInfo.birthDate,
                      },
                      {
                        icon: MapPin,
                        label: "From",
                        value: personalInfo.birthPlace,
                      },
                      { icon: Mail, label: "Email", value: personalInfo.email },
                      {
                        icon: Phone,
                        label: "Phone",
                        value: personalInfo.phone,
                      },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center gap-4 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"
                      >
                        <div className="w-10 h-10 rounded-lg bg-crimson-950/50 flex items-center justify-center">
                          <item.icon size={18} className="text-crimson-400" />
                        </div>
                        <div>
                          <p className="text-gray-500 text-xs uppercase tracking-wider">
                            {item.label}
                          </p>
                          <p className="text-gray-300 text-sm font-medium">
                            {item.value}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              variants={fadeInLeft}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { icon: Zap, label: "Projects", value: "5+" },
                { icon: Target, label: "Focus", value: "Full Stack" },
                { icon: TrendingUp, label: "Growth", value: "Rapid" },
                { icon: Award, label: "Score", value: "98/100" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] text-center"
                >
                  <stat.icon
                    size={20}
                    className="text-crimson-400 mx-auto mb-2"
                  />
                  <div className="text-xl font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="text-gray-500 text-xs">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Education & Achievements */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-8"
          >
            {/* Education Timeline */}
            <motion.div variants={fadeInRight}>
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-crimson-950/50 flex items-center justify-center">
                  <GraduationCap size={20} className="text-crimson-400" />
                </div>
                Education Journey
              </h3>

              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-crimson-500/50 via-crimson-500/20 to-transparent" />

                <div className="space-y-6">
                  {education.map((edu, index) => (
                    <motion.div
                      key={edu.id}
                      initial={{ opacity: 0, x: 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.15 }}
                      className="relative pl-14"
                    >
                      {/* Timeline dot */}
                      <div
                        className={`absolute left-0 top-2 w-10 h-10 rounded-full flex items-center justify-center ${
                          index === 0
                            ? "bg-crimson-600 shadow-lg shadow-crimson-600/30"
                            : "bg-white/10 border border-white/20"
                        }`}
                      >
                        <span className="text-xs font-bold text-white">
                          {education.length - index}
                        </span>
                      </div>

                      <Card
                        className={
                          index === 0
                            ? "border-crimson-500/30 bg-crimson-950/10"
                            : ""
                        }
                      >
                        <span className="text-crimson-400 text-sm font-medium">
                          {edu.period}
                        </span>
                        <h4 className="text-lg font-semibold text-white mt-1">
                          {edu.school}
                        </h4>
                        <p className="text-gray-400 mt-1">{edu.level}</p>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Achievements */}
            <motion.div variants={fadeInRight}>
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-crimson-950/50 flex items-center justify-center">
                  <Award size={20} className="text-crimson-400" />
                </div>
                Achievements
              </h3>

              <div className="grid sm:grid-cols-2 gap-4">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="h-full border-crimson-500/20">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-crimson-600 to-crimson-800 flex items-center justify-center flex-shrink-0">
                          <Award size={22} className="text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-white">
                            {achievement.title}
                          </h4>
                          <p className="text-gray-400 text-sm mt-1">
                            {achievement.detail}
                          </p>
                          {achievement.year && (
                            <span className="inline-block mt-2 px-3 py-1 rounded-full bg-crimson-500/10 text-crimson-400 text-xs font-medium">
                              {achievement.year}
                            </span>
                          )}
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
