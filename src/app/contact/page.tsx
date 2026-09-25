"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    business: "",
    email: "",
    phone: "",
    country: "",
    service: "",
    budget: "",
    description: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreedToTerms) return;
    setIsSubmitting(true);
    
    // Simulate API call for frontend-only version
    // Structure the message so it can be easily connected to an email API later
    const submissionData = {
      ...formData,
      agreedToTerms: true,
      submittedAt: new Date().toISOString(),
    };
    
    // Log to console for now – replace with API call later
    console.log("PROJECT REQUEST SUBMITTED:", submissionData);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-32 pb-24 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-background to-background -z-10"></div>
      
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <div className="mb-12">
          <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors">
            <ArrowLeft size={16} className="mr-2" /> Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Start a Project</h1>
          <p className="text-lg text-muted-foreground">
            Fill out the form below to discuss your project requirements. I typically respond within 24 hours.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {isSuccess ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-card border border-border p-8 md:p-12 rounded-2xl text-center space-y-6"
            >
              <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={32} />
              </div>
              <h2 className="text-2xl font-bold">Request Received!</h2>
              <p className="text-muted-foreground max-w-md mx-auto">
                Thank you for your interest, {formData.name || "there"}. I've received your project details and will be in touch shortly to discuss the next steps.
              </p>
              <div className="bg-muted/50 border border-border rounded-xl p-6 text-left max-w-md mx-auto mt-6 space-y-2 text-sm text-muted-foreground">
                <p><strong className="text-foreground">Name:</strong> {formData.name}</p>
                <p><strong className="text-foreground">Email:</strong> {formData.email}</p>
                {formData.service && <p><strong className="text-foreground">Service:</strong> {formData.service}</p>}
                {formData.budget && <p><strong className="text-foreground">Budget:</strong> {formData.budget}</p>}
              </div>
              <div className="pt-8">
                <Link href="/">
                  <Button variant="outline">Return to Homepage</Button>
                </Link>
              </div>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              onSubmit={handleSubmit}
              className="space-y-8 bg-card border border-border p-6 md:p-10 rounded-2xl shadow-xl"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">Full Name *</label>
                  <input required type="text" id="name" name="name" value={formData.name} onChange={handleChange} className="w-full bg-background border border-border rounded-lg px-4 py-3 focus:outline-none focus:ring-1 focus:ring-primary transition-shadow" placeholder="Jane Doe" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="business" className="text-sm font-medium">Business Name</label>
                  <input type="text" id="business" name="business" value={formData.business} onChange={handleChange} className="w-full bg-background border border-border rounded-lg px-4 py-3 focus:outline-none focus:ring-1 focus:ring-primary transition-shadow" placeholder="Acme Corp" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">Email Address *</label>
                  <input required type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="w-full bg-background border border-border rounded-lg px-4 py-3 focus:outline-none focus:ring-1 focus:ring-primary transition-shadow" placeholder="jane@example.com" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium">Phone / WhatsApp</label>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className="w-full bg-background border border-border rounded-lg px-4 py-3 focus:outline-none focus:ring-1 focus:ring-primary transition-shadow" placeholder="+1 (555) 000-0000" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="country" className="text-sm font-medium">Country</label>
                  <input type="text" id="country" name="country" value={formData.country} onChange={handleChange} className="w-full bg-background border border-border rounded-lg px-4 py-3 focus:outline-none focus:ring-1 focus:ring-primary transition-shadow" placeholder="United States" />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="service" className="text-sm font-medium">Service Required *</label>
                  <select required id="service" name="service" value={formData.service} onChange={handleChange} className="w-full bg-background border border-border rounded-lg px-4 py-3 focus:outline-none focus:ring-1 focus:ring-primary transition-shadow appearance-none">
                    <option value="" disabled>Select a service</option>
                    <option value="Website Development">Website Development</option>
                    <option value="E-commerce">E-commerce</option>
                    <option value="Web Application">Web Application</option>
                    <option value="3D & Interactive">3D & Interactive</option>
                    <option value="UI/UX Design">UI/UX Design</option>
                    <option value="AI Integration">AI Integration</option>
                    <option value="Social Media Management">Social Media Management & Integration</option>
                    <option value="Website Redesign">Website Redesign</option>
                    <option value="Maintenance & Optimization">Maintenance & Optimization</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                
                <div className="space-y-2 md:col-span-2">
                  <label htmlFor="budget" className="text-sm font-medium">Estimated Budget</label>
                  <select id="budget" name="budget" value={formData.budget} onChange={handleChange} className="w-full bg-background border border-border rounded-lg px-4 py-3 focus:outline-none focus:ring-1 focus:ring-primary transition-shadow appearance-none">
                    <option value="" disabled>Select budget range</option>
                    <option value="$300 - $1,000">$300 - $1,000</option>
                    <option value="$1,000 - $3,000">$1,000 - $3,000</option>
                    <option value="$3,000 - $5,000">$3,000 - $5,000</option>
                    <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                    <option value="$10,000+">$10,000+</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="description" className="text-sm font-medium">Project Description *</label>
                <textarea required id="description" name="description" value={formData.description} onChange={handleChange} rows={5} className="w-full bg-background border border-border rounded-lg px-4 py-3 focus:outline-none focus:ring-1 focus:ring-primary transition-shadow resize-none" placeholder="Tell me about your project goals, features, and timeline..."></textarea>
              </div>

              {/* Terms & Conditions Checkbox */}
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="terms"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-border accent-primary cursor-pointer"
                  required
                />
                <label htmlFor="terms" className="text-sm text-muted-foreground cursor-pointer">
                  I agree to the{" "}
                  <Link href="/terms" target="_blank" className="text-foreground underline hover:text-primary transition-colors">
                    Terms & Conditions
                  </Link>
                  , including 30% advance payment, 70% on completion, 1 month free support, and that hosting & domain are not included.
                </label>
              </div>

              <Button type="submit" size="lg" className="w-full h-14 text-base" disabled={isSubmitting || !agreedToTerms}>
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin"></span>
                    Sending...
                  </span>
                ) : (
                  "Send Project Request"
                )}
              </Button>
              <p className="text-xs text-center text-muted-foreground mt-4">
                This is a secure, spam-free inquiry form. Your details are safe.
              </p>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
