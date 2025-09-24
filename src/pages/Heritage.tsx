import React from 'react';
import { Palette, Music, Users, Quote, Camera, BookOpen } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const Heritage = () => {
  const culturalElements = [
    {
      title: 'Tatreez Embroidery',
      arTitle: 'تطريز التراث',
      description: 'Intricate embroidery patterns that tell stories of Palestinian villages and regions',
      icon: Palette,
      patterns: ['Cross-stitch', 'Chain stitch', 'Satin stitch'],
      significance: 'Each design represents the village of origin and family heritage'
    },
    {
      title: 'Traditional Music',
      arTitle: 'الموسيقى التراثية',
      description: 'Melodies played on oud, qanun, and traditional drums',
      icon: Music,
      patterns: ['Zajal', 'Muwashah', 'Folk Songs'],
      significance: 'Preserves oral history and cultural memory through song'
    },
    {
      title: 'Dabke Dance',
      arTitle: 'رقصة الدبكة',
      description: 'Traditional line dance expressing unity and celebration',
      icon: Users,
      patterns: ['Al-Shamaliyya', 'Al-Karadiyya', 'Al-Tyara'],
      significance: 'Strengthens community bonds and collective identity'
    }
  ];

  const darwishQuotes = [
    {
      arabic: "لنا على هذه الأرض ما يستحق الحياة",
      english: "On this earth is what makes life worth living",
      context: "The hope and beauty found in Palestinian land"
    },
    {
      arabic: "أحن إلى خبز أمي وقهوة أمي",
      english: "I yearn for my mother's bread and my mother's coffee",
      context: "Longing for home and maternal comfort"
    },
    {
      arabic: "سنصير يوماً ما نريد",
      english: "We will become one day what we want",
      context: "Hope for freedom and self-determination"
    }
  ];

  return (
    <div className="min-h-screen heritage-pattern">
      {/* Header */}
      <header className="bg-gradient-to-br from-heritage to-primary text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-arabic text-5xl md:text-7xl font-bold mb-6">التراث الثقافي الفلسطيني</h1>
          <h2 className="font-body text-3xl md:text-5xl font-light mb-8">Palestinian Cultural Heritage</h2>
          <p className="font-body text-xl md:text-2xl max-w-4xl mx-auto opacity-90 leading-relaxed">
            A rich tapestry of traditions, arts, and customs that have been passed down through generations, 
            preserving the soul of Palestinian identity across time and borders.
          </p>
        </div>
      </header>

      {/* Cultural Elements */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="font-arabic text-4xl font-bold text-heritage mb-4">عناصر التراث</h3>
            <h4 className="font-body text-2xl text-muted-foreground">Heritage Elements</h4>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {culturalElements.map((element) => (
              <Card key={element.title} className="cultural-card embroidery-border group h-full">
                <CardHeader className="text-center">
                  <div className="p-4 rounded-full bg-muted w-fit mx-auto mb-4">
                    <element.icon className="w-8 h-8 text-heritage" />
                  </div>
                  <CardTitle className="font-arabic text-2xl text-heritage">{element.arTitle}</CardTitle>
                  <CardDescription className="font-body text-lg font-medium">{element.title}</CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <p className="font-body text-muted-foreground text-center leading-relaxed">
                    {element.description}
                  </p>
                  
                  <div>
                    <h5 className="font-body font-semibold text-sm text-foreground mb-2">Traditional Forms:</h5>
                    <div className="flex flex-wrap gap-1 justify-center">
                      {element.patterns.map((pattern) => (
                        <Badge key={pattern} variant="secondary" className="font-body text-xs">
                          {pattern}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="border-t pt-4">
                    <p className="font-body text-xs text-muted-foreground italic text-center">
                      {element.significance}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mahmoud Darwish Quotes */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Quote className="w-16 h-16 text-heritage mx-auto mb-6" />
            <h3 className="font-arabic text-4xl font-bold text-heritage mb-4">من شعر محمود درويش</h3>
            <h4 className="font-body text-2xl text-muted-foreground mb-6">From the Poetry of Mahmoud Darwish</h4>
            <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto">
              The voice of Palestinian poetry, capturing the essence of homeland, exile, and hope
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {darwishQuotes.map((quote, index) => (
              <Card key={index} className="cultural-card embroidery-border text-center">
                <CardContent className="p-8">
                  <blockquote className="space-y-4">
                    <p className="font-arabic text-xl md:text-2xl text-heritage italic leading-relaxed">
                      "{quote.arabic}"
                    </p>
                    <p className="font-body text-lg text-muted-foreground italic">
                      "{quote.english}"
                    </p>
                    <footer className="border-t pt-4">
                      <p className="font-body text-sm text-muted-foreground">
                        {quote.context}
                      </p>
                    </footer>
                  </blockquote>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Cultural Gallery */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Camera className="w-16 h-16 text-heritage mx-auto mb-6" />
            <h3 className="font-arabic text-4xl font-bold text-heritage mb-4">معرض التراث</h3>
            <h4 className="font-body text-2xl text-muted-foreground mb-6">Heritage Gallery</h4>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* Gallery placeholders */}
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="cultural-card embroidery-border aspect-video bg-muted/50 flex items-center justify-center">
                <div className="text-center">
                  <Camera className="w-12 h-12 text-heritage mx-auto mb-3" />
                  <p className="font-body text-sm text-muted-foreground">Heritage Image {index + 1}</p>
                  <p className="font-arabic text-xs text-muted-foreground">صورة تراثية</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Preservation Mission */}
      <section className="py-20 bg-gradient-to-r from-primary to-heritage text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <BookOpen className="w-16 h-16 mx-auto mb-6 text-blue-200" />
            <h3 className="font-arabic text-4xl font-bold mb-6">حفظ التراث للأجيال القادمة</h3>
            <h4 className="font-body text-2xl font-light mb-8">Preserving Heritage for Future Generations</h4>
            
            <p className="font-body text-lg leading-relaxed mb-8 opacity-90">
              Our mission is to document, preserve, and share Palestinian cultural heritage with the world. 
              Through digital archives, educational programs, and community engagement, we ensure that these 
              precious traditions continue to thrive and inspire future generations.
            </p>
            
            <blockquote className="font-arabic text-xl italic text-blue-200">
              "التراث ليس ماضياً نحن نتذكره، بل مستقبل نحن نبنيه"
              <footer className="font-body text-sm mt-2 opacity-75">
                Heritage is not a past we remember, but a future we build
              </footer>
            </blockquote>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Heritage;