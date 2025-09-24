import React from 'react';
import { NavLink } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Leaf } from 'lucide-react';

const Navigation = () => {
  const navItems = [
    { name: 'Home', path: '/', arName: 'الرئيسية' },
    { name: 'Cities', path: '/cities', arName: 'المدن' },
    { name: 'Gaza', path: '/gaza', arName: 'غزة' },
    { name: 'Cultural Heritage', path: '/heritage', arName: 'التراث' },
    { name: 'Olive Fields', path: '/olive-fields', arName: 'حقول الزيتون' },
    { name: 'About Us', path: '/about', arName: 'معلومات عنا' }
  ];

  return (
    <nav className="bg-card/95 backdrop-blur-sm border-b border-border/50 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2 embroidery-border rounded-lg p-2">
            <Leaf className="w-6 h-6 text-heritage" />
            <div className="flex flex-col">
              <span className="font-arabic font-bold text-lg text-palestine-black">تراث فلسطين</span>
              <span className="font-body text-sm text-muted-foreground">Palestinian Heritage</span>
            </div>
          </NavLink>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `embroidery-border rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground hover:bg-muted hover:text-primary'
                  }`
                }
              >
                <span className="block font-body">{item.name}</span>
                <span className="block font-arabic text-xs opacity-70">{item.arName}</span>
              </NavLink>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <Button variant="outline" size="sm" className="md:hidden embroidery-border">
            <span className="sr-only">Open menu</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;