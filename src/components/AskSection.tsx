import { useState, useRef } from "react";
import { Heart } from "lucide-react";
import confetti from "canvas-confetti";

const AskSection = () => {
  const [noButtonStyle, setNoButtonStyle] = useState({ x: 0, y: 0 });
  const [noAttempts, setNoAttempts] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [yesSize, setYesSize] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);

  const noMessages = [
    "No",
    "Are you sure, mahal?",
    "Really sure?",
    "Think again!",
    "Baby please?",
    "With a cherry on top?",
    "I'll be sad 🥺",
    "You're breaking my heart 💔",
    "I'll cry...",
    "Okay fine... just kidding, try again my baby cheska!",
  ];

  const handleNoHover = () => {
    if (answered) return;
    
    const container = containerRef.current;
    if (!container) return;

    const maxX = 200;
    const maxY = 100;
    
    const newX = (Math.random() - 0.5) * maxX * 2;
    const newY = (Math.random() - 0.5) * maxY * 2;
    
    setNoButtonStyle({ x: newX, y: newY });
    setNoAttempts((prev) => Math.min(prev + 1, noMessages.length - 1));
    setYesSize((prev) => Math.min(prev + 0.15, 2));
  };

  const handleYesClick = () => {
    setAnswered(true);
    
    // Fire confetti!
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const colors = ["#e879a9", "#f0abcd", "#ffd700", "#ff69b4", "#ff1493"];

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
      });

      if (Date.now() < animationEnd) {
        requestAnimationFrame(frame);
      }
    };
    frame();

    // Big burst in center
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
      colors: colors,
    });
  };

  if (answered) {
    return (
      <section className="min-h-screen flex flex-col items-center justify-center gradient-hero relative px-4">
        <div className="text-center max-w-3xl mx-auto animate-fade-in-up">
          <div className="flex justify-center mb-8">
            <Heart className="w-24 h-24 text-primary fill-primary animate-heartbeat" />
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-bold text-foreground mb-6">
            Yay Thankyou Ganda! 🎉
          </h1>
          <p className="font-body text-2xl md:text-3xl text-primary mb-4">
            You just made me the happiest person alive, Iloveyousomuch!
          </p>
          <p className="font-body text-xl text-muted-foreground">
            I promise to always make you smile, hold your hand, and love you endlessly. 
            This is the beginning of our beautiful story together! 💕
          </p>
          <div className="mt-12 flex justify-center gap-2">
            {[...Array(5)].map((_, i) => (
              <Heart
                key={i}
                className="w-8 h-8 text-primary fill-primary animate-heartbeat"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen flex flex-col items-center justify-center gradient-hero relative px-4">
      <div className="text-center max-w-3xl mx-auto">
        <div className="flex justify-center mb-6">
          <Heart className="w-16 h-16 text-primary fill-primary/30 animate-heartbeat" />
        </div>
        <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight animate-fade-in-up">
          Hi Ganda... 
        </h1>
        <p className="font-body text-xl md:text-2xl text-muted-foreground mb-4 animate-fade-in-up animation-delay-200">
          I have something very important to ask you...
        </p>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-gradient mb-12 animate-fade-in-up animation-delay-300">
          Can I be your girlfriend? 💕
        </h2>

        <div 
          ref={containerRef}
          className="relative flex flex-col sm:flex-row gap-6 justify-center items-center min-h-[150px] animate-fade-in-up animation-delay-400"
        >
          <button
            onClick={handleYesClick}
            style={{ transform: `scale(${yesSize})` }}
            className="px-12 py-4 rounded-full bg-primary text-primary-foreground font-display text-xl shadow-soft hover:shadow-glow transition-all duration-300 hover:scale-110 z-10"
          >
            Yes na Yes for you! 💖
          </button>

          <button
            onMouseEnter={handleNoHover}
            onTouchStart={handleNoHover}
            style={{
              transform: `translate(${noButtonStyle.x}px, ${noButtonStyle.y}px)`,
              transition: "transform 0.3s ease-out",
            }}
            className="px-12 py-4 rounded-full border-2 border-muted-foreground text-muted-foreground font-display text-xl hover:border-primary hover:text-primary transition-colors duration-300"
          >
            {noMessages[noAttempts]}
          </button>
        </div>

        {noAttempts > 0 && (
          <p className="mt-8 font-body text-muted-foreground animate-fade-in">
            {noAttempts < 3 && "Hala shy yung 'No' button... 😏"}
            {noAttempts >= 3 && noAttempts < 6 && "{Parang ang sarap pindutin ng Yes! 👀"}
            {noAttempts >= 6 && "Just click Yes already😘 pls pls pls"}
          </p>
        )}
      </div>
    </section>
  );
};

export default AskSection;
