import React from 'react';
import { Button } from './ui/button';
import { Github, Facebook, Mail, MapPin } from 'lucide-react';
import profileImage from '../assets/images/avatar.jpg';

const Home = () => {
  const handleGithubClick = () => {
    window.open('https://github.com/Vengance', '_blank');
  };

  const handleFacebookClick = () => {
    window.open('https://facebook.com/edward.chee.39', '_blank');
  };

  const handleContactClick = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 max-w-4xl">
        <div className="bg-background/80 backdrop-blur-sm border border-border rounded-2xl shadow-2xl p-8 md:p-12">
          <div className="text-center space-y-8">
            {/* Profile image */}
            <div className="relative inline-block">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-background shadow-2xl mx-auto">
                <img 
                  src={profileImage} 
                  alt="Edward Chee"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="w-full h-full gradient-bg items-center justify-center text-white text-2xl font-bold hidden">
                  RJG
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                Online
              </div>
            </div>

            {/* Content */}
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>Bacoor, Cavite, Philippines</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold">
                Hi, I'm <span className="gradient-text">Edward Chee</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-primary font-semibold">
                Frontend Developer
              </p>
              
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
A 21-year-old working student and self-driven developer with a passion for crafting responsive, high-quality web applications. I combine hands-on experience with continuous learning to create engaging, accessible, and performance-optimized digital solutions.
              </p>
            </div>

            {/* Skills */}
            <div className="flex flex-wrap justify-center gap-2">
              {['React', 'TypeScript', 'Tailwind', 'Next.js', 'Node.js'].map((skill) => (
                <span key={skill} className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm">
                  {skill}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-6">
              <Button 
                size="lg" 
                className="gap-3 bg-primary hover:bg-primary/90 shadow-lg"
                onClick={handleGithubClick}
              >
                <Github className="w-5 h-5" />
                GitHub
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="gap-3 border-primary text-primary hover:bg-primary hover:text-white"
                onClick={handleFacebookClick}
              >
                <Facebook className="w-5 h-5" />
                Facebook
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="gap-3 border-secondary text-secondary hover:bg-secondary hover:text-white"
                onClick={handleContactClick}
              >
                <Mail className="w-5 h-5" />
                Contact Me
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;