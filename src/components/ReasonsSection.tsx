import { useState } from "react";
import { Heart, Sparkles, Star, Sun, Moon, Coffee, Music, Smile } from "lucide-react";

const reasons = [
  { icon: Heart, title: "Your Kindness", text: "The way you care for everyone around you, always putting others first with such a gentle heart." },
  { icon: Sparkles, title: "Your Smile", text: "It lights up every room and makes even my worst days feel like the best ones." },
  { icon: Star, title: "Your Dreams", text: "How passionate you are about your goals inspires me to be a better person every single day." },
  { icon: Sun, title: "Your Warmth", text: "Being with you feels like the warmest, coziest place in the entire world." },
  { icon: Moon, title: "Late Night Talks", text: "Those conversations that last until 3am where we share everything and anything." },
  { icon: Coffee, title: "Morning Moments", text: "Waking up knowing you exist in this world makes every morning beautiful." },
  { icon: Music, title: "Your Laugh", text: "The most beautiful sound I've ever heard. I'd do anything to hear it." },
  { icon: Smile, title: "Being You", text: "Simply for being exactly who you are - perfectly imperfect and absolutely wonderful." },
];

const ReasonsSection = () => {
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set());

  const toggleCard = (index: number) => {
    setFlippedCards((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  return (
    <section id="reasons" className="py-24 px-4 gradient-romantic">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Reasons I Love You
          </h2>
          <p className="font-body text-lg text-muted-foreground">
            Click each card to reveal a special reason ✨
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            const isFlipped = flippedCards.has(index);

            return (
              <div
                key={index}
                className="perspective-1000 h-64 cursor-pointer"
                onClick={() => toggleCard(index)}
              >
                <div
                  className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${
                    isFlipped ? "rotate-y-180" : ""
                  }`}
                  style={{
                    transformStyle: "preserve-3d",
                    transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
                  }}
                >
                  {/* Front */}
                  <div
                    className="absolute inset-0 gradient-card rounded-2xl shadow-card flex flex-col items-center justify-center p-6 backface-hidden"
                    style={{ backfaceVisibility: "hidden" }}
                  >
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-foreground">
                      {reason.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-2">Tap to reveal</p>
                  </div>

                  {/* Back */}
                  <div
                    className="absolute inset-0 bg-primary rounded-2xl shadow-glow flex items-center justify-center p-6"
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                  >
                    <p className="font-body text-center text-primary-foreground leading-relaxed">
                      {reason.text}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ReasonsSection;
