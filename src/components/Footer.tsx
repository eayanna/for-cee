import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 px-4 bg-background border-t border-border">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Heart className="w-6 h-6 text-primary fill-primary animate-heartbeat" />
        </div>
        <p className="font-display text-xl text-foreground mb-2">
          Made with endless love, just for you, Francesca Antolin
        </p>
        <p className="font-body text-muted-foreground">
          You are my today and all of my tomorrows ✨
        </p>
      </div>
    </footer>
  );
};

export default Footer;
