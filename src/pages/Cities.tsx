import React from 'react';
import { MapPin, Clock, Utensils, Palette } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const Cities = () => {
  const cities = [
    {
      name: 'Jerusalem',
      arName: 'القدس',
      description: 'The eternal capital, home to Al-Aqsa Mosque and the Dome of the Rock',
      heritage: ['Maqluba', 'Ka\'ek Jerusalem', 'Knafeh'],
      landmarks: ['Dome of the Rock', 'Al-Aqsa Mosque', 'Old City'],
      embroidery: 'Golden thread with cypress patterns',
      region: 'Central Palestine'
    },
    {
      name: 'Hebron',
      arName: 'الخليل',
      description: 'Ancient city known for glasswork and traditional crafts',
      heritage: ['Musakhan', 'Qatayef', 'Ma\'amoul'],
      landmarks: ['Ibrahimi Mosque', 'Old Market', 'Glass Factories'],
      embroidery: 'Deep red with geometric designs',
      region: 'South Palestine'
    },
    {
      name: 'Nablus',
      arName: 'نابلس',
      description: 'Mountain city famous for soap-making and sweets',
      heritage: ['Kanafeh Nabulsi', 'Olive Oil Soap', 'Za\'atar'],
      landmarks: ['Jacob\'s Well', 'Turkish Baths', 'Soap Factories'],
      embroidery: 'Purple and gold with floral motifs',
      region: 'North Palestine'
    },
    {
      name: 'Jaffa',
      arName: 'يافا',
      description: 'Ancient port city with Mediterranean heritage',
      heritage: ['Fresh Fish', 'Orange Groves', 'Hummus'],
      landmarks: ['Jaffa Port', 'Clock Tower', 'Al-Bahr Mosque'],
      embroidery: 'Blue and white with wave patterns',
      region: 'Coastal Palestine'
    },
    {
      name: 'Bethlehem',
      arName: 'بيت لحم',
      description: 'City of peace, birthplace of Jesus Christ',
      heritage: ['Olive Wood Crafts', 'Mother of Pearl', 'Traditional Bread'],
      landmarks: ['Church of Nativity', 'Manger Square', 'Milk Grotto'],
      embroidery: 'White and silver with star patterns',
      region: 'Central Palestine'
    },
    {
      name: 'Gaza',
      arName: 'غزة',
      description: 'Coastal resilience with rich fishing traditions',
      heritage: ['Samak Gaza', 'Traditional Pottery', 'Seashell Crafts'],
      landmarks: ['Great Mosque', 'Gaza Port', 'Ancient Harbor'],
      embroidery: 'Sea green with palm tree designs',
      region: 'Coastal Palestine'
    }
  ];

  return (
    <div className="min-h-screen heritage-pattern">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary to-heritage text-primary-foreground py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-arabic text-4xl md:text-6xl font-bold mb-4">مدن فلسطين التاريخية</h1>
          <h2 className="font-body text-2xl md:text-4xl font-light mb-6">Historic Palestinian Cities</h2>
          <p className="font-body text-lg md:text-xl max-w-3xl mx-auto opacity-90">
            Explore the rich tapestry of Palestinian cities, each carrying centuries of culture, 
            traditions, and resilient heritage through time.
          </p>
        </div>
      </header>

      {/* Interactive Map Placeholder */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h3 className="font-arabic text-3xl font-bold text-heritage mb-4">خريطة فلسطين التفاعلية</h3>
            <h4 className="font-body text-2xl text-muted-foreground mb-6">Interactive Palestine Map</h4>
            
            {/* Map Container - Future interactive map */}
            <div className="bg-muted/30 rounded-lg p-16 border-2 border-dashed border-muted-foreground/30 cultural-card">
              <MapPin className="w-16 h-16 text-heritage mx-auto mb-4" />
              <p className="font-body text-lg text-muted-foreground">
                Interactive map coming soon - Click on cities to explore their heritage
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cities Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {cities.map((city) => (
              <Card key={city.name} className="cultural-card embroidery-border group hover:shadow-[var(--shadow-heritage)]">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="outline" className="font-body text-xs">
                      {city.region}
                    </Badge>
                    <MapPin className="w-5 h-5 text-heritage" />
                  </div>
                  
                  <CardTitle className="font-arabic text-2xl text-heritage">{city.arName}</CardTitle>
                  <CardDescription className="font-body text-lg font-medium text-foreground">
                    {city.name}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    {city.description}
                  </p>
                  
                  {/* Landmarks */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-4 h-4 text-primary" />
                      <span className="font-body font-medium text-sm">Historic Landmarks</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {city.landmarks.map((landmark) => (
                        <Badge key={landmark} variant="secondary" className="font-body text-xs">
                          {landmark}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  {/* Traditional Food */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Utensils className="w-4 h-4 text-accent" />
                      <span className="font-body font-medium text-sm">Traditional Heritage</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {city.heritage.map((food) => (
                        <Badge key={food} variant="outline" className="font-body text-xs border-accent/30">
                          {food}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  {/* Embroidery Style */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Palette className="w-4 h-4 text-heritage" />
                      <span className="font-body font-medium text-sm">Embroidery Style</span>
                    </div>
                    <p className="font-body text-xs text-muted-foreground italic">
                      {city.embroidery}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Cultural Note */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <blockquote className="max-w-4xl mx-auto">
            <p className="font-arabic text-2xl md:text-3xl text-heritage italic mb-4">
              "كل مدينة في فلسطين لها حكاية، وكل حجر فيها له تاريخ"
            </p>
            <p className="font-body text-lg md:text-xl text-muted-foreground mb-4">
              "Every city in Palestine has a story, and every stone has history"
            </p>
            <footer className="font-body text-sm text-muted-foreground">
              — Palestinian Proverb
            </footer>
          </blockquote>
        </div>
      </section>
    </div>
  );
};

export default Cities;