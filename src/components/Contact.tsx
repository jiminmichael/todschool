import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram, 
  Youtube,
  Send
} from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      details: [
        "General Inquiries: info@todschool.africa",
        "Partnerships: partnerships@todschool.africa",
        "Support: support@todschool.africa"
      ]
    },
    {
      icon: Phone,
      title: "Call Us",
      details: [
        "Nigeria: +234 801 234 5678",
        "Kenya: +254 701 234 567",
        "South Africa: +27 81 234 5678"
      ]
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: [
        "Lagos Hub: Victoria Island, Lagos, Nigeria",
        "Nairobi Hub: Westlands, Nairobi, Kenya",
        "Cape Town Hub: Cape Town, South Africa"
      ]
    }
  ];

  const socialLinks = [
    { icon: Facebook, name: "Facebook", url: "https://facebook.com/todschoolafrica" },
    { icon: Twitter, name: "Twitter", url: "https://twitter.com/todschoolafrica" },
    { icon: Linkedin, name: "LinkedIn", url: "https://linkedin.com/company/todschool-africa" },
    { icon: Instagram, name: "Instagram", url: "https://instagram.com/todschoolafrica" },
    { icon: Youtube, name: "YouTube", url: "https://youtube.com/@todschoolafrica" }
  ];

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Get In Touch
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Ready to join the TODSchool Africa community? We'd love to hear from you. 
            Reach out for partnerships, enrollment, or any questions about our programs.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <Card className="shadow-card hover:shadow-glow transition-all duration-300 animate-slide-up">
            <CardHeader>
              <CardTitle className="text-2xl text-primary">Send us a Message</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 bg-gradient-card">
              <div className="grid md:grid-cols-2 gap-4">
                <Input placeholder="Your Name" />
                <Input placeholder="Your Email" type="email" />
              </div>
              <Input placeholder="Subject" />
              <Textarea 
                placeholder="Your Message" 
                className="min-h-[120px] resize-none"
              />
              <Button variant="hero" className="w-full animate-glow-pulse hover:shadow-glow">
                <Send size={16} className="mr-2" />
                Send Message
              </Button>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8 animate-fade-in delay-200">
            {contactInfo.map((info, index) => (
              <Card key={index} className="shadow-card hover:shadow-glow transition-all duration-300 transform hover:-translate-y-1">
                <CardContent className="p-6 bg-gradient-card">
                  <div className="flex items-start space-x-4">
                    <info.icon className="w-6 h-6 text-secondary mt-1 flex-shrink-0 animate-float" />
                    <div>
                      <h3 className="font-semibold text-lg mb-3 text-secondary">{info.title}</h3>
                      <div className="space-y-2">
                        {info.details.map((detail, detailIndex) => (
                          <p key={detailIndex} className="text-muted-foreground text-sm">
                            {detail}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Social Media Links */}
        <div className="text-center">
          <h3 className="text-xl font-bold text-primary mb-6">Follow Us</h3>
          <div className="flex justify-center space-x-6">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-gradient-hero rounded-full flex items-center justify-center text-primary-foreground hover:shadow-glow hover:scale-110 transition-all duration-300 transform animate-float"
                aria-label={`Follow us on ${social.name}`}
                style={{animationDelay: `${index * 200}ms`}}
              >
                <social.icon size={20} />
              </a>
            ))}
          </div>
          <p className="text-muted-foreground mt-4 text-sm">
            Stay connected for updates, success stories, and learning opportunities
          </p>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-16 bg-gradient-primary p-8 rounded-lg shadow-glow text-center animate-fade-in delay-300">
          <h3 className="text-2xl font-bold text-primary-foreground mb-4">
            Subscribe to Our Newsletter
          </h3>
          <p className="text-primary-foreground/90 mb-6">
            Get the latest updates on programs, partnerships, and success stories
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input 
              placeholder="Your email address" 
              className="bg-primary-foreground text-primary flex-1 border-secondary/30 focus:border-secondary transition-colors"
            />
            <Button variant="secondary" className="hover:scale-105 transition-transform">
              Subscribe
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;