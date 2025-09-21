import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden my-4">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-hero/80 animate-glow-pulse"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto animate-fade-in">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 animate-slide-up">
          RAISING THE NEXT-GEN 
            <span className="block text-secondary-light animate-float">TECH BOSS</span>
          </h1>
          
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto animate-fade-in delay-200">
          At TodSchool Africa, we are on a mission to raise the
          Next-Gen Tech Bosses. We are not just another edtech
          startup, we are a movement, an online tech school
          organization that empowers children and young people
          across Africa to become creators, innovators, and
          leaders in technology.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in delay-300">
            <Button variant="secondary" size="lg" className="text-lg px-8 hover:animate-glow-pulse">
              Start Learning Today <ArrowRight className="ml-2" size={20} />
            </Button>
            <Button variant="ghost" size="lg" className="text-primary-foreground hover:bg-secondary-light/20 hover:text-secondary-light transition-all duration-300">
              <Play className="mr-2" size={20} />
              Watch Our Story
            </Button>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 text-primary-foreground animate-fade-in delay-500">
            <div className="hover:scale-105 transition-transform duration-300 cursor-pointer">
              <div className="text-3xl font-bold text-secondary-light">1000+</div>
              <div className="text-sm opacity-90">Students Enrolled</div>
            </div>
            <div className="hover:scale-105 transition-transform duration-300 cursor-pointer">
              <div className="text-3xl font-bold text-secondary-light">15+</div>
              <div className="text-sm opacity-90">Countries Reached</div>
            </div>
            <div className="hover:scale-105 transition-transform duration-300 cursor-pointer">
              <div className="text-3xl font-bold text-secondary-light">50+</div>
              <div className="text-sm opacity-90">Expert Instructors</div>
            </div>
            <div className="hover:scale-105 transition-transform duration-300 cursor-pointer">
              <div className="text-3xl font-bold text-secondary-light">95%</div>
              <div className="text-sm opacity-90">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;