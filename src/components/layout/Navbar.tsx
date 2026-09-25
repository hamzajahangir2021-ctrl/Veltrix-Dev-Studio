"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Mail, Phone, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/config";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Work", href: "/#work" },
  { name: "Process", href: "/#process" },
  { name: "About", href: "/about" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactPopupOpen, setContactPopupOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close popup on Escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setContactPopupOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-background/80 backdrop-blur-md border-b border-border py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <Link href="/" className="flex flex-col z-50">
            <span className="font-bold text-lg leading-tight tracking-tight">VELTRIC</span>
            <span className="text-xs text-muted-foreground font-medium tracking-widest">DEV STUDIO</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <button
              onClick={() => setContactPopupOpen(true)}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Contact
            </button>
            <Link href="/contact">
              <Button size="sm">Start a Project</Button>
            </Link>
          </nav>

          {/* Mobile Nav Toggle */}
          <button
            className="md:hidden z-50 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Mobile Menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-40 bg-background flex flex-col pt-24 px-6"
              >
                <nav className="flex flex-col space-y-6 text-2xl font-medium">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-foreground hover:text-primary transition-colors border-b border-border pb-4"
                    >
                      {link.name}
                    </Link>
                  ))}
                  <button
                    onClick={() => { setMobileMenuOpen(false); setContactPopupOpen(true); }}
                    className="text-foreground hover:text-primary transition-colors border-b border-border pb-4 text-left text-2xl font-medium"
                  >
                    Contact
                  </button>
                </nav>
                <div className="mt-auto pb-12 flex flex-col gap-4">
                  <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                    <Button size="lg" className="w-full">Start a Project</Button>
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Contact Popup Modal */}
      <AnimatePresence>
        {contactPopupOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setContactPopupOpen(false)}
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
            />
            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-[70] flex items-center justify-center p-4"
            >
              <div className="bg-card border border-border rounded-2xl shadow-2xl w-full max-w-md p-8 relative">
                <button
                  onClick={() => setContactPopupOpen(false)}
                  className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Close contact popup"
                >
                  <X size={20} />
                </button>

                <h3 className="text-2xl font-bold mb-2">Get in Touch</h3>
                <p className="text-muted-foreground text-sm mb-8">Feel free to reach out through any of these channels.</p>

                <div className="space-y-5">
                  {/* Email */}
                  <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 border border-border hover:bg-muted transition-colors group">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Mail size={20} />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground mb-0.5">Email</div>
                      <div className="text-sm font-medium">{siteConfig.contact.email}</div>
                    </div>
                  </a>

                  {/* Phone / WhatsApp */}
                  <a href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 border border-border hover:bg-muted transition-colors group">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Phone size={20} />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground mb-0.5">Phone / WhatsApp</div>
                      <div className="text-sm font-medium">{siteConfig.contact.phone}</div>
                    </div>
                  </a>

                  {/* Social Links */}
                  <div className="grid grid-cols-3 gap-3 pt-2">
                    <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 p-3 rounded-xl bg-muted/50 border border-border hover:bg-muted transition-colors text-center">
                      <ExternalLink size={16} className="text-primary" />
                      <span className="text-xs font-medium">LinkedIn</span>
                    </a>
                    <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 p-3 rounded-xl bg-muted/50 border border-border hover:bg-muted transition-colors text-center">
                      <ExternalLink size={16} className="text-primary" />
                      <span className="text-xs font-medium">GitHub</span>
                    </a>
                    <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 p-3 rounded-xl bg-muted/50 border border-border hover:bg-muted transition-colors text-center">
                      <ExternalLink size={16} className="text-primary" />
                      <span className="text-xs font-medium">Instagram</span>
                    </a>
                  </div>
                </div>

                {/* CTA */}
                <div className="mt-8 pt-6 border-t border-border">
                  <Link href="/contact" onClick={() => setContactPopupOpen(false)}>
                    <Button className="w-full">Start a Project</Button>
                  </Link>
                </div>

                <p className="text-xs text-center text-muted-foreground mt-4">
                  ✨ Veltrix is always there to assist you.
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
