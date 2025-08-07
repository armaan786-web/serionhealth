import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BookOpen,
  Shield,
  Brain,
  Clock,
  Heart,
  DollarSign,
  AlertTriangle,
  TrendingUp,
  Users,
  FileCheck,
  Phone,
  Calendar,
  Target,
  Award,
  Building,
  Stethoscope,
  Activity,
  CheckCircle,
  ArrowRight,
  ArrowUp,
  Download,
  Star,
  Zap,
  BarChart3
} from "lucide-react";

const Insights = () => {
  const articleCategories = [
    {
      id: "survey-compliance",
      title: "Survey & Compliance",
      icon: Shield,
      description: "Regulatory guidance and survey preparation strategies",
      color: "primary"
    },
    {
      id: "psychiatry-gdr", 
      title: "Psychiatry & GDR",
      icon: Brain,
      description: "Behavioral health and gradual dose reduction protocols",
      color: "success"
    },
    {
      id: "wound-risk",
      title: "Wound & Risk Management",
      icon: Heart,
      description: "Clinical risk prevention and wound care excellence",
      color: "warning"
    },
    {
      id: "telehealth-coverage",
      title: "Telehealth & Weekend Coverage", 
      icon: Clock,
      description: "24/7 care delivery and technology integration",
      color: "medical-blue"
    },
    {
      id: "ccm-value-care",
      title: "CCM & Value-Based Care",
      icon: DollarSign, 
      description: "Revenue optimization and chronic care management",
      color: "accent"
    }
  ];

  const featuredArticles = [
    {
      id: "f841-dangerous-ftag",
      category: "Survey & Compliance",
      title: "F841: The Most Dangerous F-Tag You're Ignoring",
      excerpt: "Nearly 20% of SNFs receive F841 citations annually. In Florida, that number is even higher due to increased state scrutiny following high-profile physician neglect cases.",
      
      impact: "High Risk",
      featured: true,
      stats: ["20% of SNFs cited annually", "35% lack documentation", "Immediate jeopardy risk"],
      keyPoints: [
        "Medical director must participate in resident care policies",
        "QAPI involvement and documentation required",
        "Clinical oversight of attending physicians mandatory",
        "Regular presence and engagement must be documented"
      ],
      caseStudy: {
        facility: "120-bed SNF", 
        before: "2 years of F841 citations, absent medical director",
        after: "Zero F-tags, 43% reduction in family complaints",
        timeline: "90 days"
      }
    },
    {
      id: "gdr-documentation-guide",
      category: "Psychiatry & GDR", 
      title: "How to Document GDR to Avoid Surveyor Red Flags",
      excerpt: "25% of SNFs are cited annually for psychotropic medication use without sufficient justification, often due to inadequate documentation rather than misuse.",
      
      impact: "Critical",
      featured: true,
      stats: ["25% of SNFs cited for F757/F758", "Documentation failures primary cause", "Behavioral unit focus area"],
      keyPoints: [
        "Attempt GDR twice within first year unless contraindicated",
        "Document behavioral symptoms supporting continued use", 
        "Clear prescriber rationale tied to clinical stability",
        "Regular interdisciplinary team review required"
      ],
      caseStudy: {
        facility: "96-bed behavioral unit",
        before: "3 F-tag citations, quarterly psych rounding only",
        after: "Zero F757/F758 tags, 'most comprehensive documentation in region'",
        timeline: "6 months"
      }
    },
    {
      id: "weekend-coverage-advantage",
      category: "Telehealth & Weekend Coverage",
      title: "Weekend Coverage: Liability or Advantage?", 
      excerpt: "Over 60% of unnecessary hospitalizations in SNFs occur between Friday evening and Monday morning due to lack of reliable weekend medical coverage.",
      
      impact: "Operational",
      featured: true,
      stats: ["60% weekend hospitalizations unnecessary", "F689/F658 citation risk", "$5,200 average unnecessary transfer"],
      keyPoints: [
        "CMS F710 requires 24-hour physician access availability",
        "Weekend medication errors and delayed documentation scrutinized",
        "Pressure ulcer advancement and clinical changes tracked",
        "Staff confidence and family satisfaction significantly impacted"
      ],
      caseStudy: {
        facility: "110-bed SNF",
        before: "6 monthly weekend ER transfers, no coverage after 4 PM Friday",
        after: "52% reduction in ER transfers, 35% staff satisfaction improvement",
        timeline: "60 days"
      }
    },
    {
      id: "ccm-facility-benefits",
      category: "CCM & Value-Based Care",
      title: "Should Your Facility Offer CCM?",
      excerpt: "CCM-eligible residents average 3.6 chronic conditions. Beyond revenue, monthly provider contact creates better care plans and stronger resident support.",
       
      impact: "Revenue",
      featured: false,
      stats: ["3.6 average chronic conditions", "Monthly provider contact", "Medication adherence improvement"],
      keyPoints: [
        "Detect early warning signs through regular monitoring",
        "Reduce emergency room visits via proactive care",
        "Improve medication adherence through monthly reconciliation",
        "Create stronger provider continuity and care coordination"
      ],
      caseStudy: {
        facility: "40-resident ALF",
        before: "No CCM program, medication errors, family complaints",
        after: "Improved satisfaction, reduced unplanned visits, new revenue",
        timeline: "90 days"
      }
    },
    {
      id: "ccm-emotional-roi",
      category: "CCM & Value-Based Care", 
      title: "The Hidden Emotional ROI of Chronic Care Management",
      excerpt: "Beyond financial returns, CCM creates lifelines for residents with chronic conditions, reducing social isolation and building trust with families.",
      
      impact: "Quality", 
      featured: false,
      stats: ["Social isolation health risk", "Staff morale improvement", "Family confidence building"],
      keyPoints: [
        "Monthly clinical contact reduces resident loneliness",
        "Structured engagement builds trust and compliance",
        "Staff feel more supported with provider backup",
        "Families gain peace of mind through regular updates"
      ],
      caseStudy: {
        facility: "Memory Unit",
        before: "Isolated residents, staff feeling unsupported",
        after: "Team collaboration, early intervention success",
        timeline: "60 days"
      }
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
                  <BookOpen className="w-3 h-3 mr-1" />
                  Expert Insights
                </Badge>
                <Badge variant="outline" className="bg-white/10 text-white border-white/20 text-xs sm:text-sm">
                  <Shield className="w-3 h-3 mr-1" />
                  Regulatory Guidance
                </Badge>
                <Badge variant="outline" className="bg-white/10 text-white border-white/20 text-xs sm:text-sm">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  Proven Strategies
                </Badge>
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight">
                Healthcare Compliance
                <br />
                <span className="text-primary-glow">Insights Hub</span>
              </h1>
              
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 md:mb-8 text-white/90 max-w-3xl mx-auto px-4">
                Expert insights from Serion Health to navigate regulatory challenges, 
                enhance care quality, and boost facility outcomes with actionable strategies 
                and proven compliance solutions.
              </p>

            </div>
          </div>
        </section>

        {/* Article Categories */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Navigate Regulatory Challenges with Expert Guidance
                </h2>
                <p className="text-xl text-muted-foreground">
                  Actionable strategies across key compliance and operational areas
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-6 mb-16">
                {articleCategories.map((category, index) => (
                  <Card key={index} className="text-center shadow-trust hover:shadow-medical transition-all duration-300 cursor-pointer hover-lift animate-fade-up hover-scale transform" style={{ animationDelay: `${index * 0.1}s` }}>
                    <CardHeader className="pb-4 p-4 md:p-6">
                      <div className="w-12 h-12 md:w-14 md:h-14 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                        <category.icon className="w-6 h-6 md:w-7 md:h-7 text-primary" />
                      </div>
                      <CardTitle className="text-base md:text-lg font-semibold leading-tight">{category.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0 p-4 md:p-6 md:pt-0">
                      <p className="text-sm md:text-base text-muted-foreground">{category.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Featured Articles */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Featured Compliance Insights
                </h2>
                <p className="text-xl text-muted-foreground">
                  Essential reading for healthcare administrators and Directors of Nursing
                </p>
              </div>

              <div className="space-y-12">
                {featuredArticles.map((article, index) => (
                  <Card key={index} className={`shadow-trust hover:shadow-medical transition-all duration-300 hover-lift animate-fade-up hover-scale transform ${article.featured ? 'border-primary/20 bg-gradient-trust' : 'border-border'}`} style={{ animationDelay: `${index * 0.2}s` }}>
                    <CardHeader className="p-4 md:p-6">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4 gap-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="outline" className="text-xs">
                            {article.category}
                          </Badge>
                          <Badge variant="outline" className={`text-xs ${
                            article.impact === 'High Risk' ? 'border-destructive/20 text-destructive' :
                            article.impact === 'Critical' ? 'border-warning/20 text-warning' :
                            article.impact === 'Revenue' ? 'border-success/20 text-success' :
                            'border-primary/20 text-primary'
                          }`}>
                            {article.impact} Impact
                          </Badge>
                          {article.featured && (
                            <Badge className="bg-primary text-primary-foreground text-xs">
                              Featured
                            </Badge>
                          )}
                        </div>
                       </div>
                      
                      <CardTitle className="text-xl md:text-2xl text-primary mb-3">
                        {article.title}
                      </CardTitle>
                      
                      <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                        {article.excerpt}
                      </p>
                    </CardHeader>
                    
                    <CardContent className="p-4 md:p-6">
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
                        {/* Key Statistics */}
                        <Card className="p-4 md:p-5 bg-primary/5 border-primary/20 hover-lift hover-scale transform transition-all duration-300">
                           <h4 className="font-semibold mb-4 text-xl md:text-2xl flex items-center">
                             <BarChart3 className="w-4 h-4 md:w-5 md:h-5 text-primary mr-2" />
                             Key Statistics
                           </h4>
                          <div className="space-y-2">
                            {article.stats.map((stat, idx) => (
                              <div key={idx} className="flex items-start space-x-2">
                                <Target className="w-3 h-3 text-success mt-1 flex-shrink-0" />
                                <span className="text-sm md:text-base text-muted-foreground">{stat}</span>
                              </div>
                            ))}
                          </div>
                        </Card>

                        {/* Key Compliance Points */}
                        <Card className="p-4 md:p-5 bg-primary/5 border-primary/20 hover-lift hover-scale transform transition-all duration-300">
                           <h4 className="font-semibold mb-4 text-xl md:text-2xl flex items-center">
                             <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-success mr-2" />
                             Compliance Requirements
                           </h4>
                          <div className="space-y-2">
                            {article.keyPoints.map((point, idx) => (
                              <div key={idx} className="flex items-start space-x-2">
                                <Shield className="w-3 h-3 text-primary mt-1 flex-shrink-0" />
                                <span className="text-sm md:text-base text-muted-foreground">{point}</span>
                              </div>
                            ))}
                          </div>
                        </Card>

                        {/* Case Study Results */}
                        <Card className="p-4 md:p-5 bg-primary/5 border-primary/20 hover-lift hover-scale transform transition-all duration-300">
                           <h4 className="font-semibold mb-4 text-xl md:text-2xl flex items-center">
                             <Award className="w-4 h-4 md:w-5 md:h-5 text-warning mr-2" />
                             Real Facility Results
                           </h4>
                          <div className="space-y-3">
                            <div>
                              <p className="text-sm font-medium text-muted-foreground">Facility:</p>
                              <p className="text-sm md:text-base">{article.caseStudy.facility}</p>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-muted-foreground">Before:</p>
                              <p className="text-sm md:text-base">{article.caseStudy.before}</p>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-muted-foreground">After:</p>
                              <p className="text-sm md:text-base font-medium text-success">{article.caseStudy.after}</p>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-muted-foreground">Timeline:</p>
                              <p className="text-sm md:text-base font-medium text-success">{article.caseStudy.timeline}</p>
                            </div>
                          </div>
                        </Card>
                      </div>

                      <Separator className="my-6" />

                      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                        <div className="flex flex-col sm:flex-row gap-3">
                          <Button variant="medical" size="sm" className="w-full sm:w-auto" onClick={() => window.location.href = '/contact'}>
                            Read Full Article
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                          <Button variant="outline" size="sm" className="w-full sm:w-auto" onClick={() => window.location.href = '/contact'}>
                            <Download className="w-4 h-4 mr-2" />
                            Download PDF
                          </Button>
                        </div>
                        <Button variant="outline" size="sm" className="w-full md:w-auto">
                          Related Resources
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Compliance Tools & Resources */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Compliance Tools & Quick References
                </h2>
                <p className="text-xl text-muted-foreground">
                  Essential tools for immediate compliance support and decision-making
                </p>
              </div>

               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
                 <Card className="border-primary/20 bg-primary/5 shadow-trust hover:shadow-medical transition-all duration-300 text-center hover-lift animate-fade-up hover-scale transform flex flex-col h-full">
                   <CardHeader className="p-4 md:p-6 flex-grow">
                     <Shield className="w-10 h-10 md:w-12 md:h-12 text-primary mx-auto mb-3" />
                     <CardTitle className="text-lg md:text-xl">F-Tag Quick Reference</CardTitle>
                     <p className="text-xs md:text-sm text-muted-foreground">
                       Common citation areas with prevention strategies
                     </p>
                   </CardHeader>
                   <CardContent className="p-4 md:p-6 pt-0 mt-auto">
                     <Button variant="medical" className="w-full shadow-medical text-xs md:text-sm" onClick={() => window.location.href = '/contact'}>
                       <Download className="w-4 h-4 mr-2" />
                       Download Guide
                     </Button>
                   </CardContent>
                 </Card>

                 <Card className="border-primary/20 bg-primary/5 shadow-trust hover:shadow-medical transition-all duration-300 text-center hover-lift animate-fade-up hover-scale transform flex flex-col h-full" style={{ animationDelay: '0.1s' }}>
                   <CardHeader className="p-4 md:p-6 flex-grow">
                     <FileCheck className="w-10 h-10 md:w-12 md:h-12 text-success mx-auto mb-3" />
                     <CardTitle className="text-lg md:text-xl">Survey Prep Checklist</CardTitle>
                     <p className="text-xs md:text-sm text-muted-foreground">
                       45-point facility readiness assessment
                     </p>
                   </CardHeader>
                   <CardContent className="p-4 md:p-6 pt-0 mt-auto">
                      <Button variant="medical" className="w-full text-xs md:text-sm" onClick={() => window.location.href = '/contact'}>
                        <Download className="w-4 h-4 mr-2" />
                        Get Checklist
                      </Button>
                   </CardContent>
                 </Card>

                 <Card className="border-primary/20 bg-primary/5 shadow-trust hover:shadow-medical transition-all duration-300 text-center hover-lift animate-fade-up hover-scale transform flex flex-col h-full" style={{ animationDelay: '0.2s' }}>
                   <CardHeader className="p-4 md:p-6 flex-grow">
                     <Phone className="w-10 h-10 md:w-12 md:h-12 text-warning mx-auto mb-3" />
                     <CardTitle className="text-lg md:text-xl">Expert Consultation</CardTitle>
                     <p className="text-xs md:text-sm text-muted-foreground">
                       Speak with compliance specialists
                     </p>
                   </CardHeader>
                   <CardContent className="p-4 md:p-6 pt-0 mt-auto">
                      <Button variant="medical" className="w-full text-xs md:text-sm" onClick={() => window.location.href = '/contact'}>
                        <Phone className="w-4 h-4 mr-2" />
                        Schedule Call
                      </Button>
                   </CardContent>
                 </Card>
               </div>
            </div>
          </div>
        </section>

        {/* Newsletter & Updates */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-4">
              Stay Ahead of Regulatory Changes
            </h2>
            <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
              Get the latest compliance insights, regulatory updates, and best practices 
              delivered to your inbox. Join 500+ healthcare administrators who rely on our expertise.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 w-full sm:w-auto" onClick={() => window.location.href = '/contact'}>
                Schedule Consultation
              </Button>
            </div>
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4 sm:gap-8 text-xs sm:text-sm">
              <div className="flex items-center justify-center">
                <CheckCircle className="w-4 h-4 mr-2" />
                Weekly insights
              </div>
              <div className="flex items-center justify-center">
                <CheckCircle className="w-4 h-4 mr-2" />
                Regulatory alerts
              </div>
              <div className="flex items-center justify-center">
                <CheckCircle className="w-4 h-4 mr-2" />
                Exclusive resources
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

export default Insights;