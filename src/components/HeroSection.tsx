import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, MapPin, Heart, Users } from 'lucide-react';
import heroImage from '@/assets/hero-palestinian-heritage.jpg';

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Palestinian Heritage - Ancient olive tree with traditional embroidery"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-palestine-black/70 via-palestine-black/50 to-transparent"></div>
        <div className="absolute inset-0 heritage-pattern"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 text-center text-white">
        <div className="max-w-4xl mx-auto">
          {/* Arabic Title */}
          <h1 className="font-arabic text-4xl md:text-6xl lg:text-7xl font-bold mb-4 text-shadow-lg">
            تراث فلسطين الخالد
          </h1>
          
          {/* English Title */}
          <h2 className="font-body text-2xl md:text-4xl lg:text-5xl font-light mb-6 opacity-90">
            Eternal Palestinian Heritage
          </h2>

          {/* Description */}
          <p className="font-body text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto mb-8 leading-relaxed opacity-80">
            Preserving the rich cultural tapestry of Palestine—from ancient olive groves to timeless embroidery, 
            from resilient cities to enduring traditions. Discover the soul of a land and its people.
          </p>

          {/* Arabic Verse */}
          <blockquote className="font-arabic text-lg md:text-xl italic mb-8 text-cultural-beige">
            "على هذه الأرض ما يستحق الحياة"
            <footer className="font-body text-sm mt-2 opacity-75">— محمود درويش</footer>
          </blockquote>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              size="lg" 
              className="bg-heritage hover:bg-heritage/90 text-heritage-foreground embroidery-border group"
            >
              <span className="font-body font-medium">Explore Our Heritage</span>
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
            
            <Button 
              variant="outline" 
              size="lg" 
              className="border-cultural-beige text-cultural-beige hover:bg-cultural-beige hover:text-palestine-black embroidery-border"
            >
              <span className="font-body font-medium">Discover Cities</span>
              <MapPin className="ml-2 w-5 h-5" />
            </Button>
          </div>

          {/* Heritage Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div className="cultural-card text-center border-cultural-beige/20">
              <Users className="w-8 h-8 text-heritage mx-auto mb-3" />
              <div className="font-arabic text-2xl font-bold text-heritage">٥٠٠٠+</div>
              <div className="font-body text-sm text-muted-foreground">Years of History</div>
            </div>
            
            <div className="cultural-card text-center border-cultural-beige/20">
              <MapPin className="w-8 h-8 text-accent mx-auto mb-3" />
              <div className="font-arabic text-2xl font-bold text-accent">٥٠+</div>
              <div className="font-body text-sm text-muted-foreground">Historic Cities</div>
            </div>
            
            <div className="cultural-card text-center border-cultural-beige/20">
              <Heart className="w-8 h-8 text-primary mx-auto mb-3" />
              <div className="font-arabic text-2xl font-bold text-primary">∞</div>
              <div className="font-body text-sm text-muted-foreground">Cultural Treasures</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-cultural-beige rounded-full flex justify-center">
          <div className="w-1 h-3 bg-cultural-beige rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;