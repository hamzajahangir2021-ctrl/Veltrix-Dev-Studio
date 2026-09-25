"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-20 pb-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent -z-10"></div>
      
      <div className="container mx-auto px-4 md:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-xl mx-auto space-y-8"
        >
          <div className="text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-primary to-primary/10 select-none">
            404
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            Looks like this page took a wrong turn.
          </h1>
          <p className="text-lg text-muted-foreground">
            The digital experience you're looking for doesn't exist or has been moved.
          </p>
          <div className="pt-8">
            <Link href="/">
              <Button size="lg" className="h-14 px-10 text-base">
                Back Home
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
