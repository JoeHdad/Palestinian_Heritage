import React from 'react';
import { Heart, Globe, Users, Mail, Facebook, Instagram, Twitter, Target, Eye, Award } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const About = () => {
  const mission = {
    vision: {
      ar: 'رؤيتنا',
      en: 'Our Vision',
      description: 'To be the premier digital sanctuary preserving Palestinian cultural heritage for future generations worldwide.'
    },
    mission: {
      ar: 'رسالتنا', 
      en: 'Our Mission',
      description: 'Documenting, preserving, and sharing Palestinian cultural heritage through innovative digital platforms, ensuring traditions remain alive and accessible.'
    },
    values: [
      {
        name: 'Authenticity',
        arName: 'الأصالة',
        icon: Award,
        description: 'Maintaining the integrity and truth of Palestinian cultural narratives'
      },
      {
        name: 'Inclusivity',
        arName: 'الشمولية',
        icon: Users,
        description: 'Welcoming all who wish to learn about and appreciate Palestinian heritage'
      },
      {
        name: 'Education',
        arName: 'التعليم',
        icon: Globe,
        description: 'Fostering understanding and appreciation through knowledge sharing'
      },
      {
        name: 'Preservation',
        arName: 'الحفظ',
        icon: Heart,
        description: 'Safeguarding cultural treasures for current and future generations'
      }
    ]
  };

  const team = [
    {
      name: 'Dr. Layla Khalil',
      arName: 'د. ليلى خليل',
      role: 'Cultural Heritage Director',
      expertise: 'Palestinian History & Anthropology',
      location: 'Ramallah, Palestine'
    },
    {
      name: 'Ahmad Mansour',
      arName: 'أحمد منصور',
      role: 'Digital Archivist',
      expertise: 'Digital Preservation & Documentation',
      location: 'Bethlehem, Palestine'
    },
    {
      name: 'Fatima Al-Zahra',
      arName: 'فاطمة الزهراء',
      role: 'Community Outreach Coordinator',
      expertise: 'Cultural Programs & Education',
      location: 'Jerusalem, Palestine'
    }
  ];

  const impact = [
    {
      number: '10,000+',
      label: 'Cultural Artifacts Documented',
      arLabel: 'قطعة تراثية موثقة'
    },
    {
      number: '500+',
      label: 'Oral Histories Preserved',
      arLabel: 'تاريخ شفوي محفوظ'
    },
    {
      number: '50+',
      label: 'Partner Organizations',
      arLabel: 'منظمة شريكة'
    },
    {
      number: '100,000+',
      label: 'Global Visitors Annually',
      arLabel: 'زائر عالمي سنوياً'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-gradient-to-br from-heritage to-primary text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-arabic text-5xl md:text-7xl font-bold mb-6">من نحن</h1>
          <h2 className="font-body text-3xl md:text-5xl font-light mb-8">About Us</h2>
          <p className="font-body text-xl md:text-2xl max-w-4xl mx-auto opacity-90 leading-relaxed">
            Dedicated to preserving Palestinian cultural heritage and sharing its beauty with the world, 
            building bridges of understanding through the power of tradition and storytelling.
          </p>
        </div>
      </header>

      {/* Mission & Vision */}
      <section className="py-20 heritage-pattern">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Vision */}
            <Card className="cultural-card embroidery-border text-center">
              <CardHeader>
                <Eye className="w-12 h-12 text-heritage mx-auto mb-4" />
                <CardTitle className="font-arabic text-3xl text-heritage">{mission.vision.ar}</CardTitle>
                <CardDescription className="font-body text-xl font-medium">{mission.vision.en}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="font-body text-muted-foreground leading-relaxed">
                  {mission.vision.description}
                </p>
              </CardContent>
            </Card>

            {/* Mission */}
            <Card className="cultural-card embroidery-border text-center">
              <CardHeader>
                <Target className="w-12 h-12 text-accent mx-auto mb-4" />
                <CardTitle className="font-arabic text-3xl text-heritage">{mission.mission.ar}</CardTitle>
                <CardDescription className="font-body text-xl font-medium">{mission.mission.en}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="font-body text-muted-foreground leading-relaxed">
                  {mission.mission.description}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="font-arabic text-4xl font-bold text-heritage mb-4">قيمنا</h3>
            <h4 className="font-body text-2xl text-muted-foreground">Our Values</h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {mission.values.map((value) => (
              <Card key={value.name} className="cultural-card embroidery-border text-center group">
                <CardHeader>
                  <div className="p-4 rounded-full bg-muted w-fit mx-auto mb-4 group-hover:bg-heritage group-hover:text-white transition-colors">
                    <value.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="font-arabic text-lg text-heritage">{value.arName}</CardTitle>
                  <CardDescription className="font-body text-sm font-medium">{value.name}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="font-body text-xs text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="font-arabic text-4xl font-bold text-heritage mb-4">أثرنا</h3>
            <h4 className="font-body text-2xl text-muted-foreground mb-8">Our Impact</h4>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {impact.map((stat, index) => (
              <div key={index} className="text-center cultural-card embroidery-border">
                <div className="text-4xl md:text-5xl font-bold text-heritage mb-2">{stat.number}</div>
                <div className="font-body text-sm text-muted-foreground">{stat.label}</div>
                <div className="font-arabic text-xs text-muted-foreground">{stat.arLabel}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="font-arabic text-4xl font-bold text-heritage mb-4">فريقنا</h3>
            <h4 className="font-body text-2xl text-muted-foreground">Our Team</h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {team.map((member, index) => (
              <Card key={index} className="cultural-card embroidery-border text-center">
                <CardHeader>
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-heritage to-primary mx-auto mb-4 flex items-center justify-center">
                    <Users className="w-12 h-12 text-white" />
                  </div>
                  <CardTitle className="font-arabic text-xl text-heritage">{member.arName}</CardTitle>
                  <CardDescription className="font-body text-lg font-medium">{member.name}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="font-body font-medium text-accent">{member.role}</p>
                  <p className="font-body text-sm text-muted-foreground">{member.expertise}</p>
                  <p className="font-body text-xs text-muted-foreground italic">{member.location}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Social */}
      <section className="py-20 bg-gradient-to-r from-primary to-heritage text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h3 className="font-arabic text-4xl font-bold mb-6">تواصل معنا</h3>
            <h4 className="font-body text-2xl font-light mb-8">Connect With Us</h4>
            
            <p className="font-body text-lg mb-8 opacity-90 leading-relaxed">
              Join our mission to preserve and celebrate Palestinian heritage. 
              Together, we can ensure these precious traditions continue to inspire future generations.
            </p>

            {/* Contact Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button size="lg" className="bg-white text-heritage hover:bg-cultural-beige embroidery-border">
                <Mail className="mr-2 w-5 h-5" />
                <span className="font-body font-medium">Email Us</span>
              </Button>
              
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-heritage embroidery-border">
                <Heart className="mr-2 w-5 h-5" />
                <span className="font-body font-medium">Support Our Mission</span>
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex justify-center gap-6">
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 rounded-full p-3">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 rounded-full p-3">
                <Instagram className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 rounded-full p-3">
                <Twitter className="w-5 h-5" />
              </Button>
            </div>

            {/* Footer Quote */}
            <div className="border-t border-white/20 pt-8 mt-8">
              <blockquote className="font-arabic text-lg italic text-blue-200">
                "التراث أمانة في أعناقنا، ننقلها للأجيال القادمة"
                <footer className="font-body text-sm mt-2 opacity-75">
                  Heritage is a trust in our hands, we pass it to future generations
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;