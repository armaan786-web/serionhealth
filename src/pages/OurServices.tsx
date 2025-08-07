import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Stethoscope, 
  Heart, 
  Shield, 
  Clock, 
  Award,
  Users,
  Building,
  Brain,
  Activity,
  FileCheck,
  Phone,
  Monitor,
  DollarSign,
  TrendingUp,
  CheckCircle,
  AlertTriangle,
  Calendar,
  UserCheck,
  Clipboard,
  Star,
  Target,
  Zap,
  BookOpen,
  ArrowUp
} from "lucide-react";

const OurServices = () => {
  const coreServices = [
    {
      icon: Stethoscope,
      title: "Medical Director Services",
      subtitle: "Physician-Led Facility Leadership",
      description: "Comprehensive medical oversight ensuring regulatory compliance and clinical excellence",
      features: [
        "Board-certified internal medicine physicians",
        "On-site leadership and IDT participation", 
        "Regulatory compliance oversight and audit preparation",
        "Quality assurance and performance monitoring",
        "Survey preparation and documentation review"
      ],
      metrics: {
        implementation: "2-4 weeks",
        responseTime: "24 hours",
        availability: "Monday-Friday + on-call",
        sla: "100% survey participation guarantee"
      },
      pricing: "Contact for facility-specific pricing",
      roi: "15-25% improvement in survey outcomes"
    },
    {
      icon: Activity,
      title: "Internal Medicine – Acute Care",
      subtitle: "Urgent Clinical Response",
      description: "Rapid acute care services preventing unnecessary hospitalizations and transfers",
      features: [
        "Prompt acute care assessments and interventions",
        "Emergency clinical consultation within 2 hours",
        "Comprehensive diagnostic evaluation and treatment",
        "Coordination with hospital systems and specialists",
        "Transfer prevention protocols and documentation"
      ],
      metrics: {
        implementation: "1-2 weeks", 
        responseTime: "2 hours emergency, 4 hours urgent",
        availability: "24/7 on-call coverage",
        sla: "37% average readmission reduction"
      },
      pricing: "Per-visit + monthly retainer model",
      roi: "25-40% reduction in hospital transfers"
    },
    {
      icon: Heart,
      title: "Psychiatry & GDR Oversight", 
      subtitle: "Behavioral Health Excellence",
      description: "Board-certified psychiatric care ensuring GDR compliance and behavioral health optimization",
      features: [
        "Board-certified geriatric psychiatrists",
        "Complete GDR protocol implementation and monitoring",
        "Psychotropic medication oversight and optimization",
        "Behavioral intervention planning and staff training",
        "F758/F329 compliance and documentation support"
      ],
      metrics: {
        implementation: "3-4 weeks",
        responseTime: "48 hours routine, 24 hours urgent",
        availability: "Weekly rounds + emergency consultation",
        sla: "Zero GDR citations guarantee"
      },
      pricing: "Monthly subscription per resident",
      roi: "100% elimination of psychiatric citations"
    },
    {
      icon: Shield,
      title: "Wound Care Program",
      subtitle: "Advanced Healing Protocols",
      description: "Specialized wound care management reducing healing times and preventing complications",
      features: [
        "Board-certified wound care specialists",
        "Advanced treatment protocols and technologies",
        "Infection prevention and control measures",
        "Outcome tracking and quality improvement",
        "Staff education and competency development"
      ],
      metrics: {
        implementation: "2-3 weeks",
        responseTime: "Weekly assessments, urgent as needed",
        availability: "Scheduled rounds + emergency consultation",
        sla: "20-30% faster healing times"
      },
      pricing: "Per-treatment + consultation fees",
      roi: "15-25% reduction in wound-related complications"
    },
    {
      icon: Users,
      title: "Geriatrics & Chronic Care",
      subtitle: "Comprehensive Elder Care",
      description: "Specialized geriatric care focusing on chronic disease management and quality of life",
      features: [
        "Geriatric medicine specialists",
        "Chronic Care Management (CCM) programs",
        "Annual Wellness Visits (AWVs) and Medicare optimization",
        "Preventive care protocols and health maintenance",
        "Family communication and care coordination"
      ],
      metrics: {
        implementation: "3-4 weeks",
        responseTime: "Scheduled visits + 48-hour consultation",
        availability: "Regular rounds + telephone consultation",
        sla: "Medicare reimbursement optimization"
      },
      pricing: "Monthly per-resident fee + Medicare billing",
      roi: "10-15% increase in Medicare revenue"
    },
    {
      icon: Clock,
      title: "Evening & Weekend Coverage",
      subtitle: "24/7 Clinical Support",
      description: "Reliable after-hours medical coverage preventing unnecessary transfers and ensuring continuity",
      features: [
        "Dedicated evening and weekend providers",
        "Emergency response and consultation services",
        "Comprehensive documentation and order management",
        "Transfer prevention protocols and family communication",
        "Seamless integration with weekday care teams"
      ],
      metrics: {
        implementation: "1 week",
        responseTime: "2 hours emergency, 4 hours routine",
        availability: "24/7/365 coverage guarantee",
        sla: "60% reduction in after-hours transfers"
      },
      pricing: "Monthly retainer + per-call fees",
      roi: "30-45% reduction in weekend/evening transfers"
    },
    {
      icon: Monitor,
      title: "Telehealth Coverage",
      subtitle: "Virtual Care Excellence",
      description: "Advanced telehealth services providing rapid access and care continuity",
      features: [
        "HIPAA-compliant telehealth platform integration",
        "Rapid virtual consultations and assessments",
        "Remote monitoring and follow-up protocols",
        "Staff support and clinical guidance",
        "EHR integration and documentation management"
      ],
      metrics: {
        implementation: "2-3 weeks",
        responseTime: "30 minutes virtual consultation",
        availability: "Extended hours + weekend coverage",
        sla: "90% satisfaction rate guarantee"
      },
      pricing: "Monthly platform fee + per-consultation",
      roi: "20-30% improvement in response times"
    }
  ];

  const facilityTypes = [
    {
      icon: Building,
      title: "Skilled Nursing Facilities (SNFs)",
      description: "Comprehensive medical oversight for short- and long-term residents",
      specialties: [
        "Short- and long-term medical management",
        "Medically complex resident care coordination", 
        "High-volume post-acute transition management",
        "Regulatory compliance and survey preparation",
        "Quality metrics improvement and reporting"
      ],
      outcomes: [
        "37% average readmission reduction",
        "2-star to 4-star CMS rating improvements",
        "100% documentation completion within 48 hours",
        "Zero GDR citations achievement"
      ]
    },
    {
      icon: Users,
      title: "Assisted Living Facilities (ALFs)",
      description: "Preventive care and chronic disease management for higher-functioning residents",
      specialties: [
        "Higher-functioning resident care optimization",
        "Chronic disease management and prevention",
        "Preventive care protocols (CCM, AWVs)",
        "Medicare reimbursement optimization",
        "Family communication and education"
      ],
      outcomes: [
        "15% improvement in health outcomes",
        "25% increase in Medicare revenue capture",
        "Enhanced resident satisfaction scores",
        "Reduced emergency department visits"
      ]
    },
    {
      icon: Brain,
      title: "Memory Care & Dementia Units",
      description: "Specialized care for residents with cognitive impairments and behavioral needs",
      specialties: [
        "Dementia and Alzheimer's specialized protocols",
        "Psychotropic medication oversight and optimization",
        "Behavioral intervention planning and staff training",
        "Family education and communication support",
        "Environmental modification recommendations"
      ],
      outcomes: [
        "40% reduction in behavioral incidents",
        "Improved staff confidence and morale",
        "100% medication compliance achievement",
        "Enhanced family satisfaction"
      ]
    },
    {
      icon: Heart,
      title: "Psychiatric & Behavioral Health",
      description: "Intensive psychiatric oversight and behavioral health management",
      specialties: [
        "Medication compliance monitoring and optimization",
        "Robust psychiatric documentation protocols",
        "Real-time psychiatric note integration",
        "Crisis intervention and de-escalation training",
        "Regulatory compliance for behavioral health units"
      ],
      outcomes: [
        "Zero psychiatric medication citations",
        "50% reduction in behavioral emergencies",
        "Improved staff safety and confidence",
        "Enhanced regulatory compliance scores"
      ]
    },
    {
      icon: TrendingUp,
      title: "Inpatient Rehab & Transitional Care",
      description: "Physician-directed rehabilitation and transitional care management",
      specialties: [
        "Physician-directed rehabilitation transitions",
        "H&P completion within 24-48 hours guaranteed",
        "Weekend discharge coordination and planning",
        "Recovery monitoring and outcome optimization",
        "Readmission prevention protocols"
      ],
      outcomes: [
        "25% improvement in discharge planning",
        "48-hour H&P turnaround guarantee",
        "30% reduction in readmissions",
        "Enhanced recovery outcomes"
      ]
    }
  ];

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
                  Comprehensive Service Portfolio
                </Badge>
                <Badge variant="outline" className="bg-white/10 text-white border-white/20 text-xs sm:text-sm">
                  <Shield className="w-3 h-3 mr-1" />
                  Proven Clinical Outcomes
                </Badge>
                <Badge variant="outline" className="bg-white/10 text-white border-white/20 text-xs sm:text-sm">
                  <Users className="w-3 h-3 mr-1" />
                  All Facility Types
                </Badge>
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight">
                Your Clinical, Compliance,
                <br />
                <span className="text-primary-glow">& Coverage Partner</span>
              </h1>
              
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 md:mb-8 text-white/90 max-w-3xl mx-auto px-4">
                Tailored healthcare services empowering nursing facilities with clinical expertise, 
                regulatory readiness, and seamless care delivery designed specifically for 
                administrators and Directors of Nursing.
              </p>

              <div className="flex flex-col gap-4 justify-center max-w-lg mx-auto px-4">
              <Button 
                variant="assessment" 
                size="default" 
                className="bg-gradient-to-r from-amber-400 to-yellow-500 text-black hover:from-amber-500 hover:to-yellow-600 shadow-elevated text-xs sm:text-sm backdrop-blur-sm font-semibold h-12 px-4"
                onClick={() => window.location.href = '/contact'}
              >
                <div className="text-center leading-tight">
                  Get Service<br />Assessment
                </div>
                <Clipboard className="ml-2 h-3 w-3 sm:h-4 sm:w-4" />
              </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Core Services */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Comprehensive Healthcare Services
                </h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  Detailed service specifications with implementation timelines, performance guarantees, 
                  and measurable outcomes for informed administrative decision-making.
                </p>
              </div>

              <div className="space-y-8">
                {coreServices.map((service, index) => (
                  <Card key={index} className="shadow-trust hover-lift">{/*existing hover:shadow-medical transition-all duration-300 replaced with hover-lift*/}
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                            <service.icon className="w-6 h-6 text-primary" />
                          </div>
                          <div>
                            <CardTitle className="text-xl mb-1 text-primary font-bold">
                              {service.title}
                            </CardTitle>
                            <p className="text-sm font-medium text-muted-foreground mb-2">{service.subtitle}</p>
                            <p className="text-sm text-muted-foreground">{service.description}</p>
                          </div>
                        </div>
                      <Button variant="outline" size="sm" onClick={() => window.location.href = '/contact'}>
                        Add Service
                      </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Tabs defaultValue="features" className="w-full">
                        <TabsList className="grid w-full grid-cols-3">
                          <TabsTrigger value="features">Features</TabsTrigger>
                          <TabsTrigger value="metrics">SLA & Metrics</TabsTrigger>
                          <TabsTrigger value="roi">Outcomes</TabsTrigger>
                        </TabsList>
                        
                        <TabsContent value="features" className="mt-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {service.features.map((feature, idx) => (
                              <div key={idx} className="flex items-start space-x-2">
                                <CheckCircle className="w-4 h-4 text-success mt-1 flex-shrink-0" />
                                <span className="text-sm">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </TabsContent>
                        
                        <TabsContent value="metrics" className="mt-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div className="text-center p-4 bg-primary/5 rounded-lg">
                              <Clock className="w-6 h-6 text-primary mx-auto mb-2" />
                              <p className="text-sm font-medium">Implementation</p>
                              <p className="text-xs text-muted-foreground">{service.metrics.implementation}</p>
                            </div>
                            <div className="text-center p-4 bg-success/5 rounded-lg">
                              <Zap className="w-6 h-6 text-success mx-auto mb-2" />
                              <p className="text-sm font-medium">Response Time</p>
                              <p className="text-xs text-muted-foreground">{service.metrics.responseTime}</p>
                            </div>
                            <div className="text-center p-4 bg-medical-blue/5 rounded-lg">
                              <Phone className="w-6 h-6 text-medical-blue mx-auto mb-2" />
                              <p className="text-sm font-medium">Availability</p>
                              <p className="text-xs text-muted-foreground">{service.metrics.availability}</p>
                            </div>
                            <div className="text-center p-4 bg-warning/5 rounded-lg">
                              <Target className="w-6 h-6 text-warning mx-auto mb-2" />
                              <p className="text-sm font-medium">SLA Guarantee</p>
                              <p className="text-xs text-muted-foreground">{service.metrics.sla}</p>
                            </div>
                          </div>
                        </TabsContent>
                        
                        
                         <TabsContent value="roi" className="mt-6">
                           <div className="text-center p-6 bg-success/5 rounded-lg">
                             <TrendingUp className="w-8 h-8 text-success mx-auto mb-3" />
                             <p className="font-medium mb-2">Expected ROI</p>
                             <p className="text-sm text-muted-foreground mb-4">{service.roi}</p>
                           </div>
                         </TabsContent>
                      </Tabs>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Facility Types */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Facilities We Serve
                </h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  Your clinical backstop in every setting - specialized expertise for each facility type 
                  with documented outcomes and performance guarantees.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {facilityTypes.map((facility, index) => (
                  <Card key={index} className="shadow-trust hover-lift">
                    <CardHeader>
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <facility.icon className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-lg text-primary mb-2">{facility.title}</CardTitle>
                          <p className="text-sm text-muted-foreground">{facility.description}</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Tabs defaultValue="specialties" className="w-full">
                        <TabsList className="grid w-full grid-cols-2">
                          <TabsTrigger value="specialties">Our Specialties</TabsTrigger>
                          <TabsTrigger value="outcomes">Proven Outcomes</TabsTrigger>
                        </TabsList>
                        
                        <TabsContent value="specialties" className="mt-4">
                          <div className="space-y-3">
                            {facility.specialties.map((specialty, idx) => (
                              <div key={idx} className="flex items-start space-x-2">
                                <CheckCircle className="w-4 h-4 text-success mt-1 flex-shrink-0" />
                                <span className="text-sm">{specialty}</span>
                              </div>
                            ))}
                          </div>
                        </TabsContent>
                        
                        <TabsContent value="outcomes" className="mt-4">
                          <div className="space-y-3">
                            {facility.outcomes.map((outcome, idx) => (
                              <div key={idx} className="flex items-start space-x-2">
                                <Star className="w-4 h-4 text-warning mt-1 flex-shrink-0" />
                                <span className="text-sm font-medium">{outcome}</span>
                              </div>
                            ))}
                          </div>
                        </TabsContent>
                      </Tabs>
                      
                      <div className="mt-6 pt-4 border-t">
                        <Button variant="outline" size="sm" className="w-full">
                          View {facility.title} Case Studies
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Service Differentiation */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  What Makes Serion Unique
                </h2>
                <p className="text-xl text-muted-foreground">
                  Specialized approaches tailored to each facility type with measurable outcomes
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <Card className="border-primary/20 bg-primary/5 shadow-trust hover-lift">
                  <CardHeader>
                    <CardTitle className="text-primary flex items-center">
                      <Building className="w-5 h-5 mr-2" />
                      In SNFs
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      We round consistently, participate in care planning, and proactively audit 
                      documentation for survey readiness with proven 2★ to 4★ rating improvements.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-success/20 bg-success/5 shadow-trust hover-lift">
                  <CardHeader>
                    <CardTitle className="text-success flex items-center">
                      <Users className="w-5 h-5 mr-2" />
                      In ALFs
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      We bring provider presence and provide touchpoints that boost outcomes 
                      and unlock Medicare billing opportunities with 15% revenue increases.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-medical-blue/20 bg-medical-blue/5 shadow-trust hover-lift">
                  <CardHeader>
                    <CardTitle className="text-medical-blue flex items-center">
                      <Brain className="w-5 h-5 mr-2" />
                      In Memory Care
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Our psych team reduces behaviors by 40%, improves staff morale, 
                      and maintains 100% medication compliance with zero citations.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-warning/20 bg-warning/5 shadow-trust hover-lift">
                  <CardHeader>
                    <CardTitle className="text-warning flex items-center">
                      <Heart className="w-5 h-5 mr-2" />
                      In Behavioral Units
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      We ensure real-time psychiatric integration with your care team and 
                      comprehensive survey prep with zero psychiatric citations guarantee.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-accent/20 bg-accent/5 shadow-trust hover-lift">
                  <CardHeader>
                    <CardTitle className="text-accent flex items-center">
                      <TrendingUp className="w-5 h-5 mr-2" />
                      In Rehab Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      We monitor recovery and prevent readmission with 25% improvement in discharge 
                      planning and 48-hour H&P turnaround guarantee.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-destructive/20 bg-destructive/5 shadow-trust hover-lift">
                  <CardHeader>
                    <CardTitle className="text-destructive flex items-center">
                      <BookOpen className="w-5 h-5 mr-2" />
                      All Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Comprehensive documentation, reliable coverage, proactive communication, 
                      and measurable outcomes with performance guarantees and SLAs.
                    </p>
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
              Transform Your Facility with Proven Healthcare Services
            </h2>
            <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
              Take the first step toward improved outcomes, regulatory compliance, 
              and operational excellence with our comprehensive service portfolio.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
               <Button variant="assessment" size="lg" className="bg-white text-primary hover:bg-white/90" onClick={() => window.location.href = '/contact'}>
                 GET SERVICE ASSESSMENT
               </Button>
            </div>
            <div className="mt-8 flex justify-center gap-8 text-sm">
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-2" />
                Custom service packages
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-2" />
                Performance guarantees
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-2" />
                Rapid implementation
              </div>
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

export default OurServices;