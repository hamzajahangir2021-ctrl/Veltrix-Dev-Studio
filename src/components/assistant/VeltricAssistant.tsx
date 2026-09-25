"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot, User } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

interface Message {
  id: string;
  type: "user" | "bot";
  text: string;
}

const suggestedQuestions = [
  "What services do you offer?",
  "Can you build an e-commerce website?",
  "How long does a project take?",
  "How do I start a project?"
];

export function VeltricAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", type: "bot", text: "Hi! I'm the Veltric Assistant. How can I help you understand our services today?" }
  ]);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg: Message = { id: Date.now().toString(), type: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");

    // Simulate bot thinking and replying (Frontend only logic)
    setTimeout(() => {
      let responseText = "I can definitely help with that. The best way to get specific answers is to start a project discussion. Would you like to do that?";
      
      const lowerText = text.toLowerCase();
      if (lowerText.includes("services")) {
        responseText = "We offer Website Development, 3D & Interactive Websites, E-commerce, Web Applications, UI/UX Design, and AI Integrations.";
      } else if (lowerText.includes("e-commerce") || lowerText.includes("ecommerce") || lowerText.includes("store")) {
        responseText = "Yes, we build high-converting e-commerce experiences tailored to your brand, featuring seamless checkout and product management.";
      } else if (lowerText.includes("3d") || lowerText.includes("interactive")) {
        responseText = "Yes! We specialize in performant 3D and interactive websites that create immersive digital experiences.";
      } else if (lowerText.includes("cost") || lowerText.includes("price") || lowerText.includes("budget")) {
        responseText = "Pricing depends on the project scope, complexity, and requirements. Please start a project inquiry for a custom quote.";
      } else if (lowerText.includes("how long") || lowerText.includes("time") || lowerText.includes("timeline")) {
        responseText = "Project timelines vary. A simple website might take 2-4 weeks, while a complex web app or e-commerce store can take 1-3 months.";
      } else if (lowerText.includes("start") || lowerText.includes("contact") || lowerText.includes("hire")) {
        responseText = "You can start a project by clicking the 'Start a Project' button below, which will take you to our inquiry form.";
      }

      setMessages((prev) => [...prev, { id: Date.now().toString(), type: "bot", text: responseText }]);
    }, 600);
  };

  return (
    <>
      {/* Floating Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-2xl flex items-center justify-center hover:scale-105 transition-transform"
            aria-label="Open AI Assistant"
          >
            <MessageSquare size={24} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 w-[calc(100vw-3rem)] md:w-[400px] h-[500px] max-h-[calc(100vh-6rem)] bg-background border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border bg-muted/30">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  <Bot size={18} />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">Veltric Assistant</h3>
                  <div className="text-xs text-green-500 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Online
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-muted-foreground hover:text-foreground">
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/10">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`flex gap-2 max-w-[85%] ${msg.type === "user" ? "flex-row-reverse" : "flex-row"}`}>
                    <div className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[10px] mt-1 bg-muted">
                      {msg.type === "user" ? <User size={12} /> : <Bot size={12} />}
                    </div>
                    <div className={`p-3 rounded-2xl text-sm ${
                      msg.type === "user" 
                        ? "bg-primary text-primary-foreground rounded-tr-sm" 
                        : "bg-muted text-foreground border border-border/50 rounded-tl-sm"
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggested Questions */}
            {messages.length < 3 && (
              <div className="p-4 pt-2 border-t border-border/50 bg-muted/10">
                <div className="flex flex-wrap gap-2">
                  {suggestedQuestions.map((q, i) => (
                    <button
                      key={i}
                      onClick={() => handleSend(q)}
                      className="text-xs bg-background border border-border px-3 py-1.5 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors text-left"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input & CTA */}
            <div className="p-4 border-t border-border bg-background flex flex-col gap-3">
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSend(inputValue); }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask me anything..."
                  className="flex-1 bg-muted border border-border rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <button 
                  type="submit"
                  disabled={!inputValue.trim()}
                  className="w-10 h-10 shrink-0 bg-primary text-primary-foreground rounded-full flex items-center justify-center disabled:opacity-50"
                >
                  <Send size={16} />
                </button>
              </form>
              <Link href="/contact" onClick={() => setIsOpen(false)}>
                <Button variant="outline" size="sm" className="w-full text-xs h-8">
                  Start a Project
                </Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
