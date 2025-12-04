import { Heart } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center gradient-hero relative px-4">
      <div className="text-center max-w-3xl mx-auto animate-fade-in-up">
        <div className="flex justify-center mb-6">
          <Heart className="w-16 h-16 text-primary fill-primary/30 animate-heartbeat" />
        </div>
        <h1 className="font-display text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
          To My <span className="text-gradient">Beautiful</span> Love
        </h1>
        <p className="font-body text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
          Every moment with you is a treasure I hold close to my heart.
          This is my little corner of the internet, dedicated entirely to you.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#reasons"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-primary text-primary-foreground font-display text-lg shadow-soft hover:shadow-glow transition-all duration-300 hover:scale-105"
          >
            Why I Love You
            <Heart className="ml-2 w-5 h-5 fill-current" />
          </a>
          <a
            href="#letter"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full border-2 border-primary text-primary font-display text-lg hover:bg-primary/10 transition-all duration-300"
          >
            Read My Letter
          </a>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary/40 flex justify-center pt-2">
          <div className="w-1 h-3 bg-primary/40 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
