import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, Target, Heart, Star } from "lucide-react";

const MissionVision = () => {
  const values = [
    {
      icon: Heart,
      title: "Innovation",
      description: "We create forward-thinking solutions for learning"
    },
    {
      icon: Star,
      title: "Excellence",
      description:" We maintain high standards in delivery and results"
    },
    {
      icon: Target,
      title: "Collaboration",
      description: "Constantly evolving our curriculum and methods to stay at the forefront of technology."
    },
    {
      icon: Eye,
      title: "Integrity",
      description: "We build trust by delivering real impact."
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Mission, Vision & Values
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our guiding principles that drive everything we do at TODSchool Africa
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Mission */}
          <Card className="bg-gradient-primary text-primary-foreground shadow-elegant">
            <CardHeader>
              <CardTitle className="flex items-center text-2xl">
                <Target className="mr-3" size={28} />
                Our Mission
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg leading-relaxed">
              To raise the Next-Gen Tech Bosses in Africa by equipping
              our students with globally relevant tech skills and
              entrepreneurial mindset.

                
              </p>
            </CardContent>
          </Card>

          {/* Vision */}
          <Card className="bg-secondary text-secondary-foreground shadow-elegant">
            <CardHeader>
              <CardTitle className="flex items-center text-2xl">
                <Eye className="mr-3" size={28} />
                Our Vision
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg leading-relaxed">
                To become Africa’s leading hub for tech education,
                inspiring innovation and problem solving into global tech
                innovators and entrepreneurs.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Core Values */}
        <div>
          <h3 className="text-2xl font-bold text-primary mb-8 text-center">Core Values</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="shadow-card hover:shadow-elegant transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <value.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h4 className="font-semibold text-lg mb-3">{value.title}</h4>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;