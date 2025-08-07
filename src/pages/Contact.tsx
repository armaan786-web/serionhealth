import React, { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Users,
  Building,
  CheckCircle,
  Calendar,
  FileCheck,
  ArrowUp,
  Stethoscope,
  Shield,
  Award
} from "lucide-react";

const serviceOptions = [
  "Acute Care Services",
  "Medicare Compliance Visits", 
  "Wound Care",
  "Psychiatry",
  "Chronic Care Management (CCM)",
  "Annual Wellness Visits (AWV)",
  "24/7 Coverage",
  "Telemedicine"
];

const Contact = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    facilityName: "",
    facilityType: "",
    bedCount: "",
    location: "",
    position: "",
    services: [] as string[],
    priority: "",
    challenges: "",
    message: "",
    privacy: false,
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [id]: type === "checkbox"
        ? (e.target as HTMLInputElement).checked
        : value,
    }));
  };

  // Handle select changes
  const handleSelect = (field: string, value: string) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Handle services checkbox
  const handleServiceChange = (service: string, checked: boolean) => {
    setForm((prev) => ({
      ...prev,
      services: checked
        ? [...prev.services, service]
        : prev.services.filter((s) => s !== service),
    }));
  };

  // Handle form submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.privacy) {
      setMessage("You must agree to the privacy policy.");
      return;
    }
    setLoading(true);
    setMessage("");
    console.log("Form data:", JSON.stringify(form, null, 2)); // <-- This will log the form data as a formatted JSON string
    try {
      const response = await fetch("http://localhost:5000/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (response.ok) {
        setMessage("Email sent successfully!");
      } else {
        setMessage("Failed to send email.");
      }
    } catch {
      setMessage("Error sending email.");
    }
    setLoading(false);
  };

  return (
    <AppLayout>
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="bg-gradient-hero text-white py-16 sm:py-20 md:py-20">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex flex-wrap justify-center gap-2 mb-6">
                <Badge variant="outline" className="bg-white/10 text-white border-white/20 text-xs sm:text-sm">
                  <Phone className="w-3 h-3 mr-1" />
                  Free Assessment
                </Badge>
                <Badge variant="outline" className="bg-white/10 text-white border-white/20 text-xs sm:text-sm">
                  <Calendar className="w-3 h-3 mr-1" />
                  24-Hour Response
                </Badge>
                <Badge variant="outline" className="bg-white/10 text-white border-white/20 text-xs sm:text-sm">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  No Obligation
                </Badge>
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight">
                Ready to Transform
                <br />
                <span className="text-primary-glow">Your Healthcare Delivery?</span>
              </h1>
              
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 md:mb-8 text-white/90 max-w-3xl mx-auto px-4">
                Schedule your complimentary facility assessment and discover how Serion Health 
                can enhance your compliance, reduce readmissions, and improve survey outcomes.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Form & Information */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 md:gap-12">
                {/* Contact Form */}
                <Card className="shadow-trust hover:shadow-medical transition-all duration-300 hover-scale transform">
                  <CardHeader className="p-4 md:p-6">
                    <CardTitle className="text-xl md:text-2xl text-primary">Get Your Free Facility Assessment</CardTitle>
                    <p className="text-sm md:text-base text-muted-foreground">
                      Complete this form to schedule your personalized healthcare consultation
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-4 md:space-y-6 p-4 md:p-6">
                    <form onSubmit={handleSubmit}>
                      {/* Personal Information */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First Name *</Label>
                          <Input id="firstName" value={form.firstName} onChange={handleChange} required className="h-10 md:h-11" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name *</Label>
                          <Input id="lastName" value={form.lastName} onChange={handleChange} required className="h-10 md:h-11" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input id="email" type="email" value={form.email} onChange={handleChange} required className="h-10 md:h-11" />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input id="phone" type="tel" value={form.phone} onChange={handleChange} required className="h-10 md:h-11" />
                      </div>

                      {/* Facility Information */}
                      <Separator />
                      
                      <div className="space-y-2">
                        <Label htmlFor="facilityName">Facility Name *</Label>
                        <Input id="facilityName" value={form.facilityName} onChange={handleChange} required />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="facilityType">Facility Type *</Label>
                          <Select onValueChange={(v) => handleSelect("facilityType", v)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select facility type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="snf">Skilled Nursing Facility (SNF)</SelectItem>
                              <SelectItem value="alf">Assisted Living Facility (ALF)</SelectItem>
                              <SelectItem value="memory-care">Memory Care Unit</SelectItem>
                              <SelectItem value="behavioral">Behavioral Health Unit</SelectItem>
                              <SelectItem value="rehab">Inpatient Rehab</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="bedCount">Number of Beds</Label>
                          <Select onValueChange={(v) => handleSelect("bedCount", v)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select bed count" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="20-50">20-50 beds</SelectItem>
                              <SelectItem value="51-100">51-100 beds</SelectItem>
                              <SelectItem value="101-200">101-200 beds</SelectItem>
                              <SelectItem value="200+">200+ beds</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="location">Facility Location *</Label>
                        <Input id="location" value={form.location} onChange={handleChange} required />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="position">Your Position *</Label>
                        <Select onValueChange={(v) => handleSelect("position", v)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your position" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="administrator">Administrator</SelectItem>
                            <SelectItem value="don">Director of Nursing</SelectItem>
                            <SelectItem value="ceo">CEO/Owner</SelectItem>
                            <SelectItem value="clinical-director">Clinical Director</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <Separator />
                      {/* Services of Interest */}
                      <div className="space-y-3">
                        <Label>Services of Interest (Select all that apply)</Label>
                        <div className="grid grid-cols-1 gap-3">
                          {serviceOptions.map((service) => (
                            <div key={service} className="flex items-center space-x-2">
                              <Checkbox
                                id={service}
                                checked={form.services.includes(service)}
                                onCheckedChange={(checked) => handleServiceChange(service, !!checked)}
                              />
                              <Label htmlFor={service} className="text-sm">{service}</Label>
                            </div>
                          ))}
                        </div>
                      </div>
                      {/* Priority and Timeline */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="priority">Implementation Priority</Label>
                          <Select onValueChange={(v) => handleSelect("priority", v)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select priority" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="immediate">Immediate (Within 30 days)</SelectItem>
                              <SelectItem value="short-term">Short-term (1-3 months)</SelectItem>
                              <SelectItem value="long-term">Long-term (3+ months)</SelectItem>
                              <SelectItem value="exploring">Just exploring options</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="challenges">Primary Challenge</Label>
                          <Select onValueChange={(v) => handleSelect("challenges", v)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select main challenge" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="readmissions">High readmission rates</SelectItem>
                              <SelectItem value="survey">Survey preparation</SelectItem>
                              <SelectItem value="coverage">Weekend/evening coverage</SelectItem>
                              <SelectItem value="compliance">Compliance concerns</SelectItem>
                              <SelectItem value="staffing">Staffing challenges</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="message">Additional Information</Label>
                        <Textarea
                          id="message"
                          value={form.message}
                          onChange={handleChange}
                          placeholder="Tell us about your specific needs, current challenges, or any questions you have..."
                          rows={4}
                        />
                      </div>
                      {/* Privacy Agreement */}
                      <div className="flex items-start space-x-2">
                        <Checkbox
                          id="privacy"
                          checked={form.privacy}
                          onCheckedChange={(checked) => handleChange({
                            target: {
                              id: "privacy",
                              value: "",
                              type: "checkbox",
                              checked: !!checked,
                            } as any,
                          } as any)}
                          required
                        />
                        <Label htmlFor="privacy" className="text-sm">
                          I agree to be contacted by Serion Health regarding this assessment and understand 
                          that this information will be used to provide personalized recommendations. *
                        </Label>
                      </div>
                      <Button className="w-full" size="lg" type="submit" disabled={loading}>
                        {loading ? "Sending..." : "Schedule My Free Assessment"}
                      </Button>
                      {message && <p className="text-xs text-center text-muted-foreground">{message}</p>}
                    </form>
                  </CardContent>
                </Card>

                {/* Contact Information & Benefits */}
                <div className="space-y-8">
                  {/* Contact Info */}
                  <Card className="shadow-trust">
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Phone className="w-5 h-5 text-primary mr-2" />
                        Direct Contact Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="flex items-start space-x-3">
                        <Phone className="w-5 h-5 text-primary mt-1" />
                        <div>
                          <p className="font-medium">Phone</p>
                          <p className="text-sm text-muted-foreground">(555) 847-3746</p>
                          <p className="text-xs text-muted-foreground">24/7 Emergency Line Available</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <Mail className="w-5 h-5 text-primary mt-1" />
                        <div>
                          <p className="font-medium">Email</p>
                          <p className="text-sm text-muted-foreground">info@serionhealth.com</p>
                          <p className="text-xs text-muted-foreground">Typical response within 4 hours</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <MapPin className="w-5 h-5 text-primary mt-1" />
                        <div>
                          <p className="font-medium">Service Areas</p>
                          <p className="text-sm text-muted-foreground">All of Florida</p>
                          <p className="text-xs text-muted-foreground">North, Central, South Florida coverage</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <Clock className="w-5 h-5 text-primary mt-1" />
                        <div>
                          <p className="font-medium">Business Hours</p>
                          <p className="text-sm text-muted-foreground">Monday - Friday: 8 AM - 6 PM</p>
                          <p className="text-xs text-muted-foreground">Emergency services: 24/7/365</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Assessment Benefits */}
                  <Card className="border-primary/20 bg-gradient-trust shadow-trust">
                    <CardHeader>
                      <CardTitle className="text-primary">What to Expect from Your Assessment</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-start space-x-3">
                          <CheckCircle className="w-5 h-5 text-success mt-1" />
                          <div>
                            <p className="font-medium">Comprehensive Facility Review</p>
                            <p className="text-sm text-muted-foreground">
                              Complete analysis of your current clinical operations, compliance status, 
                              and areas for improvement
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-start space-x-3">
                          <FileCheck className="w-5 h-5 text-success mt-1" />
                          <div>
                            <p className="font-medium">Customized Recommendations</p>
                            <p className="text-sm text-muted-foreground">
                              Tailored action plan based on your facility type, size, and specific challenges
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-start space-x-3">
                          <Users className="w-5 h-5 text-success mt-1" />
                          <div>
                            <p className="font-medium">ROI Analysis</p>
                            <p className="text-sm text-muted-foreground">
                              Clear projection of cost savings and revenue improvements based on your data
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-start space-x-3">
                          <Calendar className="w-5 h-5 text-success mt-1" />
                          <div>
                            <p className="font-medium">Implementation Timeline</p>
                            <p className="text-sm text-muted-foreground">
                              Step-by-step roadmap with realistic milestones and success metrics
                            </p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Quick Stats */}
                  <Card className="shadow-trust">
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Award className="w-5 h-5 text-primary mr-2" />
                        Proven Results
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-4 bg-primary/5 rounded-lg">
                          <div className="text-2xl font-bold text-primary">37%</div>
                          <p className="text-xs text-muted-foreground">Readmission Reduction</p>
                        </div>
                        <div className="text-center p-4 bg-success/5 rounded-lg">
                          <div className="text-2xl font-bold text-success">185+</div>
                          <p className="text-xs text-muted-foreground">Facilities Served</p>
                        </div>
                        <div className="text-center p-4 bg-medical-blue/5 rounded-lg">
                          <div className="text-2xl font-bold text-medical-blue">2★→4★</div>
                          <p className="text-xs text-muted-foreground">CMS Rating Improvement</p>
                        </div>
                        <div className="text-center p-4 bg-warning/5 rounded-lg">
                          <div className="text-2xl font-bold text-warning">100%</div>
                          <p className="text-xs text-muted-foreground">Documentation Complete</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Scroll to Top Button */}
        <Button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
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

export default Contact;