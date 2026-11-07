import { Mail, ArrowUpRight } from "lucide-react";
import { personalInfo } from "@/data/content";
import {
  GitHubIcon,
  LinkedInIcon,
  InstagramIcon,
} from "@/components/ui/BrandIcons";

export const Footer = () => {
  return (
    <footer className="relative overflow-hidden">
      {/* Top border glow */}
      <div className="h-px bg-gradient-to-r from-transparent via-crimson-500/50 to-transparent" />

      <div className="bg-gradient-to-b from-charcoal to-obsidian py-16">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <div>
              <h3 className="text-3xl font-black mb-4">
                <span className="text-white">JUAN</span>
                <span className="text-crimson-500">.</span>
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Full Stack Developer crafting digital experiences with passion
                and precision.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">
                Navigation
              </h4>
              <div className="flex flex-col gap-3">
                {[
                  "Home",
                  "About",
                  "Experience",
                  "Certificates",
                  "Projects",
                  "Skills",
                  "Contact",
                ].map((link) => (
                  <a
                    key={link}
                    href={`#${link.toLowerCase()}`}
                    className="text-gray-400 hover:text-crimson-400 transition-colors text-sm flex items-center gap-1 group"
                  >
                    {link}
                    <ArrowUpRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">
                Get in Touch
              </h4>
              <div className="space-y-3">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-gray-400 hover:text-crimson-400 transition-colors text-sm flex items-center gap-2"
                >
                  <Mail size={14} />
                  {personalInfo.email}
                </a>
                <p className="text-gray-400 text-sm">{personalInfo.location}</p>
                <div className="flex items-center gap-3 pt-2">
                  <a
                    href={personalInfo.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-crimson-500/50 transition-all"
                  >
                    <GitHubIcon size={18} />
                  </a>
                  <a
                    href={personalInfo.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-crimson-500/50 transition-all"
                  >
                    <LinkedInIcon size={18} />
                  </a>
                  <a
                    href={personalInfo.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-crimson-500/50 transition-all"
                  >
                    <InstagramIcon size={18} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm flex items-center gap-1">
              Created by Juan Putra Omartio
            </p>
            <p className="text-gray-600 text-sm">
              © {new Date().getFullYear()} All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
