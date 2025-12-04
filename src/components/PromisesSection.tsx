import { Heart, Coffee, Film, Utensils, Plane, Moon } from "lucide-react";

const promises = [
  { icon: Coffee, text: "Morning coffee dates" },
  { icon: Film, text: "Movie nights with cuddles" },
  { icon: Utensils, text: "Cooking adventures together" },
  { icon: Plane, text: "Traveling to new places" },
  { icon: Moon, text: "Late night conversations" },
  { icon: Heart, text: "Endless love & support" },
];

const PromisesSection = () => {
  return (
    <section className="py-24 px-4 gradient-romantic">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            What I Promise You
          </h2>
          <p className="font-body text-lg text-muted-foreground">
            If you say yes, here's what you're signing up for...
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {promises.map((promise, index) => {
            const Icon = promise.icon;
            return (
              <div
                key={index}
                className="group flex flex-col items-center p-6 rounded-2xl bg-card/80 backdrop-blur-sm shadow-card hover:shadow-glow transition-all duration-300 hover:scale-105"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <p className="font-body text-center text-foreground">
                  {promise.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PromisesSection;
