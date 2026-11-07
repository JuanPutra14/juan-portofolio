import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { personalInfo } from "@/data/content";
import {
  GitHubIcon,
  LinkedInIcon,
  InstagramIcon,
} from "@/components/ui/BrandIcons";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Certificates", href: "#certificates" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    name: "GitHub",
    href: personalInfo.social.github,
    icon: GitHubIcon,
  },
  {
    name: "LinkedIn",
    href: personalInfo.social.linkedin,
    icon: LinkedInIcon,
  },
  {
    name: "Instagram",
    href: personalInfo.social.instagram,
    icon: InstagramIcon,
  },
];

const SocialLinks = ({ mobile = false }: { mobile?: boolean }) => (
  <div
    className={
      mobile
        ? "flex items-center gap-4 mt-4 pt-4 border-t border-white/10 px-4"
        : "hidden md:flex items-center gap-3"
    }
  >
    {socialLinks.map(({ name, href, icon: Icon }, index) => (
      <a
        key={name}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={name}
        className={
          mobile
            ? "text-gray-400 hover:text-white"
            : `w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 ${
                index === 2
                  ? "bg-crimson-600/20 border-crimson-500/30 text-crimson-400 hover:bg-crimson-600/30 hover:text-crimson-300"
                  : "bg-white/5 border-white/10 text-gray-400 hover:text-white hover:border-crimson-500/50 hover:bg-crimson-950/30"
              }`
        }
      >
        <Icon size={mobile ? 20 : 16} />
      </a>
    ))}
  </div>
);

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const handleMobileNavClick = (href: string) => {
    setIsMobileMenuOpen(false);

    window.setTimeout(() => {
      const targetId = href.replace("#", "");
      const targetElement = document.getElementById(targetId);

      if (!targetElement) return;

      window.history.pushState(null, "", href);

      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 300);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      for (let i = navLinks.length - 1; i >= 0; i--) {
        const sectionId = navLinks[i].href.slice(1);
        const element = document.getElementById(sectionId);

        if (element && element.getBoundingClientRect().top <= 150) {
          setActiveSection(sectionId);
          break;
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

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ name, href }) => {
              const isActive = activeSection === href.slice(1);

              return (
                <a
                  key={name}
                  href={href}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors rounded-full ${
                    isActive ? "text-white" : "text-gray-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute inset-0 bg-crimson-600/20 rounded-full border border-crimson-500/30"
                      transition={{
                        type: "spring",
                        bounce: 0.2,
                        duration: 0.6,
                      }}
                    />
                  )}

                  <span className="relative z-10">{name}</span>
                </a>
              );
            })}
          </div>

          <SocialLinks />

          <button
            className="md:hidden w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-crimson-950/30 hover:border-crimson-500/30 transition-all"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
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
              {navLinks.map(({ name, href }, index) => (
                <motion.a
                  key={name}
                  href={href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={(event) => {
                    event.preventDefault();
                    handleMobileNavClick(href);
                  }}
                  className="text-gray-300 hover:text-crimson-400 transition-colors py-3 px-4 rounded-xl hover:bg-white/5 font-medium"
                >
                  {name}
                </motion.a>
              ))}

              <SocialLinks mobile />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};
