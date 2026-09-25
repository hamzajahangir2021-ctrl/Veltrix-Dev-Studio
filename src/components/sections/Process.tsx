"use client";

import { motion } from "framer-motion";

export function Process() {
  const steps = [
    { num: "01", title: "Discovery", desc: "Understand the business, audience, goals and requirements." },
    { num: "02", title: "Strategy & Design", desc: "Plan the structure, user experience and visual direction." },
    { num: "03", title: "Development", desc: "Build the website/application and implement required functionality." },
    { num: "04", title: "Testing & Optimization", desc: "Test responsiveness, usability, forms, performance and interactions." },
    { num: "05", title: "Launch", desc: "Prepare the final website and deployment/handover." }
  ];

  return (
    <section id="process" className="py-24 md:py-32 bg-background border-t border-border relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-neutral-900/50 via-background to-background -z-10"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">The Process</h2>
          <p className="text-lg text-muted-foreground">
            A structured approach to turning your ideas into a high-quality digital product.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Connecting line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2 hidden md:block"></div>
          <div className="absolute left-8 top-0 bottom-0 w-px bg-border md:hidden"></div>

          <div className="space-y-12 md:space-y-24">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${isEven ? "md:flex-row-reverse" : ""}`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-primary -translate-x-1/2 mt-2 md:mt-0 ring-4 ring-background z-10"></div>
                  
                  <div className={`md:w-1/2 ${isEven ? "md:pl-16 pl-16" : "md:pr-16 pl-16 md:text-right"}`}>
                    <div className="text-primary font-mono text-sm mb-2">{step.num}</div>
                    <h3 className="text-xl md:text-2xl font-bold mb-3">{step.title}</h3>
                    <p className="text-muted-foreground">{step.desc}</p>
                  </div>
                  
                  {/* Empty space for alternate side */}
                  <div className="hidden md:block md:w-1/2"></div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
