import { AppLayout } from "@/components/layout/AppLayout";
import { SerionHeroSection } from "@/components/dashboard/SerionHeroSection";
import { ProblemSolutionSection } from "@/components/dashboard/ProblemSolutionSection";
import { MetricsCard } from "@/components/dashboard/MetricsCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  Award, 
  Clock, 
  Users, 
  FileCheck, 
  Heart,
  ArrowRight,
  CheckCircle,
  ArrowUp
} from "lucide-react";

const Index = () => {
  return (
    <AppLayout>
      <div className="min-h-screen">
        <SerionHeroSection />
        
        {/* Key Metrics Section */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Proven Results from Real Facility Partnerships
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Measurable outcomes that matter to healthcare administrators and facility leadership
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricsCard
                title="Readmission Reduction"
                value="37%"
                change="in 90 days"
                description="From 24% to 9% within 8 months"
                icon={TrendingUp}
                trend="up"
                variant="success"
              />
              <MetricsCard
                title="CMS Rating Improvement"
                value="2★ to 4★"
                change="8 months"
                description="Comprehensive quality transformation"
                icon={Award}
                trend="up"
                variant="primary"
              />
              <MetricsCard
                title="Documentation Completion"
                value="100%"
                change="within 48hrs"
                description="Survey-ready records maintained"
                icon={FileCheck}
                trend="up"
                variant="success"
              />
              <MetricsCard
                title="Call Reduction"
                value="60%"
                change="in 90 days"
                description="Proactive care management"
                icon={Clock}
                trend="up"
                variant="primary"
              />
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Comprehensive Healthcare Services
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Specialized medical oversight designed for post-acute care excellence
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              <Card className="shadow-trust hover:shadow-medical transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                      <Heart className="w-5 h-5 text-accent" />
                    </div>
                    <CardTitle className="text-base font-semibold text-primary">Acute Care Services</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4">
                    Rapid acute care assessments preventing unnecessary hospitalizations.
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center">
                      <CheckCircle className="w-3 h-3 text-success mr-2" />
                      Emergency clinical consultation
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-3 h-3 text-success mr-2" />
                      Transfer prevention protocols
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="shadow-trust hover:shadow-medical transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                      <FileCheck className="w-5 h-5 text-accent" />
                    </div>
                    <CardTitle className="text-base font-semibold text-primary">Medicare Compliance Visits</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4">
                    Complete Medicare compliance and regulatory oversight.
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center">
                      <CheckCircle className="w-3 h-3 text-success mr-2" />
                      Documentation completion
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-3 h-3 text-success mr-2" />
                      Survey preparation
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="shadow-trust hover:shadow-medical transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                      <Award className="w-5 h-5 text-accent" />
                    </div>
                    <CardTitle className="text-base font-semibold text-primary">Wound Care</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4">
                    Advanced wound care protocols reducing healing times.
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center">
                      <CheckCircle className="w-3 h-3 text-success mr-2" />
                      Specialized treatment plans
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-3 h-3 text-success mr-2" />
                      Infection prevention
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="shadow-trust hover:shadow-medical transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-medical-blue/10 rounded-lg flex items-center justify-center">
                      <Users className="w-5 h-5 text-medical-blue" />
                    </div>
                    <CardTitle className="text-base font-semibold text-primary">Psychiatry</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4">
                    Board-certified psychiatric oversight and GDR compliance.
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center">
                      <CheckCircle className="w-3 h-3 text-success mr-2" />
                      GDR documentation
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-3 h-3 text-success mr-2" />
                      Medication oversight
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="shadow-trust hover:shadow-medical transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                      <Clock className="w-5 h-5 text-accent" />
                    </div>
                    <CardTitle className="text-base font-semibold text-primary">Chronic Care Management (CCM)</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4">
                    Comprehensive chronic disease management programs.
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center">
                      <CheckCircle className="w-3 h-3 text-success mr-2" />
                      Monthly provider contact
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-3 h-3 text-success mr-2" />
                      Care coordination
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="shadow-trust hover:shadow-medical transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-success" />
                    </div>
                    <CardTitle className="text-base font-semibold text-primary">Annual Wellness Visits (AWV)</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4">
                    Medicare-compliant wellness visits and health screenings.
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center">
                      <CheckCircle className="w-3 h-3 text-success mr-2" />
                      Health risk assessments
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-3 h-3 text-success mr-2" />
                      Preventive care protocols
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="shadow-trust hover:shadow-medical transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <CardTitle className="text-base font-semibold text-primary">24/7 Coverage</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4">
                    Reliable evening and weekend medical coverage.
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center">
                      <CheckCircle className="w-3 h-3 text-success mr-2" />
                      Emergency response
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-3 h-3 text-success mr-2" />
                      Transfer prevention
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="shadow-trust hover:shadow-medical transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-medical-blue/10 rounded-lg flex items-center justify-center">
                      <Users className="w-5 h-5 text-medical-blue" />
                    </div>
                    <CardTitle className="text-base font-semibold text-primary">Telemedicine</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4">
                    Advanced telehealth services for rapid consultation.
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center">
                      <CheckCircle className="w-3 h-3 text-success mr-2" />
                      Virtual consultations
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-3 h-3 text-success mr-2" />
                      Remote monitoring
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="text-center mt-12">
              <Button variant="outline" size="default" className="bg-gradient-to-r from-amber-200 to-yellow-300 text-black hover:from-amber-300 hover:to-yellow-400 shadow-elevated font-semibold border-amber-200 text-xs sm:text-sm h-12 px-4" onClick={() => window.location.href = '/contact'}>
                <div className="text-center leading-tight">
                  Get Free<br />Assessment
                </div>
                <ArrowRight className="ml-2 h-3 w-3 sm:h-4 sm:w-4" />
              </Button>
            </div>
          </div>
        </section>


        {/* Scroll to Top Button */}
        <Button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 rounded-full w-12 h-12 z-50"
          size="icon"
          variant="floating"
        >
          <ArrowUp className="w-5 h-5" />
        </Button>
      </div>
    </AppLayout>
  );
};

export default Index;
