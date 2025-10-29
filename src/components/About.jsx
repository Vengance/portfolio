import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { GraduationCap, Book, Award, Palette, Database, Code, Sparkles } from 'lucide-react';

const About = () => {
  const [activeTab, setActiveTab] = useState('education');

  const education = [
    {
      category: "College",
      icon: <GraduationCap className="w-6 h-6" />,
      items: ["Cavite State University - Bacoor Campus", "Bachelor of Science in Computer Science", "2023 - Present"]
    },
    {
      category: "Senior High School",
      icon: <Book className="w-6 h-6" />,
      items: ["SHS San Nicholas III", "TVL - Home Economics", "2022 - 2023"]
    },
    {
      category: "High School",
      icon: <Award className="w-6 h-6" />,
      items: ["San Nicholas III Nation High School", "2018 - 2022"]
    }
  ];

  const skills = [
    {
      category: "Frontend",
      icon: <Palette className="w-6 h-6" />,
      items: ["HTML", "CSS", "JavaScript", "React", "TailwindCSS"]
    },
    {
      category: "Backend",
      icon: <Database className="w-6 h-6" />,
      items: ["Python","Java","MongoDB"]
    },
    {
      category: "Tools",
      icon: <Code className="w-6 h-6" />,
      items: ["Git", "VS Code", "Figma", "Vercel"]
    }
  ];

  return (
    <section id="about" className="min-h-screen py-20 bg-gradient-to-br from-secondary/10 to-primary/10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-primary" />
            <Badge variant="secondary" className="text-sm">
              My Background
            </Badge>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Passionate developer with a strong foundation in computer science and hands-on experience in modern web technologies.
          </p>
        </div>
        
        <div className="flex justify-center mb-12">
          <div className="inline-flex rounded-2xl border-2 border-border/50 bg-background/50 backdrop-blur-sm p-1.5">
            <Button
              variant={activeTab === 'education' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('education')}
              className="rounded-xl px-6 py-2.5 transition-all duration-300"
            >
              Education
            </Button>
            <Button
              variant={activeTab === 'skills' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('skills')}
              className="rounded-xl px-6 py-2.5 transition-all duration-300"
            >
              Skills & Technologies
            </Button>
          </div>
        </div>

        {activeTab === 'education' && (
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {education.map((eduGroup, index) => (
              <Card key={index} className="hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-primary/20 bg-background/50 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3 text-lg">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      {eduGroup.icon}
                    </div>
                    {eduGroup.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {eduGroup.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start gap-3 group">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0 group-hover:scale-125 transition-transform"></div>
                        <span className="text-muted-foreground group-hover:text-foreground transition-colors">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {activeTab === 'skills' && (
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {skills.map((skillGroup, index) => (
              <Card key={index} className="hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-primary/20 bg-background/50 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3 text-lg">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      {skillGroup.icon}
                    </div>
                    {skillGroup.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill, skillIndex) => (
                      <Badge 
                        key={skillIndex} 
                        variant="secondary"
                        className="px-3 py-1.5 text-sm hover:scale-105 transition-transform duration-300 cursor-default"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Additional Info Section */}
        <div className="max-w-4xl mx-auto mt-16">
          <Card className="bg-background/50 backdrop-blur-sm border-2 border-primary/10">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-center mb-6">My Journey</h3>
              <div className="grid md:grid-cols-2 gap-8 text-center">
                <div>
                  <h4 className="font-semibold mb-3">Development Focus</h4>
                  <p className="text-muted-foreground">
                    Creating responsive, user-friendly web applications with modern technologies and best practices.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Learning Mindset</h4>
                  <p className="text-muted-foreground">
                    Continuously exploring new technologies and frameworks to stay current with industry trends.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;