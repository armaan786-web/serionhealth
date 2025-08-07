import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const navigationItems = [
  { title: "Home", url: "/" },
  { title: "About Us", url: "/about-us" },
  { title: "Our Services", url: "/services" },
  { title: "Facilities We Serve", url: "/facilities-we-serve" },
  { title: "Case Studies", url: "/case-studies" },
  { title: "Insights", url: "/insights" },
  { title: "Resources", url: "/resources" },
  { title: "Join Our Team", url: "/join-our-team" },
  { title: "Contact", url: "/contact" },
];

export function HeaderNav() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const getNavCls = ({ isActive }: { isActive: boolean }) =>
    isActive 
      ? "text-primary font-medium border-b-2 border-primary pb-1" 
      : "text-foreground hover:text-primary transition-colors";

  return (
    <header className="h-16 flex items-center justify-between px-4 md:px-6 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      {/* Logo */}
      <div className="flex items-center space-x-3">
        <img 
          src="/lovable-uploads/95374c5b-243e-4968-a8b8-f84d8d05178b.png" 
          alt="Serion Health Logo" 
          className="w-10 h-10 object-contain"
        />
        <div className="hidden sm:block">
          <h1 className="text-lg font-semibold text-primary">Serion Health</h1>
          <p className="text-xs text-muted-foreground">Physician-Led • Outcome-Driven • Survey-Ready</p>
        </div>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden lg:flex items-center space-x-6">
        {navigationItems.map((item) => (
          <NavLink
            key={item.title}
            to={item.url}
            end
            className={getNavCls}
          >
            {item.title}
          </NavLink>
        ))}
      </nav>

      {/* CTA Button and Mobile Menu Toggle */}
      <div className="flex items-center gap-2 sm:gap-3">
        <Button 
          size="sm" 
          className="bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-warm text-xs px-2 sm:px-3 py-1 hidden md:flex h-10" 
          onClick={() => window.location.href = '/contact'}
        >
          <Mail className="w-3 h-3 mr-1 flex-shrink-0" />
          <div className="text-center leading-tight">
            <div className="hidden lg:block">Request Free</div>
            <div className="hidden lg:block">Facility Assessment</div>
            <div className="lg:hidden">Assessment</div>
          </div>
        </Button>

        {/* Mobile Menu Toggle */}
        <Button
          variant="ghost"
          size="sm"
          className="lg:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-16 left-0 right-0 bg-background border-b lg:hidden">
          <nav className="flex flex-col p-4 space-y-3">
            {navigationItems.map((item) => (
              <NavLink
                key={item.title}
                to={item.url}
                end
                className={({ isActive }) => 
                  `px-3 py-2 rounded-md ${isActive 
                    ? "bg-primary/10 text-primary font-medium" 
                    : "text-foreground hover:bg-muted"
                  }`
                }
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.title}
              </NavLink>
            ))}
            <Button 
              size="sm" 
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground mt-3" 
              onClick={() => {
                window.location.href = '/contact';
                setIsMobileMenuOpen(false);
              }}
            >
              <Mail className="w-4 h-4 mr-2" />
              Request Assessment
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}