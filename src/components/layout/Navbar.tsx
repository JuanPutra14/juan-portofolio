import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Mail } from "lucide-react";
import { personalInfo } from "@/data/content";
import { GitHubIcon, LinkedInIcon, InstagramIcon } from "@/components/ui/BrandIcons";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Update active section
      const sections = navLinks.map(link => link.href.replace('#', ''));
      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i]);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-obsidian/90 backdrop-blur-xl border-b border-crimson-900/30 shadow-lg shadow-crimson-950/20"
          : "bg-transparent"
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.a 
            href="#home" 
            className="text-2xl font-black tracking-tight"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-white">JUAN</span>
            <span className="text-crimson-500">.</span>
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-4 py-2 text-sm font-medium transition-colors rounded-full ${
                  activeSection === link.href.replace('#', '')
                    ? "text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {activeSection === link.href.replace('#', '') && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 bg-crimson-600/20 rounded-full border border-crimson-500/30"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            ))}
          </div>

          {/* Social Links - Desktop */}
          <div className="hidden md:flex items-center gap-3">
            <a href={personalInfo.social.github} target="_blank" rel="noopener noreferrer" 
               className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-crimson-500/50 hover:bg-crimson-950/30 transition-all duration-300">
              <GitHubIcon size={16} />
            </a>
            <a href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer"
               className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-crimson-500/50 hover:bg-crimson-950/30 transition-all duration-300">
              <LinkedInIcon size={16} />
            </a>
            <a href={`mailto:${personalInfo.email}`}
               className="w-9 h-9 rounded-full bg-crimson-600/20 border border-crimson-500/30 flex items-center justify-center text-crimson-400 hover:bg-crimson-600/30 hover:text-crimson-300 transition-all duration-300">
              <Mail size={16} />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-crimson-950/30 hover:border-crimson-500/30 transition-all"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-obsidian/95 backdrop-blur-xl border-t border-crimson-900/30"
          >
            <div className="container-custom py-6 flex flex-col gap-2">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-gray-300 hover:text-crimson-400 transition-colors py-3 px-4 rounded-xl hover:bg-white/5 font-medium"
                >
                  {link.name}
                </motion.a>
              ))}
              <div className="flex items-center gap-4 mt-4 pt-4 border-t border-white/10 px-4">
                <a href={personalInfo.social.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                  <GitHubIcon size={20} />
                </a>
                <a href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                  <LinkedInIcon size={20} />
                </a>
                <a href={personalInfo.social.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                  <InstagramIcon size={20} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};
