"use client";

import { motion } from "framer-motion";

export function Technologies() {
  const techs = [
    "HTML", "CSS", "JavaScript", "TypeScript",
    "React", "Next.js", "Node.js", "Express",
    "MongoDB", "Tailwind CSS", "Framer Motion", "Git",
    "GitHub", "AI APIs", "Cloud Services", "Vercel"
  ];

  return (
    <section className="py-24 md:py-32 bg-muted/20 border-y border-border overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h2 className="text-3xl font-bold tracking-tight mb-4">Technologies</h2>
        <p className="text-muted-foreground mb-12 max-w-xl mx-auto">
          Built with modern, scalable tools to ensure your project is fast, secure, and future-proof.
        </p>

        <div className="flex flex-wrap justify-center gap-3 md:gap-4 max-w-4xl mx-auto">
          {techs.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="px-4 py-2 rounded-full border border-border bg-background/50 backdrop-blur text-sm font-medium hover:border-primary/50 transition-colors cursor-default"
            >
              {tech}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
