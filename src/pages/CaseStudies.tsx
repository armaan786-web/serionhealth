import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { 
  TrendingUp,
  ArrowUp,
  TrendingDown, 
  Award, 
  FileCheck, 
  Clock, 
  Users,
  Shield,
  CheckCircle,
  AlertTriangle,
  BarChart3,
  Calendar,
  Building,
  MapPin,
  Download
} from "lucide-react";

const CaseStudies = () => {
  return (
    <AppLayout>
      <div className="min-h-screen">
        {/* Header */}
        <section className="bg-gradient-hero text-white py-12 sm:py-16 md:py-16">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <Badge variant="outline" className="bg-white/10 text-white border-white/20 mb-4">
                <Award className="w-3 h-3 mr-1" />
                Verified Results • Real Facility Data
              </Badge>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6">
                Proven Facility <span className="text-primary-glow">Transformations</span>
              </h1>
              
              <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-3xl mx-auto px-4">
                Detailed case studies showing measurable improvements in compliance, 
                clinical outcomes, and operational efficiency achieved through our 
                physician-led healthcare services.
              </p>
            </div>
          </div>
        </section>

        {/* Executive Summary */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-12">
                Comprehensive Facility Transformation Results
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6 mb-12">
                <Card className="border-success/20 bg-success/5 text-center hover-lift animate-fade-up hover-scale transform transition-all duration-300">
                  <CardContent className="p-4 md:p-6">
                    <TrendingDown className="w-8 h-8 md:w-10 md:h-10 text-success mx-auto mb-2" />
                    <div className="text-2xl md:text-3xl font-bold text-success">37%</div>
                    <p className="text-sm md:text-base text-muted-foreground">Readmission Reduction</p>
                    <p className="text-xs md:text-sm text-success mt-1">24% → 9% within 8 months</p>
                  </CardContent>
                </Card>

                <Card className="border-primary/20 bg-primary/5 text-center hover-lift animate-fade-up hover-scale transform transition-all duration-300" style={{ animationDelay: '0.1s' }}>
                  <CardContent className="p-4 md:p-6">
                    <Award className="w-8 h-8 md:w-10 md:h-10 text-primary mx-auto mb-2" />
                    <div className="text-2xl md:text-3xl font-bold text-primary">2★→4★</div>
                    <p className="text-sm md:text-base text-muted-foreground">CMS Star Rating</p>
                    <p className="text-xs md:text-sm text-primary mt-1">8-month improvement</p>
                  </CardContent>
                </Card>

                <Card className="border-success/20 bg-success/5 text-center hover-lift animate-fade-up hover-scale transform transition-all duration-300" style={{ animationDelay: '0.2s' }}>
                  <CardContent className="p-4 md:p-6">
                    <FileCheck className="w-8 h-8 md:w-10 md:h-10 text-success mx-auto mb-2" />
                    <div className="text-2xl md:text-3xl font-bold text-success">100%</div>
                    <p className="text-sm md:text-base text-muted-foreground">Documentation</p>
                    <p className="text-xs md:text-sm text-success mt-1">Within 48 hours</p>
                  </CardContent>
                </Card>

                <Card className="border-warning/20 bg-warning/5 text-center hover-lift animate-fade-up hover-scale transform transition-all duration-300" style={{ animationDelay: '0.3s' }}>
                  <CardContent className="p-4 md:p-6">
                    <Shield className="w-8 h-8 md:w-10 md:h-10 text-warning mx-auto mb-2" />
                    <div className="text-2xl md:text-3xl font-bold text-warning">0</div>
                    <p className="text-sm md:text-base text-muted-foreground">GDR Citations</p>
                    <p className="text-xs md:text-sm text-warning mt-1">From 2-3 per survey</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Case Study */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <Card className="border-primary/20 bg-gradient-trust shadow-elevated hover-scale transform transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <CardTitle className="text-xl md:text-2xl text-primary mb-2">
                        Featured Case Study: Long-Term Care Facility Transformation
                      </CardTitle>
                      <div className="flex flex-wrap items-center gap-2 md:gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center">
                          <Building className="w-4 h-4 mr-1" />
                          120-bed SNF
                        </div>
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          8-month engagement
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" className="w-full md:w-auto" onClick={() => window.location.href = '/contact'}>
                      <Download className="w-4 h-4 mr-2" />
                      VIEW FULL CASE STUDY
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
                    {/* Initial Challenges */}
                    <div>
                      <h3 className="text-lg font-semibold mb-4 flex items-center">
                        <AlertTriangle className="w-5 h-5 text-destructive mr-2" />
                        Initial Facility Challenges
                      </h3>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-3 p-3 bg-destructive/5 rounded-lg border border-destructive/20">
                          <div className="w-2 h-2 bg-destructive rounded-full mt-2 flex-shrink-0"></div>
                          <div>
                            <p className="font-medium text-sm">2-Star CMS Rating</p>
                            <p className="text-xs text-muted-foreground">Below-average quality measures across multiple domains</p>
                          </div>
                        </div>
                        <div className="flex items-start space-x-3 p-3 bg-destructive/5 rounded-lg border border-destructive/20">
                          <div className="w-2 h-2 bg-destructive rounded-full mt-2 flex-shrink-0"></div>
                          <div>
                            <p className="font-medium text-sm">24% Readmission Rate</p>
                            <p className="text-xs text-muted-foreground">Significantly above national average (18%)</p>
                          </div>
                        </div>
                        <div className="flex items-start space-x-3 p-3 bg-destructive/5 rounded-lg border border-destructive/20">
                          <div className="w-2 h-2 bg-destructive rounded-full mt-2 flex-shrink-0"></div>
                          <div>
                            <p className="font-medium text-sm">2-3 GDR Citations per Survey</p>
                            <p className="text-xs text-muted-foreground">Consistent psychiatric documentation deficiencies</p>
                          </div>
                        </div>
                        <div className="flex items-start space-x-3 p-3 bg-destructive/5 rounded-lg border border-destructive/20">
                          <div className="w-2 h-2 bg-destructive rounded-full mt-2 flex-shrink-0"></div>
                          <div>
                            <p className="font-medium text-sm">72+ Hour H&P Turnaround</p>
                            <p className="text-xs text-muted-foreground">Delayed physician assessments affecting care quality</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Results Achieved */}
                    <div>
                      <h3 className="text-lg font-semibold mb-4 flex items-center">
                        <CheckCircle className="w-5 h-5 text-success mr-2" />
                        Results Achieved with Serion
                      </h3>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-3 p-3 bg-success/5 rounded-lg border border-success/20">
                          <div className="w-2 h-2 bg-success rounded-full mt-2 flex-shrink-0"></div>
                          <div>
                            <p className="font-medium text-sm">4-Star CMS Rating</p>
                            <p className="text-xs text-muted-foreground">Comprehensive quality improvement across all measures</p>
                          </div>
                        </div>
                        <div className="flex items-start space-x-3 p-3 bg-success/5 rounded-lg border border-success/20">
                          <div className="w-2 h-2 bg-success rounded-full mt-2 flex-shrink-0"></div>
                          <div>
                            <p className="font-medium text-sm">9% Readmission Rate</p>
                            <p className="text-xs text-muted-foreground">62.5% reduction, well below national average</p>
                          </div>
                        </div>
                        <div className="flex items-start space-x-3 p-3 bg-success/5 rounded-lg border border-success/20">
                          <div className="w-2 h-2 bg-success rounded-full mt-2 flex-shrink-0"></div>
                          <div>
                            <p className="font-medium text-sm">0 GDR Citations</p>
                            <p className="text-xs text-muted-foreground">Complete elimination of psychiatric documentation issues</p>
                          </div>
                        </div>
                        <div className="flex items-start space-x-3 p-3 bg-success/5 rounded-lg border border-success/20">
                          <div className="w-2 h-2 bg-success rounded-full mt-2 flex-shrink-0"></div>
                          <div>
                            <p className="font-medium text-sm">&lt;48 Hour H&P Turnaround</p>
                            <p className="text-xs text-muted-foreground">Rapid physician response improving care coordination</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Separator className="my-6" />

                  {/* Detailed Metrics */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4 flex items-center">
                      <BarChart3 className="w-5 h-5 text-primary mr-2" />
                      Detailed Performance Metrics
                    </h3>
                    
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs md:text-sm min-w-[600px]">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-3 px-2 font-medium">Metric</th>
                            <th className="text-center py-3 px-2 font-medium">Before Serion</th>
                            <th className="text-center py-3 px-2 font-medium">After Serion</th>
                            <th className="text-center py-3 px-2 font-medium">Improvement</th>
                            <th className="text-center py-3 px-2 font-medium">Timeline</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y">
                          <tr>
                            <td className="py-3 px-2 font-medium">30-Day Readmissions</td>
                            <td className="text-center py-3 px-2">
                              <Badge variant="outline" className="text-destructive border-destructive/20 text-xs">24%</Badge>
                            </td>
                            <td className="text-center py-3 px-2">
                              <Badge variant="outline" className="text-success border-success/20 text-xs">9%</Badge>
                            </td>
                            <td className="text-center py-3 px-2">
                              <Badge variant="outline" className="text-success border-success/20 text-xs">-62.5%</Badge>
                            </td>
                            <td className="text-center py-3 px-2 text-muted-foreground">8 months</td>
                          </tr>
                          <tr>
                            <td className="py-3 font-medium">CMS Star Rating</td>
                            <td className="text-center py-3">
                              <Badge variant="outline" className="text-destructive border-destructive/20">2 Stars</Badge>
                            </td>
                            <td className="text-center py-3">
                              <Badge variant="outline" className="text-success border-success/20">4 Stars</Badge>
                            </td>
                            <td className="text-center py-3">
                              <Badge variant="outline" className="text-success border-success/20">+2 Stars</Badge>
                            </td>
                            <td className="text-center py-3 text-muted-foreground">8 months</td>
                          </tr>
                          <tr>
                            <td className="py-3 font-medium">GDR-Related Citations</td>
                            <td className="text-center py-3">
                              <Badge variant="outline" className="text-destructive border-destructive/20">2-3/Survey</Badge>
                            </td>
                            <td className="text-center py-3">
                              <Badge variant="outline" className="text-success border-success/20">0</Badge>
                            </td>
                            <td className="text-center py-3">
                              <Badge variant="outline" className="text-success border-success/20">-100%</Badge>
                            </td>
                            <td className="text-center py-3 text-muted-foreground">3 months</td>
                          </tr>
                          <tr>
                            <td className="py-3 font-medium">H&P Turnaround Time</td>
                            <td className="text-center py-3">
                              <Badge variant="outline" className="text-destructive border-destructive/20">72+ Hours</Badge>
                            </td>
                            <td className="text-center py-3">
                              <Badge variant="outline" className="text-success border-success/20">&lt;48 Hours</Badge>
                            </td>
                            <td className="text-center py-3">
                              <Badge variant="outline" className="text-success border-success/20">-33%</Badge>
                            </td>
                            <td className="text-center py-3 text-muted-foreground">2 months</td>
                          </tr>
                          <tr>
                            <td className="py-3 font-medium">Documentation Completion</td>
                            <td className="text-center py-3">
                              <Badge variant="outline" className="text-destructive border-destructive/20">Variable</Badge>
                            </td>
                            <td className="text-center py-3">
                              <Badge variant="outline" className="text-success border-success/20">100%</Badge>
                            </td>
                            <td className="text-center py-3">
                              <Badge variant="outline" className="text-success border-success/20">Complete</Badge>
                            </td>
                            <td className="text-center py-3 text-muted-foreground">1 month</td>
                          </tr>
                          <tr>
                            <td className="py-3 font-medium">Call Frequency Reduction</td>
                            <td className="text-center py-3">
                              <Badge variant="outline" className="text-destructive border-destructive/20">Baseline</Badge>
                            </td>
                            <td className="text-center py-3">
                              <Badge variant="outline" className="text-success border-success/20">-60%</Badge>
                            </td>
                            <td className="text-center py-3">
                              <Badge variant="outline" className="text-success border-success/20">Significant</Badge>
                            </td>
                            <td className="text-center py-3 text-muted-foreground">3 months</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Additional Case Studies */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-12">
                Additional Facility Success Stories
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card className="shadow-trust hover-lift animate-fade-up">
                  <CardHeader>
                    <CardTitle className="text-lg">Assisted Living Facilities</CardTitle>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Building className="w-4 h-4" />
                      80-bed ALF
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div className="p-3 bg-primary/5 rounded-lg">
                          <div className="text-2xl font-bold text-primary">100%</div>
                          <p className="text-xs text-muted-foreground">GDR Compliance</p>
                        </div>
                        <div className="p-3 bg-success/5 rounded-lg">
                          <div className="text-2xl font-bold text-success">0</div>
                          <p className="text-xs text-muted-foreground">Psychiatric Tags</p>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Specialized psychiatric oversight eliminated all GDR-related citations 
                        and improved behavioral health outcomes within 4 months.
                      </p>
                      <Button variant="outline" size="sm" className="w-full" onClick={() => window.location.href = '/contact'}>
                        VIEW FULL CASE STUDY
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-trust hover-lift">
                  <CardHeader>
                    <CardTitle className="text-lg">Rehabilitation Hospital - Weekend Coverage</CardTitle>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Building className="w-4 h-4" />
                      60-bed Rehab
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div className="p-3 bg-primary/5 rounded-lg">
                          <div className="text-2xl font-bold text-primary">45%</div>
                          <p className="text-xs text-muted-foreground">Transfer Reduction</p>
                        </div>
                        <div className="p-3 bg-success/5 rounded-lg">
                          <div className="text-2xl font-bold text-success">24/7</div>
                          <p className="text-xs text-muted-foreground">Coverage</p>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Reliable weekend and evening coverage reduced unnecessary 
                        transfers and improved patient satisfaction scores.
                      </p>
                      <Button variant="outline" size="sm" className="w-full" onClick={() => window.location.href = '/contact'}>
                        VIEW FULL CASE STUDY
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Disclaimer */}
        <section className="py-8 bg-muted/50">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-sm text-muted-foreground">
                <strong>Disclaimer:</strong> The results presented were accomplished during our engagements with partner facilities and are reflective of our commitment to excellence. Actual results may vary based on facility-specific circumstances, patient populations, and implementation of recommended protocols. These case studies represent historical performance improvements achieved through our physician-led healthcare services.
              </p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Achieve Similar Results?
            </h2>
            <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
              Schedule a comprehensive facility assessment to identify opportunities 
              for improvement and develop a customized transformation plan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
               <Button variant="assessment" size="default" className="bg-gradient-to-r from-amber-400 to-yellow-500 text-black hover:from-amber-500 hover:to-yellow-600 font-semibold text-xs sm:text-sm h-12 px-4" onClick={() => window.location.href = '/contact'}>
                 <div className="text-center leading-tight">
                   Get Free Facility<br />Assessment
                 </div>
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

export default CaseStudies;