import React from 'react';
import HeroSection from '@/components/HeroSection';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, MapPin, Palette, Leaf, Heart, Book } from 'lucide-react';
import { Link } from 'react-router-dom';

const Index = () => {
  const featuredSections = [
    {
      title: 'Historic Cities',
      arTitle: 'المدن التاريخية',
      description: 'Explore Jerusalem, Bethlehem, Hebron, and other ancient Palestinian cities',
      icon: MapPin,
      color: 'text-primary',
      link: '/cities',
      gradient: 'from-primary to-primary-glow'
    },
    {
      title: 'Gaza Resilience',
      arTitle: 'صمود غزة',
      description: 'Discover the unbreakable spirit and rich culture of Gaza',
      icon: Heart,
      color: 'text-accent',
      link: '/gaza',
      gradient: 'from-accent to-cultural-terracotta'
    },
    {
      title: 'Cultural Heritage',
      arTitle: 'التراث الثقافي',
      description: 'Tatreez embroidery, dabke dance, and traditional arts',
      icon: Palette,
      color: 'text-heritage',
      link: '/heritage',
      gradient: 'from-heritage to-olive'
    },
    {
      title: 'Olive Fields',
      arTitle: 'حقول الزيتون',
      description: 'Sacred groves and the symbolism of Palestinian olive trees',
      icon: Leaf,
      color: 'text-olive',
      link: '/olive-fields',
      gradient: 'from-olive to-olive-light'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Featured Sections */}
      <section className="py-20 heritage-pattern">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-arabic text-4xl md:text-6xl font-bold text-heritage mb-4">
              اكتشف التراث الفلسطيني
            </h2>
            <h3 className="font-body text-2xl md:text-4xl font-light text-muted-foreground mb-6">
              Discover Palestinian Heritage
            </h3>
            <p className="font-body text-lg max-w-3xl mx-auto text-muted-foreground leading-relaxed">
              Journey through centuries of culture, tradition, and resilience. 
              Each section reveals a different facet of Palestinian identity and heritage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {featuredSections.map((section) => (
              <Link key={section.link} to={section.link}>
                <Card className="cultural-card embroidery-border group h-full hover:shadow-[var(--shadow-heritage)] transition-all duration-300">
                  <CardHeader className="text-center">
                    <div className={`p-6 rounded-full bg-gradient-to-br ${section.gradient} w-fit mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                      <section.icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="font-arabic text-xl text-heritage">{section.arTitle}</CardTitle>
                    <CardDescription className="font-body text-lg font-medium">{section.title}</CardDescription>
                  </CardHeader>
                  
                  <CardContent className="text-center">
                    <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">
                      {section.description}
                    </p>
                    <Button variant="ghost" size="sm" className="group-hover:bg-heritage group-hover:text-heritage-foreground transition-colors">
                      <span className="font-body">Explore</span>
                      <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Cultural Quote */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <Book className="w-16 h-16 text-heritage mx-auto mb-8" />
            <blockquote className="space-y-6">
              <p className="font-arabic text-3xl md:text-4xl text-heritage italic leading-relaxed">
                "على هذه الأرض ما يستحق الحياة: على هذه الأرض سيدة الأرض، أم البدايات أم النهايات"
              </p>
              <p className="font-body text-xl md:text-2xl text-muted-foreground italic">
                "On this earth is what makes life worth living: on this earth is the Lady of Earth, 
                mother of all beginnings, mother of all endings"
              </p>
              <footer className="border-t border-border pt-6">
                <p className="font-arabic text-lg text-heritage">محمود درويش</p>
                <p className="font-body text-sm text-muted-foreground">Mahmoud Darwish</p>
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-heritage via-primary to-olive text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h4 className="font-arabic text-4xl font-bold mb-6">انضم إلى رحلة التراث</h4>
            <h5 className="font-body text-2xl font-light mb-8">Join the Heritage Journey</h5>
            
            <p className="font-body text-lg mb-8 opacity-90 leading-relaxed">
              Help us preserve and share Palestinian heritage with the world. 
              Every story matters, every tradition deserves to be remembered.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/about">
                <Button size="lg" className="bg-white text-heritage hover:bg-cultural-beige embroidery-border">
                  <Heart className="mr-2 w-5 h-5" />
                  <span className="font-body font-medium">Learn About Our Mission</span>
                </Button>
              </Link>
              
              <Link to="/heritage">
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-heritage embroidery-border">
                  <Palette className="mr-2 w-5 h-5" />
                  <span className="font-body font-medium">Explore Heritage</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
