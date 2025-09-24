import React from 'react';
import { Heart, Waves, Palette, Users, Fish, Sparkles } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const Gaza = () => {
  const resilience = [
    {
      title: 'Fishing Heritage',
      arTitle: 'تراث الصيد',
      description: 'Generations of fishermen brave the Mediterranean to bring sustenance to their families',
      icon: Fish,
      color: 'text-blue-600'
    },
    {
      title: 'Embroidery Artisans', 
      arTitle: 'حرفيات التطريز',
      description: 'Women preserve the art of tatreez, stitching stories of resilience into fabric',
      icon: Palette,
      color: 'text-accent'
    },
    {
      title: 'Community Spirit',
      arTitle: 'روح المجتمع',
      description: 'Neighbors become family, sharing hope and strength through the darkest times',
      icon: Users,
      color: 'text-heritage'
    },
    {
      title: 'Cultural Preservation',
      arTitle: 'حفظ التراث',
      description: 'Despite challenges, Gaza keeps alive its music, dance, and storytelling traditions',
      icon: Sparkles,
      color: 'text-primary'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-heritage to-primary text-white py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.3),rgba(255,255,255,0.1))]"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-arabic text-5xl md:text-7xl font-bold mb-6">غزة الصامدة</h1>
            <h2 className="font-body text-3xl md:text-5xl font-light mb-8">Gaza the Resilient</h2>
            
            <p className="font-body text-xl md:text-2xl leading-relaxed mb-8 opacity-90">
              Where the Mediterranean meets unwavering spirit, Gaza stands as a testament to human resilience, 
              cultural richness, and the unbreakable bonds of community.
            </p>
            
            <blockquote className="font-arabic text-lg md:text-xl italic mb-8 text-blue-200">
              "البحر يعلم الصبر، وغزة تعلم الصمود"
              <footer className="font-body text-sm mt-2 opacity-75">The sea teaches patience, Gaza teaches resilience</footer>
            </blockquote>
          </div>
        </div>
        
        {/* Wave Animation */}
        <div className="absolute bottom-0 left-0 w-full">
          <svg className="w-full h-20" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M1200,0H0V120L1200,0Z" fill="hsl(var(--background))" />
          </svg>
        </div>
      </section>

      {/* Resilience Stories */}
      <section className="py-16 olive-texture">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="font-arabic text-4xl font-bold text-heritage mb-4">قصص الصمود</h3>
            <h4 className="font-body text-2xl text-muted-foreground mb-6">Stories of Resilience</h4>
            <p className="font-body text-lg max-w-3xl mx-auto text-muted-foreground">
              In Gaza, resilience is not just survival—it's the art of maintaining dignity, 
              culture, and hope in the face of overwhelming challenges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {resilience.map((story) => (
              <Card key={story.title} className="cultural-card embroidery-border group">
                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 rounded-full bg-muted">
                      <story.icon className={`w-6 h-6 ${story.color}`} />
                    </div>
                    <div>
                      <CardTitle className="font-arabic text-xl text-heritage">{story.arTitle}</CardTitle>
                      <CardDescription className="font-body text-lg font-medium">{story.title}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="font-body text-muted-foreground leading-relaxed">{story.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Cultural Highlights */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="font-arabic text-4xl font-bold text-heritage mb-6">التراث الغزي</h3>
                <h4 className="font-body text-2xl text-muted-foreground mb-8">Gazan Heritage</h4>
                
                <div className="space-y-6">
                  <div>
                    <h5 className="font-body font-semibold text-lg text-foreground mb-2">Traditional Crafts</h5>
                    <div className="flex flex-wrap gap-2 mb-3">
                      <Badge className="bg-heritage text-heritage-foreground">Pottery Making</Badge>
                      <Badge className="bg-accent text-accent-foreground">Tatreez Embroidery</Badge>
                      <Badge className="bg-primary text-primary-foreground">Basketweaving</Badge>
                    </div>
                    <p className="font-body text-sm text-muted-foreground">
                      Ancient crafts passed down through generations, each carrying stories of the land and sea.
                    </p>
                  </div>
                  
                  <div>
                    <h5 className="font-body font-semibold text-lg text-foreground mb-2">Culinary Traditions</h5>
                    <div className="flex flex-wrap gap-2 mb-3">
                      <Badge variant="outline" className="border-blue-300">Fresh Seafood</Badge>
                      <Badge variant="outline" className="border-green-300">Gaza Falafel</Badge>
                      <Badge variant="outline" className="border-red-300">Sumac Salad</Badge>
                    </div>
                    <p className="font-body text-sm text-muted-foreground">
                      Flavors of the Mediterranean blended with Palestinian spices and family recipes.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="cultural-card text-center">
                <Waves className="w-16 h-16 text-blue-500 mx-auto mb-6" />
                <h5 className="font-arabic text-2xl font-bold text-heritage mb-4">البحر والتراث</h5>
                <h6 className="font-body text-lg text-muted-foreground mb-4">Sea & Heritage</h6>
                <p className="font-body text-muted-foreground leading-relaxed">
                  The Mediterranean Sea is not just Gaza's border—it's the keeper of memories, 
                  the source of livelihood, and the witness to countless generations of Gazan fishermen 
                  who have called its waters home.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-heritage to-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <Heart className="w-16 h-16 mx-auto mb-6 text-red-300" />
            <h3 className="font-arabic text-4xl font-bold mb-4">التضامن مع غزة</h3>
            <h4 className="font-body text-2xl font-light mb-6">Stand with Gaza</h4>
            
            <p className="font-body text-lg mb-8 opacity-90 leading-relaxed">
              Gaza's story is one of unbreakable spirit, cultural preservation, and hope against all odds. 
              Their resilience teaches us that humanity can endure, create beauty, and maintain dignity 
              even in the most challenging circumstances.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-heritage hover:bg-cultural-beige embroidery-border">
                <Heart className="mr-2 w-5 h-5" />
                <span className="font-body font-medium">Support Gaza</span>
              </Button>
              
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-heritage embroidery-border">
                <Sparkles className="mr-2 w-5 h-5" />
                <span className="font-body font-medium">Learn More</span>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gaza;