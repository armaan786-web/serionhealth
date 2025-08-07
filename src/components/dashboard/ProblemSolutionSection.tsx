import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  AlertTriangle, 
  CheckCircle, 
  UserX, 
  FileX, 
  Clock, 
  TrendingDown,
  Shield,
  Award,
  Users,
  ClipboardCheck
} from "lucide-react";

const problems = [
  {
    icon: UserX,
    title: "Unreliable Medical Directors",
    description: "Absent during critical surveys, creating compliance risks and operational gaps"
  },
  {
    icon: FileX,
    title: "Persistent Documentation Issues",
    description: "Incomplete GDR documentation and psychiatric tags affecting survey outcomes"
  },
  {
    icon: Clock,
    title: "Inadequate Weekend Coverage",
    description: "Avoidable transfers due to poor after-hours medical oversight"
  },
  {
    icon: TrendingDown,
    title: "High Readmission Rates",
    description: "Missed labs, incomplete orders, and F841 compliance issues"
  }
];

const solutions = [
  {
    icon: Shield,
    title: "Physician-Led Compliance Oversight",
    description: "Expert-led audits and systematic compliance management ensuring survey readiness"
  },
  {
    icon: Award,
    title: "Specialized Psychiatric & GDR Support",
    description: "Board-certified psychiatrists providing comprehensive documentation and care oversight"
  },
  {
    icon: Users,
    title: "Reliable 24/7 Medical Coverage",
    description: "Consistent weekend and evening coverage preventing unnecessary transfers"
  },
  {
    icon: ClipboardCheck,
    title: "Survey-Ready Documentation",
    description: "100% completion rates with systematic quality assurance processes"
  }
];

export function ProblemSolutionSection() {
  return (
    <section className="py-20 bg-gradient-trust">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Addressing Your Facility's Critical Challenges
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Is your current medical provider exposing your facility to compliance risks and operational inefficiencies?
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Problems */}
          <div>
            <div className="flex items-center mb-8">
              <AlertTriangle className="w-8 h-8 text-destructive mr-3" />
              <h3 className="text-2xl font-bold text-foreground">Common Facility Challenges</h3>
            </div>
            <div className="space-y-4">
              {problems.map((problem, index) => (
                <Card key={index} className="border-destructive/20 bg-destructive/5 hover-smooth">
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <problem.icon className="w-5 h-5 text-destructive mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">{problem.title}</h4>
                        <p className="text-sm text-muted-foreground">{problem.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Solutions */}
          <div>
            <div className="flex items-center mb-8">
              <CheckCircle className="w-8 h-8 text-success mr-3" />
              <h3 className="text-2xl font-bold text-foreground">The Serion Advantage</h3>
            </div>
            <div className="space-y-4">
              {solutions.map((solution, index) => (
                <Card key={index} className="border-success/20 bg-success/5 hover-smooth">
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <solution.icon className="w-5 h-5 text-success mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">{solution.title}</h4>
                        <p className="text-sm text-muted-foreground">{solution.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center">
          <Card className="max-w-2xl mx-auto border-primary/20 bg-primary/5 shadow-medical hover-glow">
            <CardHeader>
              <CardTitle className="text-2xl text-primary">Ready to Transform Your Facility?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-6">
                Get a comprehensive assessment of your facility's compliance status, operational efficiency, 
                and improvement opportunities - completely free and with no commitment required.
              </p>
              <Button variant="medical" size="lg" className="shadow-elevated">
                Schedule Free Assessment Call
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}