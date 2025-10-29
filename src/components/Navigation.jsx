import React from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import MobileMenu from './MobileMenu';
import { Sparkles } from 'lucide-react';
import logo from '../assets/images/logo.png';

const Navigation = ({ activeSection, setActiveSection, scrollToSection }) => {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (sectionId) => {
    setActiveSection(sectionId);
    scrollToSection(sectionId);
  };

  return (
    <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-md z-50 border-b border-border/60 supports-backdrop-blur:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 py-3">
        <div className="flex justify-between items-center">
          {/* Logo with Enhanced Container */}
          <div className="flex items-center space-x-3">
            <div className="logo-holder h-12 w-24 relative">
              <img
                src={logo} 
                alt="Logo"
                className="h-full w-full object-contain"
              />
              <div className="absolute -top-1 -right-1">
                <Sparkles className="w-3 h-3 text-burgundy fill-current" />
              </div>
            </div>
            <Badge variant="outline" className="hidden sm:flex border-burgundy/30 text-burgundy text-xs">
              Portfolio
            </Badge>
          </div>
          
          {/* Enhanced Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 bg-muted/30 rounded-xl p-1">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant={activeSection === item.id ? "default" : "ghost"}
                onClick={() => handleNavClick(item.id)}
                className={`
                  rounded-lg px-4 transition-all duration-300 font-medium
                  ${activeSection === item.id 
                    ? 'bg-burgundy text-white shadow-md' 
                    : 'text-foreground/70 hover:text-burgundy hover:bg-burgundy/5'
                  }
                `}
              >
                {item.label}
              </Button>
            ))}
          </div>

          {/* Mobile Navigation */}
          <div className="flex md:hidden items-center">
            <MobileMenu 
              activeSection={activeSection} 
              setActiveSection={setActiveSection}
              scrollToSection={scrollToSection}
            />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
