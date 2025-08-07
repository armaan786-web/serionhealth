import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  FileCheck,
  Download,
  Shield,
  AlertTriangle,
  Users,
  Calendar,
  Clock,
  DollarSign,
  TrendingUp,
  Award,
  BookOpen,
  FileText,
  Clipboard,
  CheckCircle,
  Target,
  Brain,
  Stethoscope,
  Phone,
  Settings,
  BarChart3,
  Calculator,
  Building,
  UserCheck,
  Star,
  Mail,
  ArrowUp
} from "lucide-react";

const Downloads = () => {
  const resourceCategories = [
    {
      icon: Shield,
      title: "Compliance & Survey Preparation",
      description: "Essential tools for regulatory readiness and survey success",
      resources: [
        {
          title: "Florida Facility Readiness Checklist",
          description: "Comprehensive 45-point checklist covering medical leadership, GDR compliance, and survey preparation",
          format: "PDF",
          pages: "12 pages",
          type: "Checklist",
          featured: true
        },
        {
          title: "F-Tag Compliance Quick Reference Guide",
          description: "Common citation areas with prevention strategies and documentation requirements",
          format: "PDF",
          pages: "8 pages", 
          type: "Reference"
        },
        {
          title: "Mock Survey Protocol Template",
          description: "Step-by-step mock survey procedures with scoring rubrics and improvement plans",
          format: "PDF + Excel",
          pages: "15 pages",
          type: "Template"
        },
        {
          title: "GDR Documentation Toolkit",
          description: "Complete gradual dose reduction protocols, forms, and tracking systems",
          format: "PDF + Forms",
          pages: "20 pages",
          type: "Toolkit"
        }
      ]
    },
    {
      icon: DollarSign,
      title: "Financial Impact & ROI Analysis",
      description: "Tools for calculating investment returns and financial optimization",
      resources: [
        {
          title: "Healthcare Services ROI Calculator",
          description: "Interactive spreadsheet calculating readmission savings, star rating impact, and revenue optimization",
          format: "Excel",
          pages: "Multi-tab",
          type: "Calculator",
          featured: true
        },
        {
          title: "Medicare Revenue Optimization Guide",
          description: "CCM, AWV, and chronic care billing strategies with compliance requirements",
          format: "PDF",
          pages: "18 pages",
          type: "Guide"
        },
        {
          title: "Cost-Benefit Analysis Template",
          description: "Template for evaluating healthcare service investments with 5-year projections",
          format: "Excel",
          pages: "Multi-tab",
          type: "Template"
        },
        {
          title: "Readmission Cost Impact Study",
          description: "Industry data on readmission costs and prevention savings by facility type",
          format: "PDF",
          pages: "14 pages",
          type: "Research"
        }
      ]
    },
    {
      icon: Settings,
      title: "Implementation & Operations",
      description: "Practical guides for service implementation and operational integration",
      resources: [
        {
          title: "Service Implementation Timeline",
          description: "Week-by-week implementation guide with milestones, requirements, and success metrics",
          format: "PDF",
          pages: "10 pages",
          type: "Guide"
        },
        {
          title: "Technology Integration Checklist",
          description: "EHR compatibility requirements, API specifications, and system integration protocols",
          format: "PDF",
          pages: "16 pages",
          type: "Technical"
        },
        {
          title: "Staff Training Program Template",
          description: "Comprehensive training modules for nursing staff, administrators, and support personnel",
          format: "PDF + PPT",
          pages: "25 pages",
          type: "Training"
        },
        {
          title: "Performance Monitoring Dashboard",
          description: "KPI tracking templates with benchmarks and improvement protocols",
          format: "Excel",
          pages: "Multi-tab",
          type: "Dashboard"
        }
      ]
    },
    {
      icon: FileCheck,
      title: "Credentialing & Quality Assurance",
      description: "Documentation for provider credentials and quality management",
      resources: [
        {
          title: "Provider Credentialing Portfolio",
          description: "Complete credentials, certifications, malpractice coverage, and quality assurance protocols",
          format: "PDF",
          pages: "35 pages",
          type: "Portfolio",
          featured: true
        },
        {
          title: "Quality Assurance Manual",
          description: "QA procedures, incident reporting, performance monitoring, and improvement protocols",
          format: "PDF",
          pages: "28 pages",
          type: "Manual"
        },
        {
          title: "Risk Management Protocols",
          description: "Comprehensive risk assessment, prevention strategies, and liability management procedures",
          format: "PDF",
          pages: "22 pages",
          type: "Protocol"
        },
        {
          title: "Service Level Agreement Template",
          description: "Customizable SLA templates with performance guarantees and accountability measures",
          format: "Word",
          pages: "12 pages",
          type: "Template"
        }
      ]
    }
  ];

  const checklistItems = [
    {
      category: "Medical Leadership & Oversight",
      icon: Stethoscope,
      items: [
        "Medical director present for QAPI and IDT with documented input (F841)",
        "Monthly physician-led chart audits with feedback loops to nursing",
        "Clear, signed physician accountability plan for each department", 
        "Progress notes completed and signed within 48 hours, including late entries",
        "Medical team performance reviewed quarterly with clear expectations"
      ]
    },
    {
      category: "Behavioral Health & GDR",
      icon: Brain,
      items: [
        "Psychotropic meds justified with behavior logs, documented duration, and outcome goals (F757/F758)",
        "GDR notes include rationale for continued use if not reduced",
        "Psychiatric providers attending IDT and coordinating with nurses",
        "Quarterly GDR audit with nursing and psych alignment checks",
        "PRNs time-limited and reviewed every 14–30 days"
      ]
    },
    {
      category: "Weekend & After-Hours Care",
      icon: Clock,
      items: [
        "Physician or APP coverage 7 days/week, including holidays",
        "After-hours calls documented with follow-up action plan",
        "Monday morning clinical huddle to review weekend events",
        "Weekend-related readmissions or events tracked and categorized",
        "Clear escalation protocol with backup physician access"
      ]
    },
    {
      category: "Interdisciplinary Team & Care Planning",
      icon: Users,
      items: [
        "IDT attending to risk patients weekly, not just by schedule",
        "Hospital readmissions reviewed within 72 hours by full IDT",
        "Care plans include behavioral, dietary, psych, and therapy inputs",
        "High-risk residents tracked monthly with documented action updates",
        "IDT meeting notes submitted to QAPI for follow-through"
      ]
    },
    {
      category: "Documentation, Compliance & Survey Readiness",
      icon: FileCheck,
      items: [
        "All policies reviewed, signed, and date-stamped in past 6 months",
        "Nurses and APPs trained on what surveyors look for in notes",
        "Standing mock survey protocol at least every 9 months",
        "All standing orders and labs reconciled weekly with provider signoff",
        "Facility maintaining 'last 90-day' audit binder for quick access"
      ]
    },
    {
      category: "Leadership Communication & Staff Culture",
      icon: Target,
      items: [
        "Care staff and providers aligned on critical decision-making thresholds",
        "Nurses empowered to escalate issues with clarity and support",
        "Clinical team conducts monthly reviews of top 3 F-tag risks",
        "Family concerns documented and reviewed during QAPI meetings"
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
                  <BookOpen className="w-3 h-3 mr-1" />
                  Administrator Resources
                </Badge>
                <Badge variant="outline" className="bg-white/10 text-white border-white/20 text-xs sm:text-sm">
                  <Shield className="w-3 h-3 mr-1" />
                  Survey-Ready Tools
                </Badge>
                <Badge variant="outline" className="bg-white/10 text-white border-white/20 text-xs sm:text-sm">
                  <Download className="w-3 h-3 mr-1" />
                  Free Downloads
                </Badge>
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight">
                Healthcare Administrator
                <br />
                <span className="text-primary-glow">Resource Center</span>
              </h1>
              
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 md:mb-8 text-white/90 max-w-3xl mx-auto px-4">
                Comprehensive tools, checklists, and guides for facility readiness, 
                compliance management, and operational excellence. Everything you need 
                to make informed decisions and ensure survey success.
              </p>

              <div className="flex flex-col gap-4 justify-center max-w-lg mx-auto px-4">
              <Button 
                variant="assessment" 
                size="default" 
                className="bg-gradient-to-r from-amber-400 to-yellow-500 text-black hover:from-amber-500 hover:to-yellow-600 shadow-elevated text-xs sm:text-sm font-semibold h-12 px-4"
                onClick={() => window.location.href = '/contact'}
              >
                <div className="text-center leading-tight">
                  Schedule Resource<br />Review
                </div>
                <Calendar className="ml-2 h-3 w-3 sm:h-4 sm:w-4" />
              </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Survey Readiness Checklist */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Is Your Facility Survey-Ready?
                </h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  Explore our comprehensive Florida Facility Readiness Checklist to ensure compliance 
                  and elevate your care model with proven protocols from real facility improvements.
                </p>
              </div>

              <Card className="border-primary/20 bg-gradient-trust shadow-elevated mb-12 hover-lift animate-fade-up">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl text-primary mb-2">
                        Is Your Facility Survey-Ready?
                      </CardTitle>
                      <p className="text-muted-foreground">
                        Enhanced checklist modeled on Serion Health's proven on-site improvement protocols, 
                        addressing real-world compliance failures we've helped facilities overcome.
                      </p>
                    </div>
                    <div className="text-center">
                      <Badge className="bg-primary text-primary-foreground mb-2">Featured Resource</Badge>
                      <div className="text-sm text-muted-foreground">45+ checkpoints</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 md:gap-8">
                    <div className="space-y-6">
                      {checklistItems.slice(0, 3).map((section, index) => (
                        <div key={index}>
                          <h3 className="text-lg font-semibold mb-3 flex items-center">
                            <section.icon className="w-5 h-5 text-primary mr-2" />
                            {section.category}
                          </h3>
                          <div className="space-y-2">
                            {section.items.map((item, idx) => (
                              <div key={idx} className="flex items-start space-x-2">
                                <CheckCircle className="w-4 h-4 text-success mt-1 flex-shrink-0" />
                                <span className="text-sm text-muted-foreground">{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="space-y-6">
                      {checklistItems.slice(3, 6).map((section, index) => (
                        <div key={index}>
                          <h3 className="text-lg font-semibold mb-3 flex items-center">
                            <section.icon className="w-5 h-5 text-primary mr-2" />
                            {section.category}
                          </h3>
                          <div className="space-y-2">
                            {section.items.map((item, idx) => (
                              <div key={idx} className="flex items-start space-x-2">
                                <CheckCircle className="w-4 h-4 text-success mt-1 flex-shrink-0" />
                                <span className="text-sm text-muted-foreground">{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator className="my-8" />

                  <div className="text-center">
                    <p className="text-muted-foreground mb-6">
                      <strong>Your next survey might not come with a warning—but it will come with consequences.</strong> 
                      Use this comprehensive checklist to ensure your clinical documentation, leadership structure, 
                      and compliance protocols can stand up to scrutiny.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto mb-6">
                      <Input 
                        placeholder="Enter your email address" 
                        type="email"
                        className="flex-1 h-10 md:h-11"
                      />
                      <Button variant="medical" className="shadow-medical w-full sm:w-auto text-xs md:text-sm" onClick={() => window.location.href = '/contact'}>
                        <Download className="w-4 h-4 mr-2" />
                        Get Summary
                      </Button>
                    </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        Free download • No spam • Instant access
                      </p>

                    <Button variant="outline" size="lg" className="w-full sm:w-auto text-xs md:text-sm" onClick={() => window.location.href = '/contact'}>
                      <Phone className="w-4 h-4 mr-2" />
                      Schedule Readiness Review Call
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Resource Categories */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-4 animate-fade-up">
                  Comprehensive Administrator Resource Library
                </h2>
                <p className="text-xl text-muted-foreground animate-fade-up" style={{ animationDelay: '0.1s' }}>
                  Essential tools and guides for informed decision-making and operational excellence
                </p>
              </div>

              <div className="space-y-12">
                {resourceCategories.slice(0, 1).map((category, index) => (
                  <Card key={index} className="shadow-trust hover:shadow-medical transition-all duration-300 hover-lift animate-fade-up hover-scale transform">
                    <CardHeader className="p-4 md:p-6">
                      <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-4 mb-4">
                        <div className="w-12 h-12 md:w-16 md:h-16 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <category.icon className="w-6 h-6 md:w-8 md:h-8 text-primary" />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-xl md:text-2xl text-primary mb-2">{category.title}</CardTitle>
                          <p className="text-sm md:text-base text-muted-foreground">{category.description}</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                        {category.resources.map((resource, idx) => (
                          <Card key={idx} className={`${resource.featured ? 'border-primary/20 bg-primary/5' : 'border-border'} shadow-trust hover:shadow-medical transition-all duration-300 hover-lift animate-fade-up hover-scale transform`} style={{ animationDelay: `${idx * 0.1}s` }}>
                            <CardHeader className="pb-3">
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-2">
                                    <CardTitle className="text-base">{resource.title}</CardTitle>
                                    {resource.featured && (
                                      <Badge variant="outline" className="text-xs">Featured</Badge>
                                    )}
                                  </div>
                                  <p className="text-sm text-muted-foreground">{resource.description}</p>
                                </div>
                              </div>
                            </CardHeader>
                            <CardContent className="pt-0">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                  <div className="flex items-center">
                                    <FileText className="w-3 h-3 mr-1" />
                                    {resource.format}
                                  </div>
                                  <div className="flex items-center">
                                    <Clipboard className="w-3 h-3 mr-1" />
                                    {resource.pages}
                                  </div>
                                  <Badge variant="outline" className="text-xs">
                                    {resource.type}
                                  </Badge>
                                </div>
                                 <Button variant="medical" size="sm" className="w-full sm:w-auto text-xs md:text-sm" onClick={() => window.location.href = '/contact'}>
                                   <Download className="w-3 h-3 mr-1" />
                                   Download
                                 </Button>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </CardHeader>
                  </Card>
                ))}
                
                {/* Financial Impact & ROI Analysis - Only show the one box requested */}
                <Card className="shadow-trust hover:shadow-medical transition-all duration-300 hover-lift animate-fade-up">
                  <CardHeader>
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <DollarSign className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-xl text-primary">Financial Impact & ROI Analysis</CardTitle>
                        <p className="text-muted-foreground">Tools for calculating investment returns and financial optimization</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 gap-6">
                      <Card className="border-border shadow-trust hover:shadow-medical transition-all duration-300 hover-lift animate-fade-up">
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <CardTitle className="text-base">Readmission Cost Impact Study</CardTitle>
                              </div>
                              <p className="text-sm text-muted-foreground">Industry data on readmission costs and prevention savings by facility type</p>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                              <div className="flex items-center">
                                <FileText className="w-3 h-3 mr-1" />
                                PDF
                              </div>
                              <div className="flex items-center">
                                <Clipboard className="w-3 h-3 mr-1" />
                                14 pages
                              </div>
                              <Badge variant="outline" className="text-xs">
                                Research
                              </Badge>
                            </div>
                            <Button variant="outline" size="sm" className="w-full sm:w-auto text-xs md:text-sm" onClick={() => window.location.href = '/contact'}>
                              <Download className="w-3 h-3 mr-1" />
                              Download
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CardContent>
                </Card>
                
                {/* Implementation & Operations and Credentialing sections */}
                {resourceCategories.slice(2).map((category, index) => (
                  <Card key={index + 2} className="shadow-trust hover:shadow-medical transition-all duration-300 hover-lift animate-fade-up hover-scale transform" style={{ animationDelay: `${(index + 2) * 0.1}s` }}>
                    <CardHeader className="p-4 md:p-6">
                      <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-4 mb-4">
                        <div className="w-12 h-12 md:w-16 md:h-16 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <category.icon className="w-6 h-6 md:w-8 md:h-8 text-primary" />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-xl md:text-2xl text-primary mb-2">{category.title}</CardTitle>
                          <p className="text-sm md:text-base text-muted-foreground">{category.description}</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-4 md:p-6">
                      <div className="grid grid-cols-1 gap-4 md:gap-6">
                        {category.resources.map((resource, idx) => (
                          <Card key={idx} className={`${resource.featured ? 'border-primary/20 bg-primary/5' : 'border-border'} shadow-trust hover:shadow-medical transition-all duration-300 hover-lift animate-fade-up hover-scale transform`} style={{ animationDelay: `${idx * 0.1}s` }}>
                            <CardHeader className="pb-3 p-4 md:p-6 md:pb-3">
                              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
                                <div className="flex-1">
                                  <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
                                    <CardTitle className="text-sm md:text-base">{resource.title}</CardTitle>
                                    {resource.featured && (
                                      <Badge variant="outline" className="text-xs self-start">Featured</Badge>
                                    )}
                                  </div>
                                  <p className="text-xs md:text-sm text-muted-foreground">{resource.description}</p>
                                </div>
                              </div>
                            </CardHeader>
                            <CardContent className="pt-0 p-4 md:p-6 md:pt-0">
                              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                                <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                                  <div className="flex items-center">
                                    <FileText className="w-3 h-3 mr-1" />
                                    {resource.format}
                                  </div>
                                  <div className="flex items-center">
                                    <Clipboard className="w-3 h-3 mr-1" />
                                    {resource.pages}
                                  </div>
                                  <Badge variant="outline" className="text-xs">
                                    {resource.type}
                                  </Badge>
                                </div>
                                <Button variant="outline" size="sm" className="w-full sm:w-auto text-xs md:text-sm" onClick={() => window.location.href = '/contact'}>
                                  <Download className="w-3 h-3 mr-1" />
                                  Download
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Quick Access Tools */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Quick Access Tools & Calculators
                </h2>
                <p className="text-xl text-muted-foreground">
                  Interactive tools for immediate facility assessment and decision support
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <Card className="border-success/20 bg-success/5 shadow-trust hover:shadow-medical transition-all duration-300 text-center hover-lift animate-fade-up hover-scale transform">
                  <CardHeader className="p-4 md:p-6">
                    <BarChart3 className="w-10 h-10 md:w-12 md:h-12 text-success mx-auto mb-3" />
                    <CardTitle className="text-base md:text-lg">Facility Assessment</CardTitle>
                    <p className="text-xs md:text-sm text-muted-foreground">
                      Quick 15-minute facility readiness evaluation
                    </p>
                  </CardHeader>
                  <CardContent className="p-4 md:p-6 pt-0">
                     <Button variant="medical" className="w-full text-xs md:text-sm" onClick={() => window.location.href = '/contact'}>
                       Start Assessment
                     </Button>
                  </CardContent>
                </Card>

                <Card className="border-warning/20 bg-warning/5 shadow-trust hover:shadow-medical transition-all duration-300 text-center hover-lift animate-fade-up hover-scale transform" style={{ animationDelay: '0.1s' }}>
                  <CardHeader className="p-4 md:p-6">
                    <Phone className="w-10 h-10 md:w-12 md:h-12 text-warning mx-auto mb-3" />
                    <CardTitle className="text-base md:text-lg">Expert Consultation</CardTitle>
                    <p className="text-xs md:text-sm text-muted-foreground">
                      Schedule a personalized facility review call
                    </p>
                  </CardHeader>
                  <CardContent className="p-4 md:p-6 pt-0">
                     <Button variant="medical" className="w-full text-xs md:text-sm" onClick={() => window.location.href = '/contact'}>
                       Schedule Call
                     </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-4">
              Stay Updated with Healthcare Compliance Resources
            </h2>
            <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
              Get the latest regulatory updates, compliance tools, and best practices 
              delivered directly to your inbox monthly.
            </p>
            <div className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-2 mb-4">
                <Input 
                  placeholder="Enter your email address" 
                  type="email"
                  className="flex-1 bg-white text-foreground h-10 md:h-11"
                />
                <Button variant="assessment" className="bg-white text-primary hover:bg-white/90 w-full sm:w-auto" onClick={() => window.location.href = '/contact'}>
                  <Mail className="w-4 h-4 mr-2" />
                  Subscribe
                </Button>
              </div>
              <p className="text-sm text-primary-foreground/80">
                Monthly updates • Compliance alerts • Exclusive resources • Unsubscribe anytime
              </p>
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

export default Downloads;