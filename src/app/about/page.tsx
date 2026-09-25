import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/config";

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-24">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Independent Developer.<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-300 to-neutral-600">Direct Communication.</span><br/>
            Custom Solutions.
          </h1>
          <p className="text-xl text-muted-foreground">
            Veltric Dev Studio is an independent developer-led studio focused on building modern websites, web applications, e-commerce experiences, and AI-powered digital solutions.
          </p>
        </div>

        {/* Bio Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center mb-32 max-w-6xl mx-auto">
          <div className="aspect-[4/5] relative rounded-3xl overflow-hidden border border-border bg-muted">
  <img
    src="/Hamza.jpeg"
    alt="Hamza Jahangir"
    className="w-full h-full object-cover"
  />
</div>
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">The Developer Behind The Code</h2>
            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
              <p>
                {siteConfig.author.bio}
              </p>
              <p>
                Unlike large agencies where your project gets passed between account managers and junior developers, Veltric guarantees direct communication. When you work with Veltric, you're speaking directly to the person writing your code.
              </p>
              <p>
                This ensures better understanding of your business goals, faster turnaround times, and a higher quality final product tailored exactly to your specifications.
              </p>
            </div>
            
            <div className="pt-6 border-t border-border/50">
              <h3 className="font-medium mb-4">Core Competencies</h3>
              <div className="flex flex-wrap gap-2">
                {siteConfig.author.skills.map(skill => (
                  <span key={skill} className="bg-muted px-3 py-1.5 rounded-md text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Experience & Education */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
           <div className="space-y-6">
             <h2 className="text-2xl font-bold border-b border-border pb-4">Experience</h2>
             <div className="space-y-4">
                <div>
                  <h4 className="font-medium">{siteConfig.author.experience}</h4>
                  <p className="text-sm text-muted-foreground mt-1">Working with startups, businesses, and agencies globally to deliver production-ready applications.</p>
                </div>
             </div>
           </div>
           
           <div className="space-y-6">
             <h2 className="text-2xl font-bold border-b border-border pb-4">Education & Certifications</h2>
             <div className="space-y-4">
                <div>
                  <h4 className="font-medium">{siteConfig.author.education}</h4>
                  <p className="text-sm text-muted-foreground mt-1">Foundational computer science principles applied to modern web architecture.</p>
                </div>
                {siteConfig.author.certifications.map(cert => (
                  <div key={cert}>
                    <h4 className="font-medium">{cert}</h4>
                  </div>
                ))}
             </div>
           </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-card border border-border p-12 md:p-20 rounded-3xl max-w-5xl mx-auto relative overflow-hidden">
           <h2 className="text-3xl font-bold mb-6">Ready to start your project?</h2>
           <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
             Get in touch to discuss your requirements and see how Veltric can help your business grow.
           </p>
           <Link href="/contact">
             <Button size="lg" className="h-14 px-10 text-base">Let's Talk</Button>
           </Link>
        </div>

      </div>
    </div>
  );
}
