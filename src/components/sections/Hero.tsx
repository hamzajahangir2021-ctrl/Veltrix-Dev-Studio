"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background abstract elements */}
      <div className="absolute inset-0 -z-10 bg-background">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        {/* Top glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] opacity-30 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-600 via-background to-transparent"></div>
        {/* Accent glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto space-y-8"
        >
          <div className="inline-flex items-center rounded-full border border-border bg-background/50 backdrop-blur px-3 py-1 text-sm font-medium text-muted-foreground mb-4">
            <span className="flex h-2 w-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
            Available for new projects
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.1]">
            Digital Experiences Built to <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-200 to-neutral-600">Move Your Business Forward.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Veltric Dev Studio creates modern websites, web applications, e-commerce experiences, interactive 3D websites, and AI-powered solutions for businesses worldwide.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/contact" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto text-base">
                Start a Project
              </Button>
            </Link>
            <Link href="/#work" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:w-auto text-base">
                View My Work
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Premium visual element: Code Editor Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="mt-20 md:mt-32 relative max-w-4xl mx-auto h-[350px] md:h-[450px]"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent z-10 pointer-events-none" />
          
          <motion.div 
            animate={{ y: [0, -10, 0] }} 
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl rounded-xl border border-border/50 bg-[#0d1117] overflow-hidden shadow-2xl flex flex-col text-left"
          >
             {/* Editor Header */}
             <div className="h-10 border-b border-white/10 flex items-center px-4 justify-between bg-[#161b22]">
               <div className="flex gap-2">
                 <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                 <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                 <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
               </div>
               <div className="text-xs text-muted-foreground font-mono">veltric_dev_studio.tsx</div>
               <div className="w-12"></div> {/* spacer for centering */}
             </div>
             {/* Editor Body */}
             <div className="p-6 font-mono text-sm md:text-base text-gray-300 leading-loose overflow-hidden h-full">
                <div className="flex">
                  <span className="text-gray-600 mr-4 select-none">1</span>
                  <span><span className="text-purple-400">import</span> &#123; <span className="text-blue-400">Innovation</span>, <span className="text-blue-400">Performance</span> &#125; <span className="text-purple-400">from</span> <span className="text-green-300">'@veltric/core'</span>;</span>
                </div>
                <div className="flex">
                  <span className="text-gray-600 mr-4 select-none">2</span>
                  <span></span>
                </div>
                <div className="flex">
                  <span className="text-gray-600 mr-4 select-none">3</span>
                  <span><span className="text-purple-400">export default function</span> <span className="text-yellow-200">DigitalExperience</span>() &#123;</span>
                </div>
                <div className="flex">
                  <span className="text-gray-600 mr-4 select-none">4</span>
                  <span className="pl-4"><span className="text-purple-400">return</span> (</span>
                </div>
                <div className="flex">
                  <span className="text-gray-600 mr-4 select-none">5</span>
                  <span className="pl-8">&lt;<span className="text-blue-400">Innovation</span>&gt;</span>
                </div>
                <div className="flex">
                  <span className="text-gray-600 mr-4 select-none">6</span>
                  <span className="pl-12">&lt;<span className="text-blue-400">Performance</span> <span className="text-orange-300">level</span>=<span className="text-green-300">"maximum"</span> /&gt;</span>
                </div>
                <div className="flex">
                  <span className="text-gray-600 mr-4 select-none">7</span>
                  <span className="pl-12">&lt;<span className="text-blue-400">Design</span> <span className="text-orange-300">quality</span>=<span className="text-green-300">"premium"</span> /&gt;</span>
                </div>
                <div className="flex">
                  <span className="text-gray-600 mr-4 select-none">8</span>
                  <span className="pl-12">{"{"}/* Your vision built here */{"}"}</span>
                </div>
                <div className="flex items-center">
                  <span className="text-gray-600 mr-4 select-none">9</span>
                  <span className="pl-12">&lt;<span className="text-blue-400">BusinessGrowth</span> /&gt;</span>
                  <motion.div 
                    animate={{ opacity: [1, 0, 1] }} 
                    transition={{ repeat: Infinity, duration: 1 }}
                    className="w-2 h-5 bg-blue-400 ml-1"
                  />
                </div>
                <div className="flex">
                  <span className="text-gray-600 mr-4 select-none">10</span>
                  <span className="pl-8">&lt;/<span className="text-blue-400">Innovation</span>&gt;</span>
                </div>
                <div className="flex">
                  <span className="text-gray-600 mr-4 select-none">11</span>
                  <span className="pl-4">);</span>
                </div>
                <div className="flex">
                  <span className="text-gray-600 mr-4 select-none">12</span>
                  <span>&#125;</span>
                </div>
             </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
