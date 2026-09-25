"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export function WhyVeltric() {
  const reasons = [
    { title: "Direct Developer Communication", desc: "No middle-men. You communicate directly with the developer building your project." },
    { title: "Custom Solutions", desc: "No generic templates. Every line of code is tailored to your business needs." },
    { title: "Modern Design", desc: "Premium, aesthetically pleasing interfaces that build trust with your customers." },
    { title: "Responsive Development", desc: "Flawless performance across desktop, tablet, and mobile devices." },
    { title: "Performance Conscious", desc: "Lightning-fast load times for better user experience and SEO." },
    { title: "Flexible Approach", desc: "Agile development process adapting to your changing requirements." },
    { title: "Clear Communication", desc: "Transparent updates and timelines throughout the development lifecycle." },
    { title: "Worldwide Availability", desc: "Working with startups and businesses globally across different timezones." }
  ];

  return (
    <section className="py-24 md:py-32 relative overflow-hidden bg-background">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
      <div className="absolute top-1/4 -left-64 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Why Work With Veltric?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-lg">
              As an independent studio, Veltric offers the technical capability of a large agency with the dedicated attention and agility of a freelance partnership.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {reasons.map((reason, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="flex gap-3"
                >
                  <CheckCircle2 className="text-primary shrink-0 mt-0.5" size={20} />
                  <div>
                    <h4 className="font-medium text-foreground text-sm mb-1">{reason.title}</h4>
                    <p className="text-xs text-muted-foreground">{reason.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-2xl border border-border bg-muted/30 overflow-hidden relative flex items-center justify-center p-8">
               {/* Abstract decorative element representing code/structure */}
               <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
               <div className="w-full h-full border border-border/50 rounded-xl bg-background/50 backdrop-blur shadow-2xl flex flex-col overflow-hidden relative z-10">
                 <div className="h-12 border-b border-border/50 flex items-center px-4 bg-muted/50">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                    </div>
                 </div>
                 <div className="p-6 font-mono text-sm text-muted-foreground">
                   <div className="text-primary mb-2">// building scalable experiences</div>
                   <div className="mb-1"><span className="text-blue-400">const</span> <span className="text-yellow-200">studio</span> = <span className="text-blue-400">new</span> <span className="text-green-300">Veltric</span>();</div>
                   <div className="mb-1"><span className="text-yellow-200">studio</span>.<span className="text-blue-300">init</span>(&#123;</div>
                   <div className="mb-1 pl-4">quality: <span className="text-orange-300">'premium'</span>,</div>
                   <div className="mb-1 pl-4">performance: <span className="text-orange-300">'maximum'</span>,</div>
                   <div className="mb-1 pl-4">communication: <span className="text-orange-300">'direct'</span></div>
                   <div className="mb-1">&#125;);</div>
                   <br/>
                   <div className="mb-1"><span className="text-blue-400">await</span> <span className="text-yellow-200">studio</span>.<span className="text-blue-300">build</span>(<span className="text-orange-300">'your_vision'</span>);</div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
