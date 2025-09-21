import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Linkedin, Twitter, Mail } from "lucide-react";

const ManagementTeam = () => {
  const team = [
    {
      name: "Dr. Amina Kone",
      role: "Chief Executive Officer",
      education: "PhD Computer Science, MIT",
      experience: "15+ years in EdTech",
      bio: "Former Google Africa lead with a passion for democratizing technology education. Amina has led multiple successful EdTech initiatives across Africa.",
      specialties: ["EdTech Strategy", "Pan-African Expansion", "Technology Leadership"],
      social: {
        linkedin: "#",
        twitter: "#",
        email: "amina@todschool.africa"
      }
    },
    {
      name: "Prof. Kwame Asante",
      role: "Chief Academic Officer",
      education: "MSc Education, University of Cambridge",
      experience: "20+ years in Education",
      bio: "Renowned educator and curriculum designer with extensive experience in African educational systems. Leading expert in age-appropriate technology education.",
      specialties: ["Curriculum Design", "Educational Psychology", "Youth Development"],
      social: {
        linkedin: "#",
        twitter: "#",
        email: "kwame@todschool.africa"
      }
    },
    {
      name: "Sarah Okafor",
      role: "Chief Technology Officer",
      education: "BSc Computer Engineering, University of Lagos",
      experience: "12+ years in Software Development",
      bio: "Former senior engineer at Microsoft with expertise in building scalable educational platforms. Passionate about creating technology solutions for Africa.",
      specialties: ["Platform Architecture", "Mobile Development", "Cloud Infrastructure"],
      social: {
        linkedin: "#",
        twitter: "#",
        email: "sarah@todschool.africa"
      }
    },
    {
      name: "David Mwangi",
      role: "Chief Partnership Officer",
      education: "MBA, INSEAD",
      experience: "18+ years in Business Development",
      bio: "Experienced business leader with a track record of building strategic partnerships across Africa. Former partnership director at major tech companies.",
      specialties: ["Strategic Partnerships", "Business Development", "Market Expansion"],
      social: {
        linkedin: "#",
        twitter: "#",
        email: "david@todschool.africa"
      }
    },
    {
      name: "Dr. Fatima Al-Rashid",
      role: "Chief Innovation Officer",
      education: "PhD AI/ML, Stanford University",
      experience: "10+ years in AI Research",
      bio: "Leading AI researcher focused on educational applications. Expert in developing AI-powered personalized learning systems for diverse learners.",
      specialties: ["Artificial Intelligence", "Machine Learning", "Educational Innovation"],
      social: {
        linkedin: "#",
        twitter: "#",
        email: "fatima@todschool.africa"
      }
    },
    {
      name: "Michael Banda",
      role: "Chief Operating Officer",
      education: "MBA Operations, Wharton School",
      experience: "16+ years in Operations",
      bio: "Operations expert with extensive experience scaling technology companies across emerging markets. Former COO at multiple successful African startups.",
      specialties: ["Operations Management", "Process Optimization", "Team Leadership"],
      social: {
        linkedin: "#",
        twitter: "#",
        email: "michael@todschool.africa"
      }
    }
  ];

  return (
    <section id="team" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Management Team
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Meet the experienced leaders driving TODSchool Africa's mission to 
            transform technology education across the continent.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <Card key={index} className="shadow-card hover:shadow-elegant transition-all duration-300">
              <CardContent className="p-6">
                {/* Header */}
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary-foreground">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-1">{member.name}</h3>
                  <p className="text-secondary font-semibold mb-2">{member.role}</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    <Badge variant="outline" className="text-xs">{member.education}</Badge>
                    <Badge variant="outline" className="text-xs">{member.experience}</Badge>
                  </div>
                </div>

                {/* Bio */}
                <p className="text-sm text-muted-foreground mb-4">{member.bio}</p>

                {/* Specialties */}
                <div className="mb-4">
                  <h4 className="font-semibold text-sm mb-2">Specialties:</h4>
                  <div className="flex flex-wrap gap-1">
                    {member.specialties.map((specialty, specialtyIndex) => (
                      <Badge key={specialtyIndex} variant="secondary" className="text-xs">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Social Links */}
                <div className="flex justify-center space-x-4 pt-4 border-t border-border">
                  <a 
                    href={member.social.linkedin} 
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label={`${member.name}'s LinkedIn`}
                  >
                    <Linkedin size={18} />
                  </a>
                  <a 
                    href={member.social.twitter} 
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label={`${member.name}'s Twitter`}
                  >
                    <Twitter size={18} />
                  </a>
                  <a 
                    href={`mailto:${member.social.email}`} 
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label={`Email ${member.name}`}
                  >
                    <Mail size={18} />
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ManagementTeam;