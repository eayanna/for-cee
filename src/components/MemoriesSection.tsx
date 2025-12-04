import { Calendar, MapPin, Heart } from "lucide-react";

const memories = [
  {
    date: "Our First Date",
    location: "That little café",
    description: "The nervous butterflies, the endless conversation, knowing this was something special.",
    highlight: true,
  },
  {
    date: "First 'I Love You'",
    location: "Under the stars",
    description: "Three little words that changed everything. My heart has been yours ever since.",
    highlight: false,
  },
  {
    date: "Our Adventures",
    location: "Everywhere together",
    description: "Every trip, every walk, every new place we discover together becomes my favorite.",
    highlight: false,
  },
  {
    date: "Today & Forever",
    location: "Right here, with you",
    description: "Every moment we share is a memory I'll treasure for the rest of my life.",
    highlight: true,
  },
];

const MemoriesSection = () => {
  return (
    <section id="memories" className="py-24 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our Journey Together
          </h2>
          <p className="font-body text-lg text-muted-foreground">
            Every moment with you is a chapter in my favorite story
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 -translate-x-1/2 hidden md:block" />

          <div className="space-y-12">
            {memories.map((memory, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                  <div
                    className={`p-6 rounded-2xl ${
                      memory.highlight
                        ? "bg-primary/10 border-2 border-primary/20"
                        : "gradient-card shadow-card"
                    }`}
                  >
                    <div className={`flex items-center gap-2 mb-2 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                      <Calendar className="w-4 h-4 text-primary" />
                      <span className="font-display font-semibold text-foreground">{memory.date}</span>
                    </div>
                    <div className={`flex items-center gap-2 mb-3 text-muted-foreground ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                      <MapPin className="w-4 h-4" />
                      <span className="font-body text-sm">{memory.location}</span>
                    </div>
                    <p className="font-body text-foreground leading-relaxed">{memory.description}</p>
                  </div>
                </div>

                {/* Center dot */}
                <div className="hidden md:flex w-12 h-12 rounded-full bg-primary items-center justify-center shadow-glow z-10">
                  <Heart className="w-5 h-5 text-primary-foreground fill-current" />
                </div>

                {/* Spacer */}
                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MemoriesSection;
