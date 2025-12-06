import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

interface HeroSlide {
  id: number;
  title: string;
  subtitle: string;
  buttonText: string;
  buttonLink: string;
  gradient: string;
}

const slides: HeroSlide[] = [
  {
    id: 1,
    title: "New Season Arrivals",
    subtitle: "Discover the latest trends in fashion and home decor. Up to 40% off on selected items.",
    buttonText: "Shop Now",
    buttonLink: "/?category=fashion",
    gradient: "from-primary/90 via-primary/70 to-transparent",
  },
  {
    id: 2,
    title: "Home & Living Collection",
    subtitle: "Transform your space with our curated selection of premium home essentials.",
    buttonText: "Explore Collection",
    buttonLink: "/?category=home-living",
    gradient: "from-rose-gold/90 via-rose-gold/70 to-transparent",
  },
  {
    id: 3,
    title: "Accessorize Your Style",
    subtitle: "Complete your look with elegant accessories. Free shipping on orders over $50.",
    buttonText: "Browse Accessories",
    buttonLink: "/?category=accessories",
    gradient: "from-primary/80 via-rose-gold/60 to-transparent",
  },
];

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <section className="relative h-[400px] md:h-[500px] overflow-hidden bg-gradient-to-br from-primary/10 via-rose-gold/5 to-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="heroPattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="2" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#heroPattern)" />
        </svg>
      </div>

      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === currentSlide ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          {/* Gradient Overlay */}
          <div className={`absolute inset-0 bg-gradient-to-r ${slide.gradient}`} />

          {/* Content */}
          <div className="relative h-full max-w-7xl mx-auto px-4 md:px-6 lg:px-8 flex items-center">
            <div className="max-w-xl">
              <h1 
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 drop-shadow-lg"
                data-testid={`text-hero-title-${slide.id}`}
              >
                {slide.title}
              </h1>
              <p 
                className="text-base md:text-lg text-white/90 mb-6 drop-shadow-md"
                data-testid={`text-hero-subtitle-${slide.id}`}
              >
                {slide.subtitle}
              </p>
              <Link href={slide.buttonLink}>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
                  data-testid={`button-hero-cta-${slide.id}`}
                >
                  {slide.buttonText}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/20 backdrop-blur-sm text-white hover:bg-black/40"
        onClick={goToPrevious}
        data-testid="button-hero-prev"
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/20 backdrop-blur-sm text-white hover:bg-black/40"
        onClick={goToNext}
        data-testid="button-hero-next"
      >
        <ChevronRight className="h-6 w-6" />
      </Button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`w-2.5 h-2.5 rounded-full transition-all ${
              index === currentSlide
                ? "bg-white w-8"
                : "bg-white/50 hover:bg-white/75"
            }`}
            onClick={() => goToSlide(index)}
            data-testid={`button-hero-dot-${index}`}
          />
        ))}
      </div>
    </section>
  );
}
