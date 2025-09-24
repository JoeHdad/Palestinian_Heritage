import React from 'react';
import { Leaf, Calendar, Heart, Users, Clock, Sun } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const OliveFields = () => {
  const timeline = [
    {
      period: 'Ancient Times',
      arPeriod: 'العصور القديمة',
      year: '3000 BC',
      event: 'First olive cultivation in Palestine',
      description: 'Archaeological evidence shows olive cultivation began over 5,000 years ago'
    },
    {
      period: 'Roman Era',
      arPeriod: 'العصر الروماني',
      year: '63 BC - 324 AD',
      event: 'Expansion of olive trade',
      description: 'Palestinian olive oil became prized throughout the Roman Empire'
    },
    {
      period: 'Islamic Period',
      arPeriod: 'العصر الإسلامي',
      year: '636 AD',
      event: 'Sacred status in Islamic tradition',
      description: 'Olives mentioned in the Quran as a blessed tree and source of light'
    },
    {
      period: 'Ottoman Era',
      arPeriod: 'العصر العثماني',
      year: '1517-1917',
      event: 'Traditional harvesting methods established',
      description: 'Family traditions and seasonal rhythms deeply rooted in Palestinian culture'
    },
    {
      period: 'Modern Times',
      arPeriod: 'العصر الحديث',
      year: '1948-Present',
      event: 'Symbol of resilience and resistance',
      description: 'Olive trees become symbols of Palestinian steadfastness and connection to the land'
    }
  ];

  const traditions = [
    {
      name: 'Harvest Season',
      arName: 'موسم القطاف',
      icon: Calendar,
      description: 'October harvest brings families together in ancient ritual of gathering'
    },
    {
      name: 'Oil Pressing',
      arName: 'عصر الزيت',
      icon: Sun,
      description: 'Traditional stone mills create the golden liquid gold of Palestine'
    },
    {
      name: 'Family Bonds',
      arName: 'الروابط العائلية',
      icon: Users,
      description: 'Multi-generational gathering strengthens family and community ties'
    },
    {
      name: 'Cultural Memory',
      arName: 'الذاكرة الثقافية',
      icon: Heart,
      description: 'Stories and songs passed down through olive harvest traditions'
    }
  ];

  return (
    <div className="min-h-screen olive-texture">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-olive via-heritage to-primary text-white py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(120,150,98,0.4),rgba(255,255,255,0.1))]"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <Leaf className="w-20 h-20 mx-auto mb-8 text-green-200" />
            <h1 className="font-arabic text-5xl md:text-7xl font-bold mb-6">حقول الزيتون الفلسطينية</h1>
            <h2 className="font-body text-3xl md:text-5xl font-light mb-8">Palestinian Olive Fields</h2>
            
            <p className="font-body text-xl md:text-2xl leading-relaxed mb-8 opacity-90">
              For over 5,000 years, olive trees have been the silent witnesses to Palestinian history, 
              rooting families to the land and symbolizing the eternal connection between people and place.
            </p>
            
            <blockquote className="font-arabic text-lg md:text-xl italic mb-8 text-green-200">
              "شجرة الزيتون لا تموت، وكذلك فلسطين"
              <footer className="font-body text-sm mt-2 opacity-75">
                The olive tree never dies, and neither does Palestine
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Symbolic Meaning */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h3 className="font-arabic text-4xl font-bold text-heritage mb-4">رمز الجذور والصمود</h3>
              <h4 className="font-body text-2xl text-muted-foreground mb-8">Symbol of Roots and Resistance</h4>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <Card className="cultural-card embroidery-border">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <Leaf className="w-6 h-6 text-heritage" />
                      <span className="font-body text-xl">Deep Roots</span>
                      <span className="font-arabic text-lg text-muted-foreground">الجذور العميقة</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="font-body text-muted-foreground leading-relaxed">
                      Olive trees can live for thousands of years, their deep root systems anchoring them 
                      to the earth just as Palestinian families are anchored to their ancestral lands.
                    </p>
                  </CardContent>
                </Card>

                <Card className="cultural-card embroidery-border">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <Heart className="w-6 h-6 text-accent" />
                      <span className="font-body text-xl">Resilient Spirit</span>
                      <span className="font-arabic text-lg text-muted-foreground">الروح الصامدة</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="font-body text-muted-foreground leading-relaxed">
                      Even when damaged, olive trees regenerate and continue to bear fruit, 
                      embodying the Palestinian spirit of resilience in the face of adversity.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="cultural-card text-center">
                <div className="p-8">
                  <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-olive to-heritage flex items-center justify-center">
                    <Leaf className="w-16 h-16 text-white" />
                  </div>
                  <h5 className="font-arabic text-2xl font-bold text-heritage mb-4">شجرة مباركة</h5>
                  <h6 className="font-body text-lg text-muted-foreground mb-4">Blessed Tree</h6>
                  <p className="font-body text-muted-foreground leading-relaxed">
                    In Islamic tradition, the olive tree is mentioned in the Quran as a source of blessed oil 
                    and light. In Christianity, the olive branch symbolizes peace and hope. 
                    For Palestinians, it represents both sacred blessing and earthly sustenance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Harvest Traditions */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="font-arabic text-4xl font-bold text-heritage mb-4">تقاليد القطاف</h3>
            <h4 className="font-body text-2xl text-muted-foreground">Harvest Traditions</h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {traditions.map((tradition) => (
              <Card key={tradition.name} className="cultural-card embroidery-border text-center group">
                <CardHeader>
                  <div className="p-4 rounded-full bg-muted w-fit mx-auto mb-4 group-hover:bg-heritage group-hover:text-white transition-colors">
                    <tradition.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="font-arabic text-lg text-heritage">{tradition.arName}</CardTitle>
                  <CardDescription className="font-body text-sm font-medium">{tradition.name}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="font-body text-xs text-muted-foreground leading-relaxed">
                    {tradition.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Historical Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Clock className="w-16 h-16 text-heritage mx-auto mb-6" />
            <h3 className="font-arabic text-4xl font-bold text-heritage mb-4">تاريخ زراعة الزيتون</h3>
            <h4 className="font-body text-2xl text-muted-foreground">Timeline of Olive Cultivation</h4>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {timeline.map((period, index) => (
                <div key={index} className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-heritage text-white flex items-center justify-center font-bold text-sm">
                      {index + 1}
                    </div>
                  </div>
                  
                  <Card className="cultural-card embroidery-border flex-1">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="font-arabic text-xl text-heritage">{period.arPeriod}</CardTitle>
                          <CardDescription className="font-body text-lg font-medium">{period.period}</CardDescription>
                        </div>
                        <span className="font-body text-sm font-bold text-accent bg-accent/10 px-3 py-1 rounded-full">
                          {period.year}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <h6 className="font-body font-semibold text-foreground mb-2">{period.event}</h6>
                      <p className="font-body text-sm text-muted-foreground leading-relaxed">
                        {period.description}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sacred Verses */}
      <section className="py-20 bg-gradient-to-r from-olive to-heritage text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <Leaf className="w-16 h-16 mx-auto mb-6 text-green-200" />
            <h3 className="font-arabic text-4xl font-bold mb-6">آيات مباركة</h3>
            <h4 className="font-body text-2xl font-light mb-8">Blessed Verses</h4>
            
            <div className="space-y-8">
              <blockquote className="border border-white/20 rounded-lg p-8 bg-white/10 backdrop-blur-sm">
                <p className="font-arabic text-xl md:text-2xl italic leading-relaxed mb-4">
                  "اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ مَثَلُ نُورِهِ كَمِشْكَاةٍ فِيهَا مِصْبَاحٌ الْمِصْبَاحُ فِي زُجَاجَةٍ الزُّجَاجَةُ كَأَنَّهَا كَوْكَبٌ دُرِّيٌّ يُوقَدُ مِن شَجَرَةٍ مُّبَارَكَةٍ زَيْتُونَةٍ"
                </p>
                <p className="font-body text-lg italic opacity-90 mb-4">
                  "Allah is the light of the heavens and the earth... lit from [the oil of] a blessed olive tree"
                </p>
                <footer className="font-body text-sm opacity-75">— Quran, Surah An-Nur (24:35)</footer>
              </blockquote>
              
              <p className="font-body text-lg leading-relaxed opacity-90">
                The olive tree stands as a symbol of divine blessing, peace, and the eternal bond between 
                the Palestinian people and their sacred land. Each harvest season renews this covenant, 
                connecting past, present, and future in the golden oil of ancient groves.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OliveFields;