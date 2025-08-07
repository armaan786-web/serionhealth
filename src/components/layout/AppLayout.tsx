import { HeaderNav } from "@/components/ui/header-nav";

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col w-full">
      <HeaderNav />
      
      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t bg-muted/30 py-8">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <img 
                  src="/lovable-uploads/95374c5b-243e-4968-a8b8-f84d8d05178b.png" 
                  alt="Serion Health Logo" 
                  className="w-8 h-8 object-contain"
                />
                <h3 className="font-semibold text-primary">Serion Health</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Physician-led post-acute care transforming Florida facilities with proven outcomes and survey-ready excellence.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-3">Quick Links</h4>
              <div className="space-y-2 text-sm">
                <a href="/services" className="block text-muted-foreground hover:text-secondary transition-colors">
                  Our Services
                </a>
                <a href="/about-us" className="block text-muted-foreground hover:text-secondary transition-colors">
                  About Us
                </a>
                <a href="/case-studies" className="block text-muted-foreground hover:text-secondary transition-colors">
                  Results
                </a>
                <a href="/contact" className="block text-muted-foreground hover:text-secondary transition-colors">
                  Contact
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-medium mb-3">Services</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Medical Director Services</p>
                <p>Psychiatry & GDR</p>
                <p>Survey Preparation</p>
                <p>Weekend Coverage</p>
              </div>
            </div>
            <div>
              <h4 className="font-medium mb-3">Contact Info</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>📞 Contact for Assessment</p>
                <p>✉️ info@serionhealth.com</p>
                <p>📍 Statewide Florida Coverage</p>
              </div>
            </div>
          </div>
          <div className="border-t mt-8 pt-4 text-center text-sm text-muted-foreground">
            © 2024 Serion Health. All rights reserved. | <a href="/privacy-policy" className="hover:text-secondary">Privacy Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}