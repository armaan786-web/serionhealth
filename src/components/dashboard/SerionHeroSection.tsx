import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Star, Clock, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import heroImage from "@/assets/nursing-home-sunrise.jpg";

export const SerionHeroSection = () => {
  return (
    <section className="relative min-h-[65vh] overflow-hidden">
      {/* Background Image with Gradient Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-hero opacity-90" />

      <div className="relative z-10 container mx-auto px-4 py-6 lg:py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header Badges */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6 justify-center">
            <Badge variant="secondary" className="text-sm font-medium px-4 py-2 bg-white/90 text-black shadow-lg">
              <CheckCircle className="w-4 h-4 mr-2" />
              Licensed Healthcare Provider
            </Badge>
            <Badge variant="outline" className="text-sm font-medium px-4 py-2 bg-white/90 border-white border-2 text-black shadow-lg">
              <Star className="w-4 h-4 mr-2 text-primary" />
              Survey-Ready Excellence
            </Badge>
          </div>

          {/* Main Content */}
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl lg:text-6xl font-playfair font-bold mb-4 animate-fade-in">
              <span className="text-white font-extrabold">Physician-Led.</span>{" "}
              <span className="text-white font-extrabold">Outcome-Driven.</span>{" "}
              <span className="text-white font-extrabold">Survey-Ready.</span>
            </h1>
            
            <p className="text-base sm:text-lg lg:text-xl text-white mb-6 max-w-4xl mx-auto leading-relaxed animate-fade-up font-medium">
              Transform your facility with <span className="font-bold text-white">37% readmission reduction</span>, 
              <span className="font-bold text-white"> 2★ to 4★ CMS transformations</span>, and 
              <span className="font-bold text-white"> 100% documentation compliance</span> in under 48 hours.
            </p>

            {/* CTA Buttons */}
            <div className="flex justify-center mb-8">
              <Button 
                size="lg" 
                className="text-lg px-8 py-4 bg-primary hover:bg-primary/90 text-white font-bold shadow-xl hover:shadow-2xl animate-scale-in transform hover:scale-105 transition-all duration-300"
                onClick={() => window.location.href = '/contact'}
              >
                Transform Your Facility Now
              </Button>
            </div>
          </div>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
            <Card className="bg-gradient-to-br from-emerald-500 to-emerald-600 backdrop-blur-md border-white/30 border-2 shadow-xl animate-fade-up hover-lift">
              <CardContent className="p-4 text-center">
                <div className="flex items-center justify-center mb-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">62.5%</h3>
                <p className="text-white font-semibold text-sm">Readmission Reduction</p>
                <p className="text-xs text-white/80 mt-1">Average across all facilities</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-amber-500 to-yellow-500 backdrop-blur-md border-white/30 border-2 shadow-xl animate-fade-up hover-lift" style={{ animationDelay: '0.1s' }}>
              <CardContent className="p-4 text-center">
                <div className="flex items-center justify-center mb-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <Star className="w-5 h-5 text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">2★ → 4★</h3>
                <p className="text-white font-semibold text-sm">CMS Rating Excellence</p>
                <p className="text-xs text-white/80 mt-1">Proven transformation record</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-emerald-500 to-emerald-600 backdrop-blur-md border-white/30 border-2 shadow-xl animate-fade-up hover-lift" style={{ animationDelay: '0.2s' }}>
              <CardContent className="p-4 text-center">
                <div className="flex items-center justify-center mb-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">&lt;48hrs</h3>
                <p className="text-white font-semibold text-sm">Survey Readiness</p>
                <p className="text-xs text-white/80 mt-1">100% documentation compliance</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};