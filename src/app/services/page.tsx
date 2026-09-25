"use client";

import { motion } from "framer-motion";
import { services } from "@/data/services";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

import Image from "next/image";

export default function ServicesPage() {
  return (
    <div className="min-h-screen pt-32 pb-24">
      {/* Header */}
      <div className="container mx-auto px-4 md:px-6 mb-20">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Services</h1>
          <p className="text-xl text-muted-foreground">
            Comprehensive digital solutions engineered for performance and designed to convert visitors into customers.
          </p>
        </div>
      </div>

      {/* Services List */}
      <div className="container mx-auto px-4 md:px-6">
        <div className="space-y-32">
          {services.map((service, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.section
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} gap-12 lg:gap-24 items-center scroll-mt-32`}
              >
                <div className="w-full md:w-1/2">
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">{service.title}</h2>
                  <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <h3 className="font-semibold mb-4">Key Features & Deliverables</h3>
                  <ul className="space-y-3 mb-8">
                    {service.features.map(feature => (
                      <li key={feature} className="flex items-center gap-3 text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary/70 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link href="/contact">
                    <Button variant="outline">Discuss Your Project</Button>
                  </Link>
                </div>
                
                <div className="w-full md:w-1/2">
                  <div className="aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden relative border border-border shadow-2xl group">
                     <Image 
                       src={service.image} 
                       alt={service.title} 
                       fill 
                       className="object-cover transition-transform duration-700 group-hover:scale-105" 
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent pointer-events-none"></div>
                  </div>
                </div>
              </motion.section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
