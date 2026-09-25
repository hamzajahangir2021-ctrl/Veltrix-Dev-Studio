import Link from "next/link";
import { siteConfig } from "@/data/config";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="flex flex-col">
            <Link href="/" className="flex flex-col mb-4">
              <span className="font-bold text-xl leading-tight tracking-tight">VELTRIC</span>
              <span className="text-xs text-muted-foreground font-medium tracking-widest">DEV STUDIO</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs mb-6">
              {siteConfig.description}
            </p>
          </div>
          
          <div>
            <h4 className="font-medium mb-4">Navigation</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-foreground transition-colors">Home</Link></li>
              <li><Link href="/services" className="hover:text-foreground transition-colors">Services</Link></li>
              <li><Link href="/#work" className="hover:text-foreground transition-colors">Work</Link></li>
              <li><Link href="/about" className="hover:text-foreground transition-colors">About</Link></li>
              <li><Link href="/#process" className="hover:text-foreground transition-colors">Process</Link></li>
              <li><Link href="/contact" className="hover:text-foreground transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium mb-4">Services</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/services#website-development" className="hover:text-foreground transition-colors">Website Development</Link></li>
              <li><Link href="/services#interactive-3d" className="hover:text-foreground transition-colors">3D & Interactive</Link></li>
              <li><Link href="/services#ecommerce" className="hover:text-foreground transition-colors">E-commerce</Link></li>
              <li><Link href="/services#web-applications" className="hover:text-foreground transition-colors">Web Applications</Link></li>
              <li><Link href="/services#ui-ux" className="hover:text-foreground transition-colors">UI/UX Design</Link></li>
              <li><Link href="/services#ai-integration" className="hover:text-foreground transition-colors">AI Integration</Link></li>
              <li><Link href="/services#social-media" className="hover:text-foreground transition-colors">Social Media Management</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-muted-foreground mb-6">
              <li className="flex items-center gap-2">
                <span className="text-foreground font-medium">Email:</span>
                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-foreground transition-colors">{siteConfig.contact.email}</a>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-foreground font-medium">Phone:</span>
                <span>{siteConfig.contact.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-foreground font-medium">WhatsApp:</span>
                <span>{siteConfig.contact.whatsapp}</span>
              </li>
            </ul>
            <h4 className="font-medium mb-3 text-sm">Social</h4>
            <div className="flex flex-wrap gap-4 text-sm">
              <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                LinkedIn
              </a>
              <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                GitHub
              </a>
              <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                Instagram
              </a>
            </div>
          </div>
        </div>

        {/* Veltrix note */}
        <div className="text-center py-6 border-t border-border mb-6">
          <p className="text-sm text-muted-foreground">
            ✨ <span className="font-medium text-foreground">Veltrix</span> is always there to assist you.
          </p>
        </div>
        
        <div className="pt-4 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
