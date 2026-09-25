import { Globe, MessageCircle, Smartphone, Code, Zap } from "lucide-react";

export function TrustStrip() {
  const values = [
    { text: "Worldwide Projects", icon: Globe },
    { text: "Direct Developer Communication", icon: MessageCircle },
    { text: "Responsive Development", icon: Smartphone },
    { text: "Custom Solutions", icon: Code },
    { text: "Performance Focused", icon: Zap }
  ];

  return (
    <section className="border-y border-border bg-muted/30 py-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-wrap justify-center md:justify-between items-center gap-6 md:gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div key={index} className="flex items-center gap-3 group cursor-default">
                <div className="p-1.5 rounded-md bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Icon size={16} />
                </div>
                <span className="text-sm font-medium text-muted-foreground whitespace-nowrap group-hover:text-foreground transition-colors">{value.text}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
