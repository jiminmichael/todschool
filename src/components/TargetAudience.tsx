import { Card, CardContent } from "@/components/ui/card";
import { Users, School, Building, Heart } from "lucide-react";

const TargetAudience = () => {
  const audiences = [
    {
      icon: Users,
      title: "Parents",
      description: "Empower your children with essential digital skills for the future. Give them a competitive edge in an increasingly digital world.",
      benefits: [
        "Age-appropriate curriculum",
        "Safe learning environment",
        "Progress tracking",
        "Flexible scheduling"
      ]
    },
    {
      icon: School,
      title: "Schools & Institutions",
      description: "Enhance your educational offerings with our comprehensive technology curriculum and expert instructors.",
      benefits: [
        "Curriculum integration",
        "Teacher training programs",
        "Educational resources",
        "Student assessments"
      ]
    },
    {
      icon: Building,
      title: "NGOs & Corporate Bodies",
      description: "Partner with us to create meaningful impact in communities through technology education and digital literacy programs.",
      benefits: [
        "CSR partnership opportunities",
        "Community impact programs",
        "Scholarship programs",
        "Corporate training"
      ]
    },
    {
      icon: Heart,
      title: "Young People (Ages 5-17)",
      description: "Curious minds ready to explore and build in tech",
      benefits: [
        "Interactive learning",
        "Peer collaboration",
        "Project-based learning",
        "Mentorship programs"
      ]
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Who We Serve
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Our programs are designed to meet the needs of diverse stakeholders 
            committed to advancing technology education across Africa.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {audiences.map((audience, index) => (
            <Card key={index} className="shadow-card hover:shadow-elegant transition-all duration-300 h-full">
              <CardContent className="p-6 flex flex-col h-full">
                <div className="text-center mb-6">
                  <audience.icon className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-primary mb-3">
                    {audience.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {audience.description}
                  </p>
                </div>
                
                <div className="mt-auto">
                  <h4 className="font-semibold mb-3 text-sm">Key Benefits:</h4>
                  <ul className="space-y-2">
                    {audience.benefits.map((benefit, benefitIndex) => (
                      <li key={benefitIndex} className="text-xs text-muted-foreground flex items-start">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full mt-1.5 mr-2 flex-shrink-0"></div>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TargetAudience;