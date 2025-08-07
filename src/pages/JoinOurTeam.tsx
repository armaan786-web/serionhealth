import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { Heart, Users, Clock } from "lucide-react";

const JoinOurTeam = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    zipCode: "",
    licenseStatus: "",
    preferredRoles: [] as string[],
    preferredLocations: [] as string[],
    currentlyWorking: "",
    resume: null as File | null,
    message: ""
  });

  const handleRoleChange = (role: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      preferredRoles: checked 
        ? [...prev.preferredRoles, role]
        : prev.preferredRoles.filter(r => r !== role)
    }));
  };

  const handleLocationChange = (location: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      preferredLocations: checked 
        ? [...prev.preferredLocations, location]
        : prev.preferredLocations.filter(l => l !== location)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.fullName || !formData.email || !formData.phone || !formData.zipCode) {
      toast({
        title: "Missing Required Fields",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Application Submitted!",
      description: "Thank you for your interest. We'll be in touch soon if your background matches an open role.",
    });

    // Reset form
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      zipCode: "",
      licenseStatus: "",
      preferredRoles: [],
      preferredLocations: [],
      currentlyWorking: "",
      resume: null,
      message: ""
    });
  };

  const preferredRoles = ["Full-Time", "Part-Time", "Weekend Coverage", "Float Coverage", "Site Lead"];
  const preferredLocations = ["Jacksonville", "Tampa", "Orlando", "Fort Myers", "Miami", "Other"];

  return (
    <AppLayout>
      <div className="min-h-screen">
        {/* Hero Banner */}
        <section className="bg-gradient-hero text-white py-16 sm:py-20 md:py-20">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex flex-wrap justify-center gap-2 mb-6">
                <Badge variant="outline" className="bg-white/10 text-white border-white/20 text-xs sm:text-sm">
                  <Heart className="w-3 h-3 mr-1" />
                  Career Opportunities
                </Badge>
                <Badge variant="outline" className="bg-white/10 text-white border-white/20 text-xs sm:text-sm">
                  <Users className="w-3 h-3 mr-1" />
                  Team Support
                </Badge>
                <Badge variant="outline" className="bg-white/10 text-white border-white/20 text-xs sm:text-sm">
                  <Clock className="w-3 h-3 mr-1" />
                  Flexible Scheduling
                </Badge>
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight">
                Join Our
                <br />
                <span className="text-primary-glow">Healthcare Team</span>
              </h1>
              
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 md:mb-8 text-white/90 max-w-3xl mx-auto px-4">
                Empower Your Clinical Career in Post-Acute Care. We're looking for Nurse Practitioners 
                and Physician Assistants who want more than a job - they want purpose.
              </p>

              <div className="flex flex-col gap-4 justify-center max-w-lg mx-auto px-4">
                <Button 
                  variant="assessment" 
                  size="default" 
                  className="bg-gradient-to-r from-amber-400 to-yellow-500 text-black hover:from-amber-500 hover:to-yellow-600 shadow-elevated text-xs sm:text-sm font-semibold h-12 px-4"
                  onClick={() => document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <div className="text-center leading-tight">
                    Apply<br />Now
                  </div>
                  <Heart className="ml-2 h-3 w-3 sm:h-4 sm:w-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        <div className="py-8 md:py-16">
          <div className="container mx-auto px-4 md:px-6 max-w-4xl">
            <div className="text-center mb-8 md:mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 md:mb-6">
                Build Your Career with Purpose
              </h2>
              <div className="max-w-3xl mx-auto">
                <p className="text-base md:text-lg text-muted-foreground mb-6">
                  Serion Health is redefining post-acute care - one patient, one facility, and one provider at a time. 
                  We're looking for Nurse Practitioners and Physician Assistants who want more than a job - they want purpose.
                </p>
                <p className="text-base md:text-lg text-muted-foreground">
                  If you're passionate about survey-ready care, teamwork, and autonomy backed by support - we want to hear from you.
                </p>
              </div>
            </div>

          {/* Benefits Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12">
            <Card className="shadow-trust">
              <CardHeader className="text-center pb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg text-primary">Purpose-Driven Care</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-sm text-muted-foreground">
                  Make a real difference in patient outcomes and facility excellence
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-trust">
              <CardHeader className="text-center pb-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Users className="w-6 h-6 text-secondary" />
                </div>
                <CardTitle className="text-lg text-secondary">Team Support</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-sm text-muted-foreground">
                  Collaborative environment with physician-led clinical support
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-trust">
              <CardHeader className="text-center pb-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Clock className="w-6 h-6 text-accent" />
                </div>
                <CardTitle className="text-lg text-accent">Flexible Scheduling</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-sm text-muted-foreground">
                  Full-time, part-time, and coverage options available
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Application Form */}
          <Card id="application-form" className="shadow-trust">
            <CardHeader>
              <CardTitle className="text-xl md:text-2xl text-center">Application Form</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Required Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      value={formData.fullName}
                      onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="zipCode">Zip Code *</Label>
                    <Input
                      id="zipCode"
                      value={formData.zipCode}
                      onChange={(e) => setFormData(prev => ({ ...prev, zipCode: e.target.value }))}
                      required
                    />
                  </div>
                </div>

                {/* License Status */}
                <div className="space-y-2">
                  <Label>License Status</Label>
                  <Select value={formData.licenseStatus} onValueChange={(value) => setFormData(prev => ({ ...prev, licenseStatus: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select license status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="out-of-state">Out of State</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Preferred Roles */}
                <div className="space-y-3">
                  <Label>Preferred Role(s)</Label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {preferredRoles.map((role) => (
                      <div key={role} className="flex items-center space-x-2">
                        <Checkbox
                          id={role}
                          checked={formData.preferredRoles.includes(role)}
                          onCheckedChange={(checked) => handleRoleChange(role, checked as boolean)}
                        />
                        <Label htmlFor={role} className="text-sm font-normal">
                          {role}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Preferred Locations */}
                <div className="space-y-3">
                  <Label>Preferred Location(s)</Label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {preferredLocations.map((location) => (
                      <div key={location} className="flex items-center space-x-2">
                        <Checkbox
                          id={location}
                          checked={formData.preferredLocations.includes(location)}
                          onCheckedChange={(checked) => handleLocationChange(location, checked as boolean)}
                        />
                        <Label htmlFor={location} className="text-sm font-normal">
                          {location}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Currently Working */}
                <div className="space-y-3">
                  <Label>Currently Working in a Facility-Based Role?</Label>
                  <RadioGroup
                    value={formData.currentlyWorking}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, currentlyWorking: value }))}
                    className="flex gap-6"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="yes" id="working-yes" />
                      <Label htmlFor="working-yes">Yes</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="no" id="working-no" />
                      <Label htmlFor="working-no">No</Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Resume Upload */}
                <div className="space-y-2">
                  <Label htmlFor="resume">Upload Resume / CV</Label>
                  <Input
                    id="resume"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => setFormData(prev => ({ ...prev, resume: e.target.files?.[0] || null }))}
                    className="file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-medium file:bg-muted file:text-muted-foreground hover:file:bg-muted/80"
                  />
                  <p className="text-xs text-muted-foreground">Accepts: PDF, Word documents</p>
                </div>

                {/* Brief Message */}
                <div className="space-y-2">
                  <Label htmlFor="message">Brief Message</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                    placeholder="Tell us why you're interested in joining Serion Health..."
                    maxLength={250}
                    rows={4}
                  />
                  <p className="text-xs text-muted-foreground">
                    {formData.message.length}/250 characters
                  </p>
                </div>

                {/* Consent Text */}
                <div className="border-t pt-6 space-y-4">
                  <p className="text-sm text-muted-foreground">
                    By submitting this form, you acknowledge that Serion Health may share your interest with 
                    affiliated provider teams if aligned with open roles.
                  </p>
                  <p className="text-xs text-muted-foreground">
                    <strong>Privacy Note:</strong> We do not share or sell your data. Your information will only be used 
                    to evaluate your interest in working with Serion Health. No recruiters. No bots. Real people will respond.
                  </p>
                </div>

                {/* Submit Button */}
                <Button type="submit" size="lg" className="w-full md:w-auto">
                  Submit My Interest ➤
                </Button>
              </form>
            </CardContent>
          </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default JoinOurTeam;