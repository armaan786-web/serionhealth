import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Building,
  Users,
  Brain,
  Heart,
  TrendingUp,
  MapPin,
  Shield,
  Clock,
  Award,
  FileCheck,
  DollarSign,
  CheckCircle,
  Target,
  Stethoscope,
  Activity,
  AlertTriangle,
  Star,
  Phone,
  Calendar,
  BarChart3,
  UserCheck,
  Clipboard,
  BookOpen,
  Settings,
  ArrowUp
} from "lucide-react";

const FacilitiesWeServe = () => {
  const facilityTypes = [
    {
      icon: Building,
      title: "Skilled Nursing Facilities (SNFs)",
      subtitle: "Comprehensive Medical Oversight for Complex Care",
      description: "Expert physician-led services for short- and long-term residents with complex medical needs and post-acute transitions",
      bedRange: "40-300 beds",
      avgImplementation: "3-4 weeks",
      keyMetrics: {
        readmissionReduction: "37%",
        starRating: "2★ to 4★",
        docCompletion: "100% <48hrs",
        surveySuccess: "95% pass rate"
      },
      clinicalFocus: [
        "Complex medical management and chronic disease oversight",
        "Post-acute transition coordination and discharge planning", 
        "Wound care management and infection prevention protocols",
        "Medication reconciliation and polypharmacy management",
        "Regulatory compliance and survey preparation support"
      ],
      operationalSupport: [
        "IDT meeting participation and care plan development",
        "Quality assurance audits and documentation review",
        "Staff education and competency development programs",
        "Family communication and care coordination",
        "Emergency response and acute care management"
      ],
      complianceGuarantees: [
        "100% documentation completion within 48 hours",
        "Zero medication-related citations guarantee",
        "Survey participation and preparation support",
        "Regulatory update training and implementation",
        "Risk management and incident prevention protocols"
      ],
      technology: [
        "EHR integration with major systems like PointClickCare",
        "Real-time documentation and order management",
        "Clinical decision support and alert systems",
        "Telemedicine platform integration for remote consultations",
        "Quality metrics dashboard and reporting tools"
      ]
    },
    {
      icon: Users,
      title: "Assisted Living Facilities (ALFs)",
      subtitle: "Preventive Care & Chronic Disease Management",
      description: "Specialized healthcare services for higher-functioning residents focusing on wellness, prevention, and Medicare optimization",
      bedRange: "20-200 beds",
      avgImplementation: "2-3 weeks",
      keyMetrics: {
        medicareRevenue: "+15%",
        healthOutcomes: "+20%",
        satisfactionScore: "95%",
        preventableCare: "30% reduction"
      },
      clinicalFocus: [
        "Chronic Care Management (CCM) program implementation",
        "Annual Wellness Visits (AWVs) and Medicare optimization",
        "Preventive care protocols and health screenings",
        "Medication management and optimization reviews",
        "Health maintenance and wellness program coordination"
      ],
      operationalSupport: [
        "On-site provider presence and resident touchpoints",
        "Care coordination with primary care physicians",
        "Health education and wellness program development",
        "Emergency consultation and acute care management",
        "Family communication and care plan discussions"
      ],
      complianceGuarantees: [
        "Medicare billing compliance and optimization",
        "Regulatory compliance for assisted living standards",
        "Documentation support for care plan requirements",
        "Staff training on medication administration protocols",
        "Quality assurance and performance monitoring"
      ],
      technology: [
        "Care coordination platforms and communication tools",
        "Medicare billing and documentation systems",
        "Resident health tracking and monitoring applications",
        "Telehealth capabilities for routine consultations",
        "Family communication portals and updates"
      ]
    },
    {
      icon: Brain,
      title: "Memory Care & Dementia Units",
      subtitle: "Specialized Cognitive & Behavioral Health Care",
      description: "Expert psychiatric and medical oversight for residents with dementia, Alzheimer's, and behavioral health needs",
      bedRange: "12-80 beds",
      avgImplementation: "3-4 weeks",
      keyMetrics: {
        behavioralReduction: "40%",
        medicationCompliance: "100%",
        staffSatisfaction: "+35%",
        familySatisfaction: "92%"
      },
      clinicalFocus: [
        "Dementia and Alzheimer's specialized care protocols",
        "Psychotropic medication oversight and GDR compliance",
        "Behavioral intervention planning and implementation",
        "Cognitive assessment and care plan development",
        "Non-pharmacological intervention strategies"
      ],
      operationalSupport: [
        "Staff training on dementia care and behavior management",
        "Family education and support group facilitation",
        "Environmental modification recommendations",
        "Crisis intervention and de-escalation protocols",
        "Care team coordination and communication strategies"
      ],
      complianceGuarantees: [
        "Zero GDR-related citations guarantee",
        "100% psychotropic medication compliance",
        "Behavioral documentation completeness assurance",
        "F758/F329 regulatory compliance support",
        "Person-centered care plan compliance"
      ],
      technology: [
        "Behavioral tracking and monitoring systems",
        "Psychotropic medication management platforms",
        "Staff communication and alert systems",
        "Family communication and update portals",
        "Environmental monitoring and safety systems"
      ]
    },
    {
      icon: Heart,
      title: "Psychiatric & Behavioral Health Units",
      subtitle: "Intensive Psychiatric Care & Documentation",
      description: "Board-certified psychiatric oversight ensuring medication compliance and comprehensive behavioral health management",
      bedRange: "16-60 beds",
      avgImplementation: "4-5 weeks",
      keyMetrics: {
        psychiatricCitations: "0",
        medicationCompliance: "100%",
        emergencyReduction: "50%",
        staffSafety: "+45%"
      },
      clinicalFocus: [
        "Intensive psychiatric medication management and monitoring",
        "Crisis intervention and emergency psychiatric consultation",
        "Behavioral health assessment and treatment planning",
        "Dual diagnosis treatment and coordination",
        "Psychosocial rehabilitation and therapeutic programming"
      ],
      operationalSupport: [
        "Real-time psychiatric consultation and documentation",
        "Staff training on psychiatric emergencies and de-escalation",
        "Regulatory compliance for behavioral health standards",
        "Quality assurance and peer review programs",
        "Family engagement and education initiatives"
      ],
      complianceGuarantees: [
        "Zero psychiatric medication citations",
        "100% regulatory compliance for behavioral health units",
        "Real-time psychiatric note integration and documentation",
        "Crisis intervention protocol compliance",
        "Therapeutic programming compliance and oversight"
      ],
      technology: [
        "Psychiatric documentation and assessment tools",
        "Crisis alert and communication systems",
        "Medication management and monitoring platforms",
        "Therapeutic programming and outcome tracking",
        "Staff safety and emergency response systems"
      ]
    },
    {
      icon: TrendingUp,
      title: "Inpatient Rehab & Transitional Care",
      subtitle: "Physician-Directed Recovery & Transition Management",
      description: "Comprehensive medical oversight for rehabilitation patients with rapid H&P completion and discharge coordination",
      bedRange: "25-120 beds",
      avgImplementation: "2-3 weeks",
      keyMetrics: {
        hpTurnaround: "<48 hours",
        readmissionReduction: "30%",
        dischargePlanning: "+25%",
        lengthOfStay: "Optimized"
      },
      clinicalFocus: [
        "Physician-directed rehabilitation and recovery monitoring",
        "Rapid H&P completion and medical clearance protocols",
        "Discharge planning and transition coordination",
        "Readmission prevention and follow-up care",
        "Complex medical management during rehabilitation"
      ],
      operationalSupport: [
        "Weekend discharge coordination and planning",
        "Interdisciplinary team participation and care planning",
        "Insurance authorization and documentation support",
        "Family education and discharge preparation",
        "Post-discharge follow-up and care coordination"
      ],
      complianceGuarantees: [
        "H&P completion within 24-48 hours guaranteed",
        "Regulatory compliance for rehabilitation standards",
        "Discharge planning documentation completeness",
        "Quality metrics improvement and reporting",
        "Medicare compliance and billing optimization"
      ],
      technology: [
        "Rehabilitation documentation and tracking systems",
        "Discharge planning and coordination platforms",
        "Insurance authorization and approval systems",
        "Family communication and education portals",
        "Outcome tracking and quality metrics dashboards"
      ]
    }
  ];

  const geographicCoverage = [
    {
      region: "North Florida",
      cities: ["Pensacola", "Tallahassee", "Jacksonville", "Gainesville"],
      facilitiesServed: "45+",
      responseTime: "2-4 hours",
      icon: MapPin
    },
    {
      region: "Central Florida", 
      cities: ["Orlando", "Tampa", "Lakeland", "Ocala"],
      facilitiesServed: "60+",
      responseTime: "2-4 hours",
      icon: MapPin
    },
    {
      region: "South Florida",
      cities: ["Miami", "Fort Lauderdale", "West Palm Beach", "Naples"],
      facilitiesServed: "55+", 
      responseTime: "2-4 hours",
      icon: MapPin
    },
    {
      region: "Rural Communities",
      cities: ["All Florida counties", "Remote locations", "Specialized facilities"],
      facilitiesServed: "25+",
      responseTime: "4-6 hours",
      icon: Building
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
                  <Building className="w-3 h-3 mr-1" />
                  All Facility Types
                </Badge>
                <Badge variant="outline" className="bg-white/10 text-white border-white/20 text-xs sm:text-sm">
                  <MapPin className="w-3 h-3 mr-1" />
                  Statewide Coverage
                </Badge>
                <Badge variant="outline" className="bg-white/10 text-white border-white/20 text-xs sm:text-sm">
                  <Award className="w-3 h-3 mr-1" />
                  185+ Facilities Served
                </Badge>
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight">
                Facilities We Serve
                <br />
                <span className="text-primary-glow">Throughout Florida</span>
              </h1>
              
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 md:mb-8 text-white/90 max-w-3xl mx-auto px-4">
                Comprehensive healthcare services for post-acute and long-term care settings. 
                From Orlando rehab centers to Naples memory care units, our regional teams 
                deliver physician-led, survey-ready care wherever your residents are.
              </p>

              <div className="flex flex-col gap-4 justify-center max-w-lg mx-auto px-4">
              <Button 
                variant="assessment" 
                size="default" 
                className="bg-gradient-to-r from-amber-400 to-yellow-500 text-black hover:from-amber-500 hover:to-yellow-600 shadow-elevated text-xs sm:text-sm px-4 font-semibold h-12"
                onClick={() => window.location.href = '/contact'}
              >
                <div className="text-center leading-tight">
                  Find Your<br />Facility Type
                </div>
                <Building className="ml-2 h-3 w-3 sm:h-4 sm:w-4" />
              </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Facility Types */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Specialized Expertise by Facility Type
                </h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  Detailed facility-specific services with implementation timelines, performance guarantees, 
                  and compliance assurances tailored to your operational requirements.
                </p>
              </div>

              <div className="space-y-12">
                {facilityTypes.map((facility, index) => (
                  <Card key={index} className="shadow-trust hover-lift transition-all duration-300 border-primary/20 hover:shadow-medical animate-fade-up" style={{ animationDelay: `${index * 0.2}s` }}>
                    <CardHeader className="pb-4">
                      <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
                        <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-4 flex-1">
                          <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                            <facility.icon className="w-8 h-8 text-primary" />
                          </div>
                          <div className="flex-1">
                            <CardTitle className="text-xl sm:text-2xl text-primary mb-2">{facility.title}</CardTitle>
                            <p className="text-base sm:text-lg font-medium text-muted-foreground mb-2">{facility.subtitle}</p>
                            <p className="text-sm text-muted-foreground leading-relaxed">{facility.description}</p>
                            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 mt-3 text-sm">
                              <div className="flex items-center">
                                <Building className="w-4 h-4 mr-1 text-primary" />
                                <span className="text-muted-foreground">{facility.bedRange}</span>
                              </div>
                              <div className="flex items-center">
                                <Clock className="w-4 h-4 mr-1 text-primary" />
                                <span className="text-muted-foreground">Implementation: {facility.avgImplementation}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <Button 
                          variant="medical" 
                          size="sm"
                          className="w-full sm:w-auto hover-scale"
                          onClick={() => window.location.href = '/contact'}
                        >
                          Get Facility Assessment
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      {/* Key Metrics */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-8">
                        {Object.entries(facility.keyMetrics).map(([key, value], idx) => (
                          <div key={idx} className="text-center p-3 sm:p-4 bg-primary/5 rounded-lg hover-lift hover-scale transform transition-all duration-300">
                            <div className="text-base sm:text-lg md:text-2xl font-bold text-primary mb-1">{value}</div>
                            <p className="text-xs text-muted-foreground capitalize leading-tight">
                              {key.replace(/([A-Z])/g, ' $1').trim()}
                            </p>
                          </div>
                        ))}
                      </div>

                      <Tabs defaultValue="clinical" className="w-full">
                        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto">
                          <TabsTrigger value="clinical" className="text-xs sm:text-sm py-2">Clinical Focus</TabsTrigger>
                          <TabsTrigger value="operational" className="text-xs sm:text-sm py-2">Operations</TabsTrigger>
                          <TabsTrigger value="compliance" className="text-xs sm:text-sm py-2">Compliance</TabsTrigger>
                          <TabsTrigger value="technology" className="text-xs sm:text-sm py-2">Technology</TabsTrigger>
                        </TabsList>
                        
                        <TabsContent value="clinical" className="mt-6">
                          <div className="grid grid-cols-1 gap-4">
                            {facility.clinicalFocus.map((item, idx) => (
                              <div key={idx} className="flex items-start space-x-2 p-2 rounded-lg hover:bg-muted/30 transition-colors">
                                <Stethoscope className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                                <span className="text-sm leading-relaxed">{item}</span>
                              </div>
                            ))}
                          </div>
                        </TabsContent>
                        
                        <TabsContent value="operational" className="mt-6">
                          <div className="grid grid-cols-1 gap-4">
                            {facility.operationalSupport.map((item, idx) => (
                              <div key={idx} className="flex items-start space-x-2">
                                <Users className="w-4 h-4 text-success mt-1 flex-shrink-0" />
                                <span className="text-sm">{item}</span>
                              </div>
                            ))}
                          </div>
                        </TabsContent>
                        
                        <TabsContent value="compliance" className="mt-6">
                          <div className="grid grid-cols-1 gap-4">
                            {facility.complianceGuarantees.map((item, idx) => (
                              <div key={idx} className="flex items-start space-x-2">
                                <Shield className="w-4 h-4 text-warning mt-1 flex-shrink-0" />
                                <span className="text-sm">{item}</span>
                              </div>
                            ))}
                          </div>
                        </TabsContent>
                        
                        
                        <TabsContent value="technology" className="mt-6">
                          <div className="grid grid-cols-1 gap-4">
                            {facility.technology.map((item, idx) => (
                              <div key={idx} className="flex items-start space-x-2">
                                <Settings className="w-4 h-4 text-medical-blue mt-1 flex-shrink-0" />
                                <span className="text-sm">{item}</span>
                              </div>
                            ))}
                          </div>
                        </TabsContent>
                      </Tabs>

                      <Separator className="my-6" />

                      <div className="flex justify-start items-center">
                        <Button variant="outline" size="sm" onClick={() => window.location.href = '/contact'}>
                          View Case Studies
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Geographic Coverage */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Statewide Coverage with Local Presence
                </h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  Regional provider teams ensuring rapid response times and consistent service delivery 
                  across all Florida communities and facility types.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {geographicCoverage.map((region, index) => (
                  <Card key={index} className="text-center shadow-trust hover-lift transition-all duration-300 hover-scale transform">
                    <CardHeader className="p-4 md:p-6">
                      <region.icon className="w-6 h-6 md:w-8 md:h-8 text-primary mx-auto mb-3" />
                      <CardTitle className="text-base md:text-lg">{region.region}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 md:p-6">
                      <div className="space-y-3">
                        <div className="text-left">
                          <p className="text-xs md:text-sm font-medium mb-2">Key Cities:</p>
                          <ul className="text-xs text-muted-foreground space-y-1">
                            {region.cities.map((city, idx) => (
                              <li key={idx} className="flex items-center">
                                <CheckCircle className="w-3 h-3 text-success mr-1 flex-shrink-0" />
                                {city}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* Facility Excellence Indicators */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Proven Facility 
                  <br />
                  <span className="text-warning">Transformation</span>
                </h2>
                <p className="text-xl text-muted-foreground">
                  Specialized approaches and proven outcomes for each facility type we serve
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <Card className="border-primary/20 bg-primary/5 shadow-trust hover-lift transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-primary flex items-center">
                      <Building className="w-5 h-5 mr-2" />
                      Skilled Nursing Facilities
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Consistent rounding, proactive care planning, and audit-ready documentation 
                      reduce compliance risks and improve resident outcomes.
                    </p>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-white/50 rounded p-2 text-center">
                        <div className="font-bold text-primary">37%</div>
                        <div>Readmission ↓</div>
                      </div>
                      <div className="bg-white/50 rounded p-2 text-center">
                        <div className="font-bold text-primary">2★→4★</div>
                        <div>CMS Rating</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-success/20 bg-success/5 shadow-trust hover-lift transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-success flex items-center">
                      <Users className="w-5 h-5 mr-2" />
                      Assisted Living Facilities
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      On-site provider presence enhances care quality, supports preventive care, 
                      and maximizes Medicare billing opportunities.
                    </p>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-white/50 rounded p-2 text-center">
                        <div className="font-bold text-success">+15%</div>
                        <div>Medicare Rev</div>
                      </div>
                      <div className="bg-white/50 rounded p-2 text-center">
                        <div className="font-bold text-success">+20%</div>
                        <div>Health Outcomes</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-medical-blue/20 bg-medical-blue/5 shadow-trust hover-lift transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-medical-blue flex items-center">
                      <Brain className="w-5 h-5 mr-2" />
                      Memory Care Units
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Our psychiatric team minimizes behaviors, boosts staff morale, 
                      and ensures medication compliance for a safer environment.
                    </p>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-white/50 rounded p-2 text-center">
                        <div className="font-bold text-medical-blue">-40%</div>
                        <div>Behaviors</div>
                      </div>
                      <div className="bg-white/50 rounded p-2 text-center">
                        <div className="font-bold text-medical-blue">100%</div>
                        <div>Med Compliance</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-warning/20 bg-warning/5 shadow-trust hover-lift transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-warning flex items-center">
                      <Heart className="w-5 h-5 mr-2" />
                      Behavioral Health Units
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Real-time psychiatric integration and survey-ready documentation 
                      streamline operations and compliance.
                    </p>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-white/50 rounded p-2 text-center">
                        <div className="font-bold text-warning">0</div>
                        <div>Psych Citations</div>
                      </div>
                      <div className="bg-white/50 rounded p-2 text-center">
                        <div className="font-bold text-warning">-50%</div>
                        <div>Emergencies</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-accent/20 bg-accent/5 shadow-trust hover-lift transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-accent flex items-center">
                      <TrendingUp className="w-5 h-5 mr-2" />
                      Rehab & Transitional Care
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Close recovery monitoring and seamless transitions prevent readmissions, 
                      delivering true transitional care.
                    </p>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-white/50 rounded p-2 text-center">
                        <div className="font-bold text-accent">&lt;48hrs</div>
                        <div>H&P Time</div>
                      </div>
                      <div className="bg-white/50 rounded p-2 text-center">
                        <div className="font-bold text-accent">-30%</div>
                        <div>Readmissions</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-destructive/20 bg-destructive/5 shadow-trust hover-lift transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-destructive flex items-center">
                      <Star className="w-5 h-5 mr-2" />
                      All Facility Types
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Comprehensive documentation, reliable coverage, proactive communication, 
                      and measurable outcomes with performance guarantees.
                    </p>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-white/50 rounded p-2 text-center">
                        <div className="font-bold text-destructive">185+</div>
                        <div>Facilities</div>
                      </div>
                      <div className="bg-white/50 rounded p-2 text-center">
                        <div className="font-bold text-destructive">24/7</div>
                        <div>Coverage</div>
                      </div>
                    </div>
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
              Ready to Transform Your Facility?
            </h2>
            <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
              Get a comprehensive assessment tailored to your specific facility type 
              and discover how our specialized services can improve your outcomes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="assessment" 
                size="lg" 
                className="bg-white text-primary hover:bg-white/90"
                onClick={() => window.location.href = '/contact'}
              >
                Get Facility-Specific Assessment
              </Button>
            </div>
            <div className="mt-8 flex justify-center gap-8 text-sm">
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-2" />
                Customized service packages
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

export default FacilitiesWeServe;