import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { 
  Award, 
  Shield, 
  Users, 
  MapPin,
  GraduationCap,
  Stethoscope,
  FileCheck,
  Clock,
  Heart,
  Building,
  CheckCircle,
  Star,
  Calendar,
  Phone,
  AlertTriangle,
  TrendingUp,
  UserCheck,
  BookOpen,
  ArrowUp
} from "lucide-react";

const AboutUs = () => {
  return (
    <AppLayout>
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="bg-gradient-hero text-white py-16 sm:py-20 md:py-20">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex flex-wrap justify-center gap-2 mb-6">
                <Badge variant="outline" className="bg-white/10 text-white border-white/20 text-xs sm:text-sm">
                  <Award className="w-3 h-3 mr-1" />
                  14+ Years Experience
                </Badge>
                <Badge variant="outline" className="bg-white/10 text-white border-white/20 text-xs sm:text-sm">
                  <Shield className="w-3 h-3 mr-1" />
                  Licensed & Credentialed
                </Badge>
                <Badge variant="outline" className="bg-white/10 text-white border-white/20 text-xs sm:text-sm">
                  <Users className="w-3 h-3 mr-1" />
                  Statewide Coverage
                </Badge>
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight">
                We Know Healthcare
                <br />
                <span className="text-primary-glow">Because We Serve In It</span>
              </h1>
              
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 md:mb-8 text-white/90 max-w-3xl mx-auto px-4">
                Physician-led clinical services built from 14+ years of hands-on experience 
                in nursing homes, assisted living, and post-acute care facilities across Florida.
              </p>

              <div className="flex flex-col gap-4 justify-center max-w-lg mx-auto px-4">
                <Button 
                  variant="assessment" 
                  size="default" 
                  className="bg-gradient-to-r from-amber-400 to-yellow-500 text-black hover:from-amber-500 hover:to-yellow-600 shadow-elevated text-xs sm:text-sm font-semibold h-12 px-4"
                  onClick={() => window.location.href = '/contact'}
                >
                  <div className="text-center leading-tight">
                    Schedule<br />Assessment
                  </div>
                  <UserCheck className="ml-2 h-3 w-3 sm:h-4 sm:w-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Values */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Our Mission & Core Values
                </h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  More than a provider—we are your clinical partner, compliance ally, 
                  and advocate for superior healthcare outcomes.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                <Card className="border-primary/20 bg-primary/5 shadow-trust hover-lift">
                  <CardHeader className="text-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-primary">Available</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-sm text-muted-foreground">
                      Ready for admissions, audits, wound care, weekend calls, 
                      and emergency consultations whenever your facility needs support.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-success/20 bg-success/5 shadow-trust hover-lift">
                  <CardHeader className="text-center">
                    <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Users className="w-6 h-6 text-success" />
                    </div>
                    <CardTitle className="text-success">Aligned</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-sm text-muted-foreground">
                      Working seamlessly with your nursing teams, MDS coordinators, 
                      and administrative staff to meet clinical and compliance goals.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-medical-blue/20 bg-medical-blue/5 shadow-trust hover-lift">
                  <CardHeader className="text-center">
                    <div className="w-12 h-12 bg-medical-blue/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Shield className="w-6 h-6 text-medical-blue" />
                    </div>
                    <CardTitle className="text-medical-blue">Accountable</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-sm text-muted-foreground">
                      Taking ownership of outcomes with measurable results, 
                      ensuring quality care delivery and successful survey performance.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Provider Credentials & Qualifications */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Provider Credentials & Qualifications
                </h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  Comprehensive credentialing transparency for healthcare administrator confidence
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Medical Director Qualifications */}
                <Card className="shadow-trust hover-lift">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Stethoscope className="w-5 h-5 text-primary mr-2" />
                      Medical Director Credentials
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <GraduationCap className="w-5 h-5 text-success mt-1" />
                        <div>
                          <p className="font-medium">Board Certifications</p>
                          <p className="text-sm text-muted-foreground">Internal Medicine, Geriatric Medicine</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Award className="w-5 h-5 text-success mt-1" />
                        <div>
                          <p className="font-medium">State Licensure</p>
                          <p className="text-sm text-muted-foreground">Active Florida medical license, DEA registration</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Calendar className="w-5 h-5 text-success mt-1" />
                        <div>
                          <p className="font-medium">Experience</p>
                          <p className="text-sm text-muted-foreground">14+ years in post-acute care settings</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <FileCheck className="w-5 h-5 text-success mt-1" />
                        <div>
                          <p className="font-medium">Specialized Training</p>
                          <p className="text-sm text-muted-foreground">Long-term care regulations, survey preparation</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Psychiatric Specialists */}
                <Card className="shadow-trust hover-lift">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Heart className="w-5 h-5 text-primary mr-2" />
                      Psychiatric Specialist Credentials
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <GraduationCap className="w-5 h-5 text-success mt-1" />
                        <div>
                          <p className="font-medium">Board Certifications</p>
                          <p className="text-sm text-muted-foreground">Psychiatry, Geriatric Psychiatry</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <BookOpen className="w-5 h-5 text-success mt-1" />
                        <div>
                          <p className="font-medium">GDR Expertise</p>
                          <p className="text-sm text-muted-foreground">Specialized training in gradual dose reduction protocols</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Shield className="w-5 h-5 text-success mt-1" />
                        <div>
                          <p className="font-medium">Compliance Focus</p>
                          <p className="text-sm text-muted-foreground">Expert in F758, F329 regulatory requirements</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Users className="w-5 h-5 text-success mt-1" />
                        <div>
                          <p className="font-medium">Facility Experience</p>
                          <p className="text-sm text-muted-foreground">SNF, ALF, and behavioral health units</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>


                {/* Performance Guarantees */}
                <Card className="shadow-trust hover-lift">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Star className="w-5 h-5 text-primary mr-2" />
                      Service Level Agreements
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <Clock className="w-5 h-5 text-success mt-1" />
                        <div>
                          <p className="font-medium">Response Times</p>
                          <p className="text-sm text-muted-foreground">Emergency: 2 hours, Routine: 24 hours</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <FileCheck className="w-5 h-5 text-success mt-1" />
                        <div>
                          <p className="font-medium">Documentation Standards</p>
                          <p className="text-sm text-muted-foreground">100% completion within 48 hours guaranteed</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Phone className="w-5 h-5 text-success mt-1" />
                        <div>
                          <p className="font-medium">Availability Guarantee</p>
                          <p className="text-sm text-muted-foreground">24/7 on-call coverage with backup protocols</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <TrendingUp className="w-5 h-5 text-success mt-1" />
                        <div>
                          <p className="font-medium">Performance Metrics</p>
                          <p className="text-sm text-muted-foreground">Monthly reporting with improvement tracking</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Origin Story & Experience */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Our Origin Story
                </h2>
                <p className="text-xl text-muted-foreground">
                  Born from real challenges, built on proven solutions
                </p>
              </div>

              <Card className="border-primary/20 bg-gradient-trust shadow-elevated">
                <CardContent className="p-8">
                  <div className="text-center mb-8">
                    <blockquote className="text-2xl font-semibold text-primary italic">
                      "Serion wasn't built in a boardroom. It was forged at the bedside, 
                      in the hallways, and at the nurses' station."
                    </blockquote>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-lg font-semibold mb-4 flex items-center">
                        <AlertTriangle className="w-5 h-5 text-destructive mr-2" />
                        Challenges We Witnessed
                      </h3>
                      <ul className="space-y-3">
                        <li className="flex items-start space-x-2">
                          <div className="w-2 h-2 bg-destructive rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm">Providers absent during critical surveys</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <div className="w-2 h-2 bg-destructive rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm">Missed follow-ups leading to costly citations</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <div className="w-2 h-2 bg-destructive rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm">Unreviewed labs creating liability risks</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <div className="w-2 h-2 bg-destructive rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm">Nurses burdened by incomplete orders</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <div className="w-2 h-2 bg-destructive rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm">Families seeking answers no one could provide</span>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-4 flex items-center">
                        <CheckCircle className="w-5 h-5 text-success mr-2" />
                        Solutions We Built
                      </h3>
                      <ul className="space-y-3">
                        <li className="flex items-start space-x-2">
                          <div className="w-2 h-2 bg-success rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm">Proactive clinical leadership presence</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <div className="w-2 h-2 bg-success rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm">Systematic follow-up and documentation</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <div className="w-2 h-2 bg-success rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm">Comprehensive lab review protocols</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <div className="w-2 h-2 bg-success rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm">Complete order sets and care coordination</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <div className="w-2 h-2 bg-success rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm">Transparent communication with all stakeholders</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <Separator className="my-8" />

                  <div className="text-center">
                    <p className="text-lg text-muted-foreground mb-4">
                      <strong>14+ years</strong> of hands-on experience serving elderly patients in nursing homes, 
                      assisted living facilities, and post-acute rehabilitation centers across Florida.
                    </p>
                    <p className="text-sm text-muted-foreground">
                      From staying late to fix documentation post-audits, to answering weekend calls 
                      and supporting nursing teams during crises—we built Serion Health to embed 
                      the relentless support and clinical excellence your facility deserves.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Geographic Coverage */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Statewide Coverage, Local Presence
                </h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  Comprehensive healthcare services across Florida with regional provider teams 
                  and centralized quality control for consistent, high-quality care.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="text-center shadow-trust hover-lift">
                  <CardContent className="p-6">
                    <MapPin className="w-8 h-8 text-primary mx-auto mb-3" />
                    <h3 className="font-semibold mb-2">North Florida</h3>
                    <p className="text-sm text-muted-foreground">Pensacola, Tallahassee, Jacksonville</p>
                  </CardContent>
                </Card>

                <Card className="text-center shadow-trust hover-lift">
                  <CardContent className="p-6">
                    <MapPin className="w-8 h-8 text-primary mx-auto mb-3" />
                    <h3 className="font-semibold mb-2">Central Florida</h3>
                    <p className="text-sm text-muted-foreground">Orlando, Tampa, Gainesville</p>
                  </CardContent>
                </Card>

                <Card className="text-center shadow-trust hover-lift">
                  <CardContent className="p-6">
                    <MapPin className="w-8 h-8 text-primary mx-auto mb-3" />
                    <h3 className="font-semibold mb-2">South Florida</h3>
                    <p className="text-sm text-muted-foreground">Miami, Fort Lauderdale, West Palm Beach</p>
                  </CardContent>
                </Card>

                <Card className="text-center shadow-trust hover-lift">
                  <CardContent className="p-6">
                    <Building className="w-8 h-8 text-primary mx-auto mb-3" />
                    <h3 className="font-semibold mb-2">Rural Communities</h3>
                    <p className="text-sm text-muted-foreground">Serving all counties and communities</p>
                  </CardContent>
                </Card>
              </div>

              <div className="text-center mt-12">
                <Card className="max-w-2xl mx-auto border-primary/20 bg-primary/5">
                  <CardContent className="p-6">
                    <blockquote className="text-lg font-semibold text-primary mb-4">
                      "You'll never hear 'we don't cover that area' from us. 
                      If you have residents, we have providers ready to serve."
                    </blockquote>
                    <Button variant="medical" className="shadow-elevated">
                      Contact Regional Coverage Team
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-4">
              Your Facility Deserves Better Coverage
            </h2>
            <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
              Experience the difference that physician-led, credentialed, and accountable 
              healthcare services can make for your facility and residents.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="assessment" size="lg" className="bg-white text-primary hover:bg-white/90">
                Schedule Facility Assessment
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

export default AboutUs;