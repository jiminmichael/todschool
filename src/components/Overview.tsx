import { Card, CardContent } from "@/components/ui/card";
import { Globe, Users, Target, Zap } from "lucide-react";

const Overview = () => {
  return (
    <section id="overview" className="py-20 bg-gradient-accent animate-fade-in">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            About TODSchool Africa
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We are a pioneering edtech startup dedicated to democratizing technology education 
            across Africa, empowering young minds to become the digital leaders of tomorrow.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Card className="shadow-card hover:shadow-glow transition-all duration-300 transform hover:-translate-y-2 animate-slide-up">
            <CardContent className="p-6 text-center bg-gradient-card">
              <Globe className="w-12 h-12 text-primary mx-auto mb-4 animate-float" />
              <h3 className="font-semibold mb-2">Pan-African Reach</h3>
              <p className="text-sm text-muted-foreground">
                Connecting young learners across the African continent
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-card hover:shadow-glow transition-all duration-300 transform hover:-translate-y-2 animate-slide-up delay-100">
            <CardContent className="p-6 text-center bg-gradient-card">
              <Users className="w-12 h-12 text-secondary mx-auto mb-4 animate-float delay-150" />
              <h3 className="font-semibold mb-2 text-secondary">Expert Community</h3>
              <p className="text-sm text-muted-foreground">
                Learn from industry professionals and experienced educators
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-card hover:shadow-glow transition-all duration-300 transform hover:-translate-y-2 animate-slide-up delay-200">
            <CardContent className="p-6 text-center bg-gradient-card">
              <Target className="w-12 h-12 text-primary mx-auto mb-4 animate-float delay-300" />
              <h3 className="font-semibold mb-2">Age-Appropriate</h3>
              <p className="text-sm text-muted-foreground">
                Tailored programs for different age groups and skill levels
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-card hover:shadow-glow transition-all duration-300 transform hover:-translate-y-2 animate-slide-up delay-300">
            <CardContent className="p-6 text-center bg-gradient-card">
              <Zap className="w-12 h-12 text-secondary mx-auto mb-4 animate-float delay-450" />
              <h3 className="font-semibold mb-2 text-secondary">Innovation Focus</h3>
              <p className="text-sm text-muted-foreground">
                Cutting-edge curriculum that evolves with technology
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Our Story */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-primary mb-6 text-center">Our Story</h3>
          <div className="prose prose-lg max-w-none text-center">
            <p className="text-muted-foreground mb-4">
            TodSchool Africa was born out of a burning passion to
            shape the future of education and technology in Africa.
            We saw a reality while the world is advancing rapidly with
            technology, many African children and young people are
            left behind, not because they lack talent, but because they
            lack access, guidance, and the right opportunities
            </p>
            <p className="text-muted-foreground">
              As educators, innovators, and visionaries, we asked ourselves
              a simple question: 
              What if we could raise the next generation of African tech
              leaders, creators, and entrepreneurs right from childhood?
              This question sparked the birth of TodSchool Africa. 
              We are just at the beginning of our journey, but our vision is
              clear: to build a world class edutech institution that
              empowers children, teens, and young adults with the skills,
              mindset, and confidence to thrive in a digital first world.
              We are not in a rush; we are building carefully and
              deliberately, laying a strong foundation that will stand the
              test of time. We believe in partnership between parents,
              educators, organizations, and governments to secure a
              brighter future for our children.
              Though our story has just begun, it carries the weight of a
              bold mission: to raise the Next-Gen Tech Bosses who will not
              only use technology but create it, own it, and use it to
              transform Africa and the world.
              TodSchool Africa is more than an edutech startup, it is a
              movement. And this is just the beginning of our story
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Overview;