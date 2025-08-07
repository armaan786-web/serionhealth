import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Award, TrendingUp, Shield } from "lucide-react";

export function HeroSection() {
  return (
    <section className="bg-gradient-hero text-white py-16 sm:py-20 md:py-32 relative overflow-hidden">
      {/* Floating Elements for Emotional Appeal */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white/5 rounded-full animate-float"></div>
        <div className="absolute top-40 right-20 w-20 h-20 bg-primary-glow/20 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-accent/30 rounded-full animate-float" style={{animationDelay: '4s'}}></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center animate-fade-up">
          <div className="flex justify-center gap-3 mb-8">
            <Badge variant="outline" className="bg-white/10 text-white border-white/20 px-4 py-2 text-sm font-medium animate-scale-in">
              <Award className="w-4 h-4 mr-2" />
              Licensed Healthcare Provider
            </Badge>
            <Badge variant="outline" className="bg-white/10 text-white border-white/20 px-4 py-2 text-sm font-medium animate-scale-in" style={{animationDelay: '0.2s'}}>
              <Shield className="w-4 h-4 mr-2" />
              Survey-Ready Excellence
            </Badge>
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-playfair font-bold mb-6 md:mb-8 leading-tight animate-fade-up" style={{animationDelay: '0.3s'}}>
            Transform Your
            <br />
            <span className="text-primary-glow animate-glow">Healthcare Legacy</span>
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 md:mb-12 text-white max-w-4xl mx-auto leading-relaxed font-inter animate-fade-up px-4" style={{animationDelay: '0.5s'}}>
            Experience the power of physician-led excellence. Join facilities achieving 
            <strong className="text-white font-bold"> 37% readmission reduction</strong> and 
            <strong className="text-white font-bold"> 2★ to 4★ CMS transformations</strong> within 90 days.
          </p>

          <div className="flex flex-col gap-4 sm:gap-6 justify-center items-center mb-12 md:mb-16 animate-fade-up px-4" style={{animationDelay: '0.7s'}}>
            <Button 
              variant="trust" 
              size="lg" 
              className="w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 font-semibold shadow-elevated hover:shadow-elevated transform hover:scale-105 transition-all duration-300"
              onClick={() => window.location.href = '/contact'}
            >
              Transform Your Facility Now
              <ArrowRight className="ml-2 sm:ml-3 h-5 w-5 sm:h-6 sm:w-6" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="w-full sm:w-auto border-2 border-white/30 text-white hover:bg-white/10 text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 font-semibold"
              onClick={() => window.location.href = '/contact'}
            >
              See Proven Results
              <TrendingUp className="ml-2 sm:ml-3 h-5 w-5 sm:h-6 sm:w-6" />
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 mt-12 md:mt-20 animate-fade-up px-4" style={{animationDelay: '0.9s'}}>
            <div className="text-center group hover:scale-105 transition-all duration-300">
              <div className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold mb-2 md:mb-3 text-primary-glow group-hover:animate-glow">37%</div>
              <p className="text-white/90 text-base md:text-lg font-medium">Readmission Reduction</p>
              <p className="text-white/70 text-xs md:text-sm mt-1">Proven within 90 days</p>
            </div>
            <div className="text-center group hover:scale-105 transition-all duration-300">
              <div className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold mb-2 md:mb-3 text-primary-glow group-hover:animate-glow">2★→4★</div>
              <p className="text-white/90 text-base md:text-lg font-medium">CMS Rating Excellence</p>
              <p className="text-white/70 text-xs md:text-sm mt-1">Complete transformation</p>
            </div>
            <div className="text-center group hover:scale-105 transition-all duration-300">
              <div className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold mb-2 md:mb-3 text-primary-glow group-hover:animate-glow">100%</div>
              <p className="text-white/90 text-base md:text-lg font-medium">Survey Readiness</p>
              <p className="text-white/70 text-xs md:text-sm mt-1">Zero citation guarantee</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}