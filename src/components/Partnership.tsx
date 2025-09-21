import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Handshake, Globe, Users, Zap, CheckCircle, ArrowRight } from "lucide-react";

const Partnership = () => {
  const opportunities = [
    {
      icon: Globe,
      title: "Educational Partnerships",
      description: "Collaborate with schools and educational institutions to integrate our curriculum",
      details: ["Curriculum licensing", "Teacher training", "Educational resources", "Student support"]
    },
    {
      icon: Users,
      title: "Corporate Partnerships",
      description: "Work with corporations to support digital literacy and skills development",
      details: ["CSR programs", "Employee volunteering", "Scholarship funding", "Mentorship programs"]
    },
    {
      icon: Zap,
      title: "Technology Partnerships",
      description: "Partner with tech companies to provide tools, platforms, and expertise",
      details: ["Platform integration", "Tool licensing", "Technical support", "Industry expertise"]
    },
    {
      icon: Handshake,
      title: "Community Partnerships",
      description: "Engage with NGOs and community organizations to reach underserved areas",
      details: ["Community outreach", "Local presence", "Cultural adaptation", "Impact measurement"]
    }
  ];

  const whyPartner = [
    "To empower the next generation of African innovators.",
    " To support education that prepares children for the future of work.",
    "To invest in a scalable, impact-driven EdTech model with global potential.",
    "To be part of the story of raising Africa’s next tech leaders.",

  ];

  const competitiveEdge = [
    {
      title: "Hands-on learning with real projects.",
      description: "Curriculum designed specifically for African contexts and challenges"
    },
    {
      title: "Entrepreneurial mindset development.",
      description: "Deep understanding of local educational systems and cultural nuances"
    },
    {
      title: " Global standard curriculum aligned with industry trends.",
      description: "Proven ability to scale across diverse African markets and communities"
    },
    {
      title: " Mentorship and career guidance for young learners.",
      description: "Strong partnerships with leading tech companies and educational institutions"
    }
  ];

  return (
    <section id="partnership" className="py-20 bg-gradient-accent">
      <div className="container mx-auto px-4">
        {/* Partnership Opportunities */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Partnership Opportunities
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We are open to collaborate with
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {opportunities.map((opportunity, index) => (
            <Card key={index} className="shadow-card hover:shadow-elegant transition-all duration-300">
              <CardHeader>
                <opportunity.icon className="w-12 h-12 text-primary mb-4" />
                <CardTitle className="text-lg">{opportunity.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">{opportunity.description}</p>
                <ul className="space-y-2">
                  {opportunity.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="text-xs text-muted-foreground flex items-start">
                      <CheckCircle size={12} className="mt-0.5 mr-2 text-primary flex-shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Why Partner With Us */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <div>
            <h3 className="text-2xl font-bold text-primary mb-6">Why Partner With Us?</h3>
            <div className="space-y-4">
              {whyPartner.map((reason, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 mr-3 flex-shrink-0" />
                  <span className="text-muted-foreground">{reason}</span>
                </div>
              ))}
            </div>
            <Button variant="hero" className="mt-6">
              Become a Partner <ArrowRight size={16} className="ml-2" />
            </Button>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-primary mb-6">Our Competitive Edge</h3>
            <div className="space-y-6">
              {competitiveEdge.map((edge, index) => (
                <div key={index}>
                  <h4 className="font-semibold text-lg mb-2">{edge.title}</h4>
                  <p className="text-muted-foreground text-sm">{edge.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-primary p-8 rounded-lg shadow-elegant">
          <h3 className="text-2xl font-bold text-primary-foreground mb-4">
            Ready to Make an Impact?
          </h3>
          <p className="text-primary-foreground/90 mb-6 max-w-2xl mx-auto">
            Let's work together to create meaningful change in technology education 
            across Africa. Contact us to explore partnership opportunities.
          </p>
          <Button variant="secondary" size="lg">
            Contact Partnership Team
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Partnership;