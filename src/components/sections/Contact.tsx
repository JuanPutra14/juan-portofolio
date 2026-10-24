import { motion } from "framer-motion";
import { Mail, MapPin, Clock, ExternalLink, Copy, Check } from "lucide-react";
import { useState } from "react";
import { personalInfo } from "@/data/content";
import {
  GitHubIcon,
  LinkedInIcon,
  InstagramIcon,
  WhatsAppIcon,
} from "@/components/ui/BrandIcons";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Card } from "@/components/ui/Card";
import { fadeInUp, staggerContainer } from "@/lib/utils";

export const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // mailto dengan subject & body prefilled
  const mailtoLink = `mailto:${personalInfo.email}?subject=Hello%20Juan%20-%20Project%20Inquiry&body=Hi%20Juan%2C%0A%0AI%20saw%20your%20portfolio%20and%20I'm%20interested%20in%20discussing%20a%20project%20with%20you.%0A%0AProject%20Details%3A%0A-%0A%0ABest%20regards`;

  const contactActions = [
    {
      icon: WhatsAppIcon,
      label: "WhatsApp",
      value: personalInfo.phone,
      href: `https://wa.me/62${personalInfo.phone
        .replace(/[^0-9]/g, "")
        .replace(
          /^0/,
          "",
        )}?text=Hi%20Juan%2C%20I%20saw%20your%20portfolio%20and%20I'm%20interested%20in%20working%20with%20you!`,
      color:
        "from-emerald-600/20 to-emerald-800/20 text-emerald-400 border-emerald-500/20 hover:bg-emerald-950/30 hover:border-emerald-500/40",
      description: "Fastest response",
      badge: "Instant",
    },
    {
      icon: Mail,
      label: "Email",
      value: personalInfo.email,
      href: mailtoLink,
      color:
        "from-crimson-600/20 to-crimson-800/20 text-crimson-400 border-crimson-500/20 hover:bg-crimson-950/30 hover:border-crimson-500/40",
      description: "Prefilled message",
      badge: "Compose",
    },
    {
      icon: LinkedInIcon,
      label: "LinkedIn",
      value: "Juan Putra Omartio",
      href: personalInfo.social.linkedin,
      color:
        "from-blue-600/20 to-blue-800/20 text-blue-400 border-blue-500/20 hover:bg-blue-950/30 hover:border-blue-500/40",
      description: "Professional network",
      badge: "Connect",
    },
  ];

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-crimson-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10">
        <SectionTitle title="Get In Touch" subtitle="Contact" />

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          {/* Headline */}
          <motion.div variants={fadeInUp} className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Let's Build Something{" "}
              <span className="text-crimson-500">Amazing</span> Together
            </h3>
            <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Click any channel below — it will open directly in the app with a
              prefilled message ready to send.
            </p>
          </motion.div>

          {/* Contact Action Cards */}
          <motion.div
            variants={fadeInUp}
            className="grid md:grid-cols-3 gap-6 mb-12"
          >
            {contactActions.map((action) => (
              <a
                key={action.label}
                href={action.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative p-6 rounded-2xl bg-gradient-to-br ${action.color} border transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1`}
              >
                {/* Badge */}
                <div className="absolute top-4 right-4 px-2 py-1 rounded-md bg-white/10 text-[10px] font-semibold uppercase tracking-wider text-white/70">
                  {action.badge}
                </div>

                <div className="flex items-start justify-between mb-4 mt-2">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                    <action.icon size={22} />
                  </div>
                  <ExternalLink
                    size={16}
                    className="text-gray-600 group-hover:text-white transition-colors opacity-0 group-hover:opacity-100"
                  />
                </div>

                <h4 className="text-lg font-semibold text-white mb-1">
                  {action.label}
                </h4>
                <p className="text-sm text-gray-400 mb-2">{action.value}</p>
                <p className="text-xs text-gray-500">{action.description}</p>

                {/* Hover glow */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-white/5 to-transparent" />
              </a>
            ))}
          </motion.div>

          {/* Email Copy Section */}
          <motion.div variants={fadeInUp} className="mb-12">
            <Card className="p-8 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-crimson-950/30 border border-crimson-500/20 text-crimson-300 text-sm mb-6">
                <Mail size={14} />
                <span>Need to share my email? Copy it directly</span>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <div className="px-6 py-4 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white font-mono text-base sm:text-lg">
                  {personalInfo.email}
                </div>
                <button
                  onClick={copyEmail}
                  className="px-6 py-4 rounded-xl bg-crimson-600 hover:bg-crimson-700 text-white font-medium transition-all duration-300 hover:scale-105 flex items-center gap-2 shadow-lg shadow-crimson-900/30"
                >
                  {copied ? <Check size={18} /> : <Copy size={18} />}
                  {copied ? "Copied!" : "Copy Email"}
                </button>
              </div>
            </Card>
          </motion.div>

          {/* Location & Availability */}
          <motion.div
            variants={fadeInUp}
            className="grid sm:grid-cols-2 gap-6 mb-12"
          >
            <Card hover={false} className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-crimson-950/50 border border-crimson-500/20 flex items-center justify-center flex-shrink-0">
                <MapPin size={20} className="text-crimson-400" />
              </div>
              <div>
                <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">
                  Based In
                </p>
                <p className="text-white font-medium">
                  {personalInfo.location}
                </p>
              </div>
            </Card>

            <Card hover={false} className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-950/50 border border-emerald-500/20 flex items-center justify-center flex-shrink-0">
                <Clock size={20} className="text-emerald-400" />
              </div>
              <div>
                <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">
                  Availability
                </p>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <p className="text-white font-medium">Open to Work</p>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={fadeInUp} className="text-center">
            <p className="text-gray-500 text-sm mb-6">
              Or connect with me on social media
            </p>
            <div className="flex items-center justify-center gap-4">
              {[
                {
                  icon: GitHubIcon,
                  href: personalInfo.social.github,
                  label: "GitHub",
                },
                {
                  icon: LinkedInIcon,
                  href: personalInfo.social.linkedin,
                  label: "LinkedIn",
                },
                {
                  icon: InstagramIcon,
                  href: personalInfo.social.instagram,
                  label: "Instagram",
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center gap-2"
                >
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-crimson-500/50 hover:bg-crimson-950/30 transition-all duration-300">
                    <social.icon size={22} />
                  </div>
                  <span className="text-xs text-gray-500 group-hover:text-crimson-400 transition-colors">
                    {social.label}
                  </span>
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
