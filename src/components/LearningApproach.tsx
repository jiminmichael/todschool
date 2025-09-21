import { Card, CardContent } from "@/components/ui/card";
import { Lightbulb, Users, Target, Rocket, Play, Code } from "lucide-react";

const LearningApproach = () => {
  const approaches = [
    {
      icon: Lightbulb,
      title: "Hybrid Learning",
      description: "Live classes, pre-recorded sessions, and one-on-one coaching, Group Learning",
      features: ["Hands-on experience", "Real-world applications", "Portfolio development"]
    },
    {
      icon: Users,
      title: "Hands on Projects",
      description: "Every child builds something real they can showcase",
      features: ["Team collaboration", "Peer mentoring", "Communication skills"]
    },
    {
      icon: Target,
      title: "Portfolio Building",
      description: "Students leave with work samples that prove their skills",
      features: ["Individual pacing", "Customized content", "Personal mentorship"]
    },
    {
      icon: Play,
      title: "Certification badges",
      description: " Recognized certificates to validate their skills and knowledge",
      features: ["Achievement badges", "Coding challenges", "Interactive games"]
    },
    {
      icon: Code,
      title: "Leadership and Competition",
      description: "Students connect with mentors and showcase skills in real challenges.",
      features: ["Current technologies", "Industry standards", "Professional practices"]
    },
    {
      icon: Rocket,
      title: "Parent Engagement",
      description: "Open days, progress reports, and active involvement in every child’s journey",
      features: ["Creative thinking", "Problem solving", "Entrepreneurship"]
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Our Learning Approach
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We believe in learning by doing. Our innovative approach combines 
            proven educational methodologies with cutting-edge technology to 
            create engaging and effective learning experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {approaches.map((approach, index) => (
            <Card key={index} className="shadow-card hover:shadow-elegant transition-all duration-300">
              <CardContent className="p-6">
                <approach.icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold text-primary mb-3">
                  {approach.title}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {approach.description}
                </p>
                <ul className="space-y-2">
                  {approach.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="text-sm text-muted-foreground flex items-start">
                      <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Learning Methodology */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-primary mb-8 text-center">
            Our Teaching Methodology
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-lg mb-2">Interactive Learning</h4>
                <p className="text-muted-foreground">
                  Our platform combines video lessons, interactive coding exercises, 
                  and live mentorship sessions to create an engaging learning environment.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold text-lg mb-2">Cultural Context</h4>
                <p className="text-muted-foreground">
                  All our content is designed with African contexts in mind, using 
                  examples and projects that are relevant to local communities and challenges.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold text-lg mb-2">Continuous Assessment</h4>
                <p className="text-muted-foreground">
                  Regular assessments and feedback help track progress and identify 
                  areas for improvement, ensuring every student reaches their potential.
                </p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-lg mb-2">Expert Instruction</h4>
                <p className="text-muted-foreground">
                  Learn from experienced professionals who bring real-world experience 
                  and industry insights to every lesson.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold text-lg mb-2">Community Support</h4>
                <p className="text-muted-foreground">
                  Join a vibrant community of learners, mentors, and professionals 
                  who support each other throughout the learning journey.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold text-lg mb-2">Future-Ready Skills</h4>
                <p className="text-muted-foreground">
                  Our curriculum evolves with technology trends, ensuring students 
                  learn skills that will be valuable in the future job market.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LearningApproach;