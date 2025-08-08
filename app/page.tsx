"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import AuthModal from '@/components/auth/auth-modal';
import { ChevronRight, Utensils, BarChart2, Zap } from 'lucide-react';

export default function Home() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [activeAuthTab, setActiveAuthTab] = useState<'login' | 'signup'>('login');
  const router = useRouter();

  const handleGetStarted = () => {
    setActiveAuthTab('signup');
    setIsAuthModalOpen(true);
  };

  const handleLogin = () => {
    setActiveAuthTab('login');
    setIsAuthModalOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="container py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent">
            <span className="text-lg font-bold text-white">H</span>
          </div>
          <span className="text-xl font-bold">health-E</span>
        </div>
        <Button variant="ghost" onClick={handleLogin}>Login</Button>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="container py-20 md:py-32 flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Track Calories With <span className="gradient-text">AI Precision</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Simply describe your food or snap a photo, and our AI instantly calculates calories and nutrition. Achieve your health goals with smart, effortless tracking.
            </p>
            <div className="flex gap-4 pt-4">
              <Button size="lg" onClick={handleGetStarted} className="gap-2">
                Get Started <ChevronRight size={18} />
              </Button>
              <Button variant="outline" size="lg" onClick={handleLogin}>
                Login
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              No credit card required • Free plan available
            </p>
          </div>
          
          <div className="flex-1 p-8 rounded-xl bg-gradient-to-br from-secondary to-secondary/30 border border-border/50 backdrop-blur-sm">
            <div className="w-full mx-auto relative rounded-lg overflow-hidden shadow-2xl">
              <div className="bg-card rounded-lg p-3 flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <div className="mx-auto text-sm font-medium">health-E Tracker</div>
                </div>
                
                <div className="bg-card border border-border p-4 rounded-lg mb-4">
                  <div className="bg-primary/10 text-primary-foreground p-3 rounded-lg mb-4 inline-block ml-auto mr-0">
                    I had avocado toast for breakfast with 2 eggs
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-semibold text-lg">Avocado Toast with 2 Eggs</h3>
                    <p className="text-sm text-muted-foreground">Based on standard servings:</p>
                    
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <div className="bg-primary/10 p-3 rounded-lg text-center">
                        <div className="text-xl font-bold text-primary">420</div>
                        <div className="text-xs text-muted-foreground">Calories</div>
                      </div>
                      <div className="bg-[hsl(var(--chart-3))])/10 p-3 rounded-lg text-center">
                        <div className="text-xl font-bold text-[hsl(var(--chart-3))]">22g</div>
                        <div className="text-xs text-muted-foreground">Protein</div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-[hsl(var(--chart-5))])/10 p-3 rounded-lg text-center">
                        <div className="text-xl font-bold text-[hsl(var(--chart-5))]">26g</div>
                        <div className="text-xs text-muted-foreground">Fats</div>
                      </div>
                      <div className="bg-[hsl(var(--chart-4))])/10 p-3 rounded-lg text-center">
                        <div className="text-xl font-bold text-[hsl(var(--chart-4))]">30g</div>
                        <div className="text-xs text-muted-foreground">Carbs</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="relative p-2 flex items-center bg-secondary rounded-lg">
                  <input 
                    type="text" 
                    className="flex-1 bg-transparent border-none outline-none text-sm" 
                    placeholder="Describe what you ate..." 
                  />
                  <button className="p-2 text-primary hover:text-primary/80 transition-colors">
                    <Zap size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Features */}
        <section className="container py-20 space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">
              Smart Features for Your Health Journey
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our AI-powered platform makes tracking your nutrition effortless and precise
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass-card p-6 rounded-xl space-y-4">
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                <Utensils className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Smart Food Recognition</h3>
              <p className="text-muted-foreground">
                Describe your meals in natural language or upload a photo, and our AI instantly identifies and analyzes nutritional content.
              </p>
            </div>
            
            <div className="glass-card p-6 rounded-xl space-y-4">
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                <BarChart2 className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Detailed Analytics</h3>
              <p className="text-muted-foreground">
                View comprehensive breakdowns of your calorie intake, macronutrients, and dietary patterns to optimize your nutrition.
              </p>
            </div>
            
            <div className="glass-card p-6 rounded-xl space-y-4">
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Personalized Goals</h3>
              <p className="text-muted-foreground">
                Set custom calorie and macronutrient targets based on your specific health goals, activity level, and dietary preferences.
              </p>
            </div>
          </div>
        </section>
        
        {/* CTA */}
        <section className="container py-20">
          <div className="glass-card p-8 md:p-12 rounded-xl text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              Start Your Health Journey Today
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Join thousands of users who have transformed their relationship with nutrition through AI-powered insights.
            </p>
            <Button size="lg" onClick={handleGetStarted} className="mt-4">
              Get Started for Free
            </Button>
          </div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="container py-8 border-t border-border/40">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent">
              <span className="text-sm font-bold text-white">H</span>
            </div>
            <span className="text-lg font-bold">health-E</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2025 health-E. All rights reserved.
          </p>
        </div>
      </footer>
      
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        defaultTab={activeAuthTab}
      />
    </div>
  );
}