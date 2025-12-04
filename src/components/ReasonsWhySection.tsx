import { Heart, Star, Sparkles } from "lucide-react";

const reasons = [
  "Your smile lights up my entire world",
  "You make even boring days feel special",
  "I can be completely myself around you",
  "Your laugh is my favorite sound",
  "You understand me like no one else",
  "Every moment with you feels magical",
];

const ReasonsWhySection = () => {
  return (
    <section className="py-24 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <Sparkles className="w-12 h-12 text-accent mx-auto mb-4" />
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Why I Want You
          </h2>
          <p className="font-body text-lg text-muted-foreground">
            Just a few of the million reasons...
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group p-6 rounded-2xl gradient-card shadow-card hover:shadow-glow transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Heart className="w-5 h-5 text-primary" />
                </div>
                <p className="font-body text-lg text-foreground leading-relaxed pt-1">
                  {reason}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent/20 text-accent-foreground">
            <Star className="w-5 h-5 text-accent fill-accent" />
            <span className="font-display">And so many more...</span>
            <Star className="w-5 h-5 text-accent fill-accent" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReasonsWhySection;
