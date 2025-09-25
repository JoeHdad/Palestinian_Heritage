import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

const Footer = () => {
  const [email, setEmail] = useState('');
  const { toast } = useToast();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast({
        title: "Error",
        description: "Please enter a valid email address",
        variant: "destructive",
      });
      return;
    }
    
    toast({
      title: "Thank you!",
      description: "You've been subscribed to our newsletter",
    });
    setEmail('');
  };

  return (
    <footer className="bg-palestinian-black text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand & Mission */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-palestinian-red">Palestinian Heritage</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Preserving and sharing the rich cultural heritage of Palestine with the world. 
              Our mission is to keep traditions alive and educate future generations.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-palestinian-white">Explore</h4>
            <nav className="flex flex-col space-y-2">
              <a href="/cities" className="text-gray-300 hover:text-palestinian-green transition-colors text-sm">Cities of Palestine</a>
              <a href="/gaza" className="text-gray-300 hover:text-palestinian-green transition-colors text-sm">Gaza</a>
              <a href="/heritage" className="text-gray-300 hover:text-palestinian-green transition-colors text-sm">Cultural Heritage</a>
              <a href="/olive-fields" className="text-gray-300 hover:text-palestinian-green transition-colors text-sm">Olive Fields</a>
              <a href="/about" className="text-gray-300 hover:text-palestinian-green transition-colors text-sm">About Us</a>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-semibold text-palestinian-white">Connect</h4>
            <div className="space-y-2 text-sm text-gray-300">
              <p>Email: info@palestinianheritage.org</p>
              <p>Phone: +1 (555) 123-4567</p>
              <div className="flex space-x-4 mt-4">
                <a href="#" className="text-gray-300 hover:text-palestinian-green transition-colors">Facebook</a>
                <a href="#" className="text-gray-300 hover:text-palestinian-green transition-colors">Twitter</a>
                <a href="#" className="text-gray-300 hover:text-palestinian-green transition-colors">Instagram</a>
              </div>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="space-y-4">
            <h4 className="font-semibold text-palestinian-white">Stay Connected</h4>
            <p className="text-gray-300 text-sm">
              Subscribe to our newsletter for updates on Palestinian culture and heritage.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <div>
                <Label htmlFor="email" className="text-sm text-gray-300">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="mt-1 bg-gray-800 border-gray-600 text-white placeholder:text-gray-400 focus:border-palestinian-green"
                />
              </div>
              <Button 
                type="submit" 
                className="w-full bg-palestinian-green hover:bg-palestinian-green/90 text-white"
              >
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              © 2024 Palestinian Heritage. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-palestinian-green transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-palestinian-green transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-palestinian-green transition-colors">Support</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;