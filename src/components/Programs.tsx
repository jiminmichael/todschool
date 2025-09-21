import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Clock, BookOpen, ArrowRight } from "lucide-react";

const Programs = () => {
  const programs = [
    {
      title: "TOD Juniors",
      ageGroup: "Ages 5-8",
      duration: "6 months",
      students: "250+",
      description: "Introduction to technology through fun, interactive activities and games. Building foundational digital literacy and computational thinking.",
      features: [
        "Visual programming with Scratch Jr",
        "Digital art and creativity",
        "Basic computer skills",
        "Introduction to robots",
        "Digital storytelling"
      ],
      color: "bg-accent text-accent-foreground border border-secondary/30"
    },
    {
      title: "TODSchool Pre-teens",
      ageGroup: "Ages 9-12",
      duration: "8 months",
      students: "400+",
      description: " Foundational courses in graphic design, coding, and problem-solving with projects that encourage innovation",
      features: [
        "Scratch programming",
        "Web development basics",
        "Game development",
        "Mobile app design",
        "3D modeling basics"
      ],
      color: "bg-gradient-primary text-primary-foreground shadow-glow"
    },
    {
      title: "TODSchool Teens",
      ageGroup: "Ages 13-17",
      duration: "12 months",
      students: "350+",
      description: "Advanced bootcamps in UI/UX, web development, cybersecurity, data analytics, and digital marketing. Learners build portfolios, join competitions, and get mentorship",
      features: [
        "Python programming",
        "Web development (HTML, CSS, JavaScript)",
        "Data science fundamentals",
        "AI and machine learning basics",
        "Startup and entrepreneurship"
      ],
      color: "bg-secondary text-secondary-foreground shadow-glow"
    }
  ];

  return (
    <section id="programs" className="py-20 bg-gradient-accent">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Our Programs
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Age-appropriate technology education programs designed to nurture young minds 
            and build essential digital skills for the future.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <Card key={index} className="shadow-card hover:shadow-glow transition-all duration-500 transform hover:-translate-y-3 animate-slide-up h-full" style={{animationDelay: `${index * 150}ms`}}>
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Badge className={program.color}>{program.ageGroup}</Badge>
                  <div className="text-right text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Users size={14} className="mr-1" />
                      {program.students}
                    </div>
                  </div>
                </div>
                <CardTitle className="text-xl text-primary">{program.title}</CardTitle>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock size={14} className="mr-1" />
                  {program.duration}
                </div>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <p className="text-muted-foreground mb-6">{program.description}</p>
                
                <div className="mb-6">
                  <h4 className="font-semibold mb-3 flex items-center">
                    <BookOpen size={16} className="mr-2" />
                    What You'll Learn
                  </h4>
                  <ul className="space-y-2">
                    {program.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-sm text-muted-foreground flex items-start">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mt-auto">
                  <Button variant="outline" className="w-full">
                    Learn More <ArrowRight size={16} className="ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="hero" size="lg">
            Enroll Your Child Today
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Programs;