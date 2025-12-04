import { useState } from "react";
import { Heart, Feather } from "lucide-react";

const LoveLetterSection = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="letter" className="py-24 px-4 gradient-romantic">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            A Letter For You
          </h2>
          <p className="font-body text-lg text-muted-foreground">
            Words from my heart to yours
          </p>
        </div>

        <div
          className={`relative bg-card rounded-3xl shadow-card overflow-hidden transition-all duration-700 ${
            isOpen ? "max-h-[1000px]" : "max-h-48"
          }`}
        >
          {/* Decorative header */}
          <div className="bg-primary/10 p-6 border-b border-primary/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Feather className="w-6 h-6 text-primary" />
                <span className="font-display text-lg text-foreground">My Dearest Love</span>
              </div>
              <Heart className="w-6 h-6 text-primary fill-primary/30" />
            </div>
          </div>

          {/* Letter content */}
          <div className="p-8">
            <div className="font-body text-foreground leading-loose space-y-4">
              <p className="text-lg italic text-muted-foreground">My darling,</p>
              
              <p>
                If you're reading this, know that every word comes straight from the deepest 
                part of my heart. You are the most incredible person I have ever known, and 
                I fall more in love with you with each passing day.
              </p>

              <p>
                You make the ordinary feel extraordinary. A simple walk becomes an adventure, 
                a quiet evening becomes a treasured memory. Your presence in my life has 
                painted my world in colors I never knew existed.
              </p>

              <p>
                Thank you for being patient with me, for loving me even on my difficult days, 
                and for always believing in us. You are my best friend, my confidant, and 
                the love of my life.
              </p>

              <p>
                I promise to spend every day trying to make you as happy as you make me. 
                To support your dreams, celebrate your victories, and hold you through 
                the storms. You are my forever.
              </p>

              <p className="text-right font-display text-lg mt-8">
                With all my love,<br />
                <span className="text-primary">Forever Yours ♥</span>
              </p>
            </div>
          </div>

          {/* Gradient overlay when closed */}
          {!isOpen && (
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-card to-transparent" />
          )}
        </div>

        <div className="text-center mt-8">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-primary text-primary-foreground font-display text-lg shadow-soft hover:shadow-glow transition-all duration-300 hover:scale-105"
          >
            {isOpen ? "Close Letter" : "Open & Read"}
            <Heart className="ml-2 w-5 h-5 fill-current" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default LoveLetterSection;
