import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { ExternalLink, Github, Eye, ArrowRight, Sparkles } from 'lucide-react';
import coffeeShopImage from '../assets/images/coffee-shop.png';
import lyricsVideoImage from '../assets/images/lyrics-video.png';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: "Personal Website",
      description: "Simple Coffee Shop Website made with HTML and CSS.",
      technologies: ["HTML", "CSS"],
      category: "frontend",
      github: "https://github.com/Vengance/cheecoffeeshop",
      demo: "https://vengance.github.io/cheecoffeeshop/cheecoffeeshop.html  ",
      image: coffeeShopImage,
    },
    {
      id: 2,
      title: "Lyrics Video",
      description: "Simple Lyrics Video made with HTML and CSS.",
      technologies: ["HTML", "CSS"],
      category: "frontend",
      github: "https://github.com/Vengance/Chee.github.io",
      demo: "https://vengance.github.io/Chee.github.io/",
      image: lyricsVideoImage,
    }
  ];

  const filters = [
    { id: 'all', label: 'All Projects' },
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="min-h-screen py-20 bg-gradient-to-br from-secondary/10 to-primary/10">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm font-medium">
              Featured Work
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            My Projects
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore my collection of web development projects that showcase my skills 
            and passion for creating digital experiences.
          </p>
        </div>

        {/* Interactive Filter */}
        <div className="flex justify-center mb-16">
          <div className="inline-flex rounded-2xl border-2 border-border/50 bg-background/50 backdrop-blur-sm p-1.5">
            {filters.map((filter) => (
              <Button
                key={filter.id}
                variant={activeFilter === filter.id ? 'default' : 'ghost'}
                onClick={() => setActiveFilter(filter.id)}
                className="rounded-xl px-6 py-2.5 transition-all duration-300"
              >
                {filter.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <Card 
              key={project.id} 
              className="group cursor-pointer hover:shadow-2xl transition-all duration-500 overflow-hidden border-2 border-transparent hover:border-primary/20 bg-background/50 backdrop-blur-sm"
            >
              <CardHeader className="p-0 relative overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-primary/20 to-secondary/20 overflow-hidden relative">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <Button size="icon" variant="secondary" className="rounded-full">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <CardTitle className="group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </CardTitle>
                  <ArrowRight className="w-5 h-5 text-muted-foreground transform group-hover:translate-x-1 transition-transform duration-300" />
                </div>
                
                <CardDescription className="mb-4">
                  {project.description}
                </CardDescription>
                
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs font-medium border border-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
              
              <CardFooter className="flex justify-between gap-4">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1 gap-2"
                  onClick={() => window.open(project.github, '_blank')}
                >
                  <Github className="w-4 h-4" />
                  Code
                </Button>
                <Button 
                  size="sm" 
                  className="flex-1 gap-2 bg-gradient-to-r from-primary to-secondary"
                  onClick={() => window.open(project.demo, '_blank')}
                >
                  <ExternalLink className="w-4 h-4" />
                  Demo
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            Want to see more? Check out my GitHub for additional projects and contributions.
          </p>
          <Button 
            size="lg" 
            className="gap-2 bg-gradient-to-r from-primary to-secondary"
            onClick={() => window.open('https://github.com/Vengance', '_blank')}
          >
            <Github className="w-5 h-5" />
            View All Projects on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;