import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Users, Globe } from "lucide-react";

const FutureRoadmap = () => {
  const roadmapItems = [
    {
      year: "2024",
      status: "current",
      title: "Foundation & Growth",
      goals: [
        "Reach 2,000 active students across 20 African countries",
        "Launch mobile learning app for offline access",
        "Establish partnerships with 50+ schools",
        "Introduce AI-powered personalized learning paths"
      ]
    },
    {
      year: "2025",
      status: "upcoming",
      title: "Expansion & Innovation",
      goals: [
        "Scale to 5,000 students across 30 countries",
        "Launch advanced AI and machine learning courses",
        "Establish physical learning centers in 5 major cities",
        "Partner with leading tech companies for internship programs"
      ]
    },
    {
      year: "2026",
      status: "planned",
      title: "Continental Leadership",
      goals: [
        "Become the #1 youth tech education platform in Africa",
        "Launch entrepreneurship and startup incubation programs",
        "Establish TODSchool Alumni network and job placement service",
        "Begin expansion to other developing regions"
      ]
    },
    {
      year: "2027+",
      status: "vision",
      title: "Global Impact",
      goals: [
        "Train 25,000+ young tech innovators annually",
        "Launch university-level degree programs",
        "Establish TODSchool research and development institute",
        "Create a global network of African tech talent"
      ]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "current": return "bg-primary text-primary-foreground";
      case "upcoming": return "bg-secondary text-secondary-foreground";
      case "planned": return "bg-accent text-accent-foreground";
      case "vision": return "bg-muted text-muted-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const stats = [
    { icon: Users, label: "Target Students by 2027", value: "25,000+" },
    { icon: Globe, label: "Countries to Reach", value: "40+" },
    { icon: MapPin, label: "Physical Centers", value: "15+" },
    { icon: Calendar, label: "Program Duration", value: "Continuous" }
  ];

  return (
    <section className="py-20 bg-gradient-accent">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Future Roadmap & Goals
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Our ambitious vision for the future of technology education in Africa. 
            We're committed to continuous growth, innovation, and impact.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="shadow-card text-center">
              <CardContent className="p-6">
                <stat.icon className="w-10 h-10 text-primary mx-auto mb-3" />
                <div className="text-2xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Roadmap Timeline */}
        <div className="space-y-8">
          {roadmapItems.map((item, index) => (
            <Card key={index} className="shadow-card hover:shadow-elegant transition-all duration-300">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-2xl text-primary">{item.title}</CardTitle>
                  <div className="flex items-center space-x-2">
                    <Badge className={getStatusColor(item.status)}>
                      {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                    </Badge>
                    <span className="text-xl font-bold text-primary">{item.year}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {item.goals.map((goal, goalIndex) => (
                    <div key={goalIndex} className="flex items-start">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-muted-foreground">{goal}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Vision Statement */}
        <div className="mt-16 text-center bg-gradient-primary p-8 rounded-lg shadow-elegant">
          <h3 className="text-2xl font-bold text-primary-foreground mb-4">
            Our Long-term Vision
          </h3>
          <p className="text-primary-foreground/90 text-lg max-w-3xl mx-auto">
            By 2030, TODSchool Africa will have transformed the technology education 
            landscape across Africa, creating a generation of innovators who will 
            drive the continent's digital transformation and solve global challenges 
            through technology and entrepreneurship.
          </p>
        </div>
      </div>
    </section>
  );
};

export default FutureRoadmap;