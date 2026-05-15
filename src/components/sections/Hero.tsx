import { motion } from "framer-motion";
import {
  ArrowDown,
  Sparkles,
  Code2,
  Database,
  MapPin,
  Calendar,
} from "lucide-react";
import { personalInfo } from "@/data/content";
import {
  GitHubIcon,
  LinkedInIcon,
  InstagramIcon,
} from "@/components/ui/BrandIcons";
import { fadeInUp, fadeInRight, staggerContainer } from "@/lib/utils";

export const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative overflow-hidden pt-20"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(220,38,38,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(220,38,38,0.03)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />

        {/* Floating geometric shapes */}
        <motion.div
          className="absolute top-20 left-[10%] w-64 h-64 border border-crimson-500/20 rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute top-40 right-[15%] w-48 h-48 border border-crimson-500/10 rounded-full"
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute bottom-32 left-[20%] w-32 h-32 bg-crimson-600/5 rounded-full blur-2xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Code snippets floating */}
        <motion.div
          className="absolute top-[30%] right-[10%] text-crimson-500/10 font-mono text-sm"
          animate={{ y: [-10, 10, -10], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 6, repeat: Infinity }}
        >
          {"<React />"}
        </motion.div>
        <motion.div
          className="absolute bottom-[25%] left-[8%] text-crimson-500/10 font-mono text-sm"
          animate={{ y: [10, -10, 10], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 7, repeat: Infinity }}
        >
          {"const dev = new Developer()"}
        </motion.div>
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-5rem)]">
          {/* Left Column - Text Content */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="order-2 lg:order-1"
          >
            {/* Badge */}
            <motion.div variants={fadeInUp} className="mb-6">
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-crimson-950/50 border border-crimson-500/30 text-crimson-300 text-sm font-medium backdrop-blur-sm">
                <Sparkles size={14} className="text-crimson-400" />
                <span>Available for Opportunities</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
            </motion.div>

            {/* Main Title */}
            <motion.div variants={fadeInUp} className="mb-6">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-none">
                <span className="text-white">JUAN</span>
                <span className="text-crimson-500">.</span>
              </h1>
              <div className="mt-3 flex items-center gap-3">
                <div className="h-px w-12 bg-gradient-to-r from-crimson-500 to-transparent" />
                <span className="text-lg md:text-xl text-gray-400 font-light tracking-wide uppercase">
                  Putra Omartio
                </span>
              </div>
            </motion.div>

            {/* Role */}
            <motion.div variants={fadeInUp} className="mb-6">
              <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <Code2 size={18} className="text-crimson-400" />
                <span className="text-base text-gray-300 font-medium">
                  Full Stack Developer
                </span>
                <span className="w-1 h-1 rounded-full bg-crimson-500" />
                <span className="text-base text-gray-500">
                  {personalInfo.age} Years Old
                </span>
              </div>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={fadeInUp}
              className="text-gray-400 text-base md:text-lg max-w-lg mb-8 leading-relaxed"
            >
              {personalInfo.summary}
            </motion.p>

            {/* Quick Info */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap items-center gap-4 mb-8"
            >
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <MapPin size={14} className="text-crimson-400" />
                <span>{personalInfo.location}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <Calendar size={14} className="text-crimson-400" />
                <span>{personalInfo.birthDate}</span>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap items-center gap-4 mb-10"
            >
              <a
                href="#contact"
                className="group relative px-7 py-3.5 bg-crimson-600 hover:bg-crimson-700 text-white rounded-full font-semibold transition-all duration-300 hover:scale-105 flex items-center gap-2 overflow-hidden shadow-lg shadow-crimson-900/30"
              >
                <span className="relative z-10">Let's Collaborate</span>
                <ArrowDown
                  size={16}
                  className="relative z-10 group-hover:translate-y-1 transition-transform"
                />
              </a>
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 bg-white/5 hover:bg-white/10 text-white rounded-full font-semibold transition-all duration-300 hover:scale-105 flex items-center gap-2 border border-white/10 hover:border-crimson-500/30"
              >
                <GitHubIcon size={16} />
                View GitHub
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={fadeInUp} className="flex items-center gap-4">
              <span className="text-gray-600 text-sm">Follow:</span>
              <div className="flex items-center gap-3">
                <a
                  href={personalInfo.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-crimson-500/50 hover:bg-crimson-950/30 transition-all duration-300"
                >
                  <GitHubIcon size={16} />
                </a>
                <a
                  href={personalInfo.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-crimson-500/50 hover:bg-crimson-950/30 transition-all duration-300"
                >
                  <LinkedInIcon size={16} />
                </a>
                <a
                  href={personalInfo.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-crimson-500/50 hover:bg-crimson-950/30 transition-all duration-300"
                >
                  <InstagramIcon size={16} />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Profile Image */}
          <motion.div
            variants={fadeInRight}
            initial="initial"
            animate="animate"
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Glow behind image */}
              <div className="absolute inset-0 bg-gradient-to-br from-crimson-600/30 to-crimson-900/20 rounded-3xl blur-3xl scale-110" />

              {/* Decorative ring */}
              <motion.div
                className="absolute -inset-3 rounded-3xl border border-crimson-500/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute -inset-6 rounded-3xl border border-crimson-500/10"
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              />

              {/* Image container */}
              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-crimson-950/50">
                <img
                  src="/images/juan.png"
                  alt="Juan Putra Omartio"
                  className="w-full h-full object-cover"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 via-transparent to-transparent" />
              </div>

              {/* Floating badge */}
              <motion.div
                className="absolute -bottom-4 -left-4 px-4 py-2 rounded-xl bg-crimson-950/80 backdrop-blur-md border border-crimson-500/30 text-crimson-300 text-sm font-medium"
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Open to Work
                </div>
              </motion.div>

              {/* Stats floating card */}
              <motion.div
                className="absolute -top-4 -right-4 px-4 py-3 rounded-xl bg-white/5 backdrop-blur-md border border-white/10"
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-crimson-950/50 flex items-center justify-center">
                    <Database size={18} className="text-crimson-400" />
                  </div>
                  <div>
                    <div className="text-lg font-bold text-white">5+</div>
                    <div className="text-xs text-gray-500">Projects</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.a
            href="#about"
            className="flex flex-col items-center gap-2 text-gray-500 hover:text-crimson-400 transition-colors"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <ArrowDown size={16} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};
