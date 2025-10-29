import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Mail, Phone, MapPin, Github, Facebook, MessageCircle, Calendar } from 'lucide-react';

const Contact = () => {
  const handleGithubClick = () => {
    window.open('https://github.com/IamGabss', '_blank');
  };

  const handleFacebookClick = () => {
    window.open('https://www.facebook.com/edward.chee.39', '_blank');
  };

  const handleEmailClick = () => {
    window.location.href = 'mailto:cheeedward2@gmail.com';
  };

  const handlePhoneClick = () => {
    window.location.href = 'tel:+639638092058';
  };

  const handleSmsClick = () => {
    window.location.href = 'sms:+639638092058';
  };

  return (
    <section id="contact" className="min-h-screen py-20 bg-gradient-to-br from-secondary/10 to-primary/10">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-4">Contact Me</h2>
        <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
          Ready to start a conversation? Reach out through any of these channels!
        </p>

        <div className="max-w-4xl mx-auto">
          {/* Contact Methods Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {/* Email Card */}
            <Card className="text-center hover:shadow-lg transition-all duration-300 border-primary/20">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Email Me</h3>
                <p className="text-muted-foreground mb-4">
                  Send me an email and I'll respond as soon as possible
                </p>
                <Button 
                  onClick={handleEmailClick}
                  className="w-full gap-2 bg-primary hover:bg-primary/90"
                >
                  <Mail className="w-4 h-4" />
                  Send Email
                </Button>
              </CardContent>
            </Card>

            {/* Phone Card */}
            <Card className="text-center hover:shadow-lg transition-all duration-300 border-primary/20">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Call Me</h3>
                <p className="text-muted-foreground mb-4">
                  Prefer to talk? Give me a call anytime
                </p>
                <Button 
                  onClick={handlePhoneClick}
                  className="w-full gap-2 bg-primary hover:bg-primary/90"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </Button>
              </CardContent>
            </Card>

            {/* SMS Card */}
            <Card className="text-center hover:shadow-lg transition-all duration-300 border-primary/20">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Text Me</h3>
                <p className="text-muted-foreground mb-4">
                  Send a quick message directly to my phone
                </p>
                <Button 
                  onClick={handleSmsClick}
                  className="w-full gap-2 bg-primary hover:bg-primary/90"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send SMS
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Contact Details & Social Media */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Contact Information */}
            <Card className="hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  Contact Information
                </CardTitle>
                <CardDescription>
                  Here's how you can reach me directly
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-3 rounded-lg bg-secondary/20 hover:bg-secondary/30 transition-colors">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold">Email Address</p>
                      <p className="text-muted-foreground">cheeedward2@gmail.com</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-3 rounded-lg bg-secondary/20 hover:bg-secondary/30 transition-colors">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold">Phone Number</p>
                      <p className="text-muted-foreground">0963 8092 058</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-3 rounded-lg bg-secondary/20 hover:bg-secondary/30 transition-colors">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold">Location</p>
                      <p className="text-muted-foreground">Bacoor, Cavite</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Social Media & Availability */}
            <div className="space-y-6">
              <Card className="hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-primary" />
                    Availability
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-2">
                      <span className="text-muted-foreground">Response Time</span>
                      <span className="font-semibold text-green-500">Within 24 hours</span>
                    </div>
                    <div className="flex justify-between items-center p-2">
                      <span className="text-muted-foreground">Preferred Contact</span>
                      <span className="font-semibold">Email & Phone</span>
                    </div>
                    <div className="flex justify-between items-center p-2">
                      <span className="text-muted-foreground">Status</span>
                      <span className="font-semibold text-green-500">Available for work</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Connect With Me</h3>
                  <p className="text-muted-foreground mb-4">
                    Follow my work and get in touch through social media
                  </p>
                  <div className="flex gap-4 flex-wrap">
                    <Button 
                      onClick={handleGithubClick}
                      className="gap-2 flex-1 min-w-[120px] bg-gray-900 hover:bg-gray-800 text-white"
                    >
                      <Github className="w-4 h-4" />
                      GitHub
                    </Button>
                    <Button 
                      onClick={handleFacebookClick}
                      className="gap-2 flex-1 min-w-[120px] bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      <Facebook className="w-4 h-4" />
                      Facebook
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Quick Action Footer */}
          <div className="text-center mt-12 p-6 bg-primary/5 rounded-lg border border-primary/10">
            <h3 className="text-xl font-semibold mb-2">Need immediate assistance?</h3>
            <p className="text-muted-foreground mb-4">
              Don't hesitate to call or text me directly at <strong>0915 218 6533</strong>
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button 
                onClick={handlePhoneClick}
                className="gap-2 bg-primary hover:bg-primary/90"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </Button>
              <Button 
                onClick={handleSmsClick}
                variant="outline"
                className="gap-2 border-primary text-primary hover:bg-primary hover:text-white"
              >
                <MessageCircle className="w-4 h-4" />
                Send Text
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;