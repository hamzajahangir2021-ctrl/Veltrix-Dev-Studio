import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { projects } from "@/data/projects";
import { Button } from "@/components/ui/Button";

// In Next.js 15+, params is a Promise, so we must await it.
// Next 14 allows sync, but Next 15 requires async. 
// We're using next@16.3.6 according to package.json, so it's a Promise.

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const project = projects.find(p => p.id === resolvedParams.id);
  
  if (!project) {
    notFound();
  }

  return (
    <article className="min-h-screen pt-32 pb-24">
      {/* Hero */}
      <div className="container mx-auto px-4 md:px-6 mb-12">
        <Link href="/#work" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors">
          <ArrowLeft size={16} className="mr-2" /> Back to Work
        </Link>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8">
          <div>
            <div className="text-primary font-medium mb-3 flex items-center gap-3">
              {project.category}
              {project.isConcept && (
                <span className="bg-muted text-muted-foreground text-xs px-2 py-0.5 rounded-full border border-border">
                  Concept Project
                </span>
              )}
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">{project.name}</h1>
          </div>
          <Link href="/contact">
            <Button>
              Start a Project <ArrowRight size={16} className="ml-2" />
            </Button>
          </Link>
        </div>
      </div>

      <div className="w-full aspect-[21/9] max-h-[70vh] relative mb-16 md:mb-24 bg-muted border-y border-border">
        <Image 
          src={project.image}
          alt={project.name}
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 mb-24">
          <div className="lg:col-span-8 space-y-12">
            <section>
              <h2 className="text-2xl font-bold mb-4">Overview</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {project.description}
              </p>
            </section>
            <section>
              <h2 className="text-2xl font-bold mb-4">The Challenge</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {project.challenge}
              </p>
            </section>
            <section>
              <h2 className="text-2xl font-bold mb-4">The Solution</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {project.solution}
              </p>
            </section>
          </div>
          
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-muted/30 p-8 rounded-2xl border border-border">
              <h3 className="font-semibold mb-6">Project Details</h3>
              <div className="space-y-6">
                <div>
                  <div className="text-sm text-muted-foreground mb-2">Technologies</div>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map(tech => (
                      <span key={tech} className="text-xs bg-background border border-border px-2 py-1 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-2">Key Features</div>
                  <ul className="space-y-2">
                    {project.features.map(feature => (
                      <li key={feature} className="text-sm flex items-start gap-2">
                        <span className="text-primary mt-1">•</span> {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Gallery */}
        <div className="space-y-8 mb-32">
          <h2 className="text-3xl font-bold">Gallery</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {project.gallery.map((img, i) => (
              <div key={i} className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-border bg-muted">
                <Image src={img} alt={`${project.name} gallery image ${i+1}`} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Next CTA */}
        <div className="text-center p-12 md:p-24 bg-muted/20 border border-border rounded-3xl relative overflow-hidden">
           <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent"></div>
           <h2 className="text-3xl md:text-4xl font-bold mb-6 relative z-10">Want something similar?</h2>
           <p className="text-muted-foreground mb-8 max-w-lg mx-auto relative z-10">
             Whether you need exactly this or something completely different, let's talk about your vision.
           </p>
           <Link href="/contact" className="relative z-10">
             <Button size="lg" className="h-14 px-10 text-base">Start Your Project</Button>
           </Link>
        </div>
      </div>
    </article>
  );
}

export function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}
