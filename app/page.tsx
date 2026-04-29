import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Zap, Shield, Activity } from 'lucide-react';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold text-foreground">ECG-DigitizeNet</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/auth/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/auth/signup">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 py-24 sm:py-32">
        <div className="text-center space-y-6">
          <h1 className="text-5xl sm:text-6xl font-bold text-foreground tracking-tight text-balance">
            Advanced ECG Digitization with AI-Powered Analysis
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Upload ECG images, let our advanced AI analyze them, and get instant clinical insights with 3D heart visualization.
          </p>
          <div className="flex gap-4 justify-center flex-wrap pt-4">
            <Link href="/auth/signup">
              <Button size="lg" className="gap-2">
                <Heart className="w-5 h-5" />
                Start Free Trial
              </Button>
            </Link>
            <Link href="#features">
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-6xl mx-auto px-4 py-20 border-t border-border">
        <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Why Choose ECG-DigitizeNet?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureCard
            icon={<Zap className="w-8 h-8" />}
            title="Instant Analysis"
            description="Get ECG analysis results in seconds with AI-powered processing"
          />
          <FeatureCard
            icon={<Heart className="w-8 h-8" />}
            title="3D Visualization"
            description="View interactive 3D heart models with detailed parameter analysis"
          />
          <FeatureCard
            icon={<Activity className="w-8 h-8" />}
            title="Comprehensive Reports"
            description="Access detailed clinical reports with professional insights"
          />
          <FeatureCard
            icon={<Shield className="w-8 h-8" />}
            title="Secure & Private"
            description="Your data is encrypted and stored securely with full privacy protection"
          />
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-6xl mx-auto px-4 py-20 border-t border-border">
        <h2 className="text-4xl font-bold text-foreground mb-12 text-center">How It Works</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <StepCard step={1} title="Upload" description="Upload your ECG image or file in any supported format" />
          <StepCard step={2} title="Analyze" description="Our AI instantly processes and analyzes your ECG data" />
          <StepCard step={3} title="Review" description="Get detailed insights and 3D visualizations of results" />
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-6xl mx-auto px-4 py-20 border-t border-border">
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg border border-primary/20 p-12 text-center space-y-6">
          <h2 className="text-3xl font-bold text-foreground">Ready to Analyze Your ECGs?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Join healthcare professionals using ECG-DigitizeNet for accurate and efficient ECG analysis.
          </p>
          <Link href="/auth/signup">
            <Button size="lg" className="gap-2">
              <Heart className="w-5 h-5" />
              Start Your Free Account
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4 mt-20">
        <div className="max-w-6xl mx-auto text-center text-muted-foreground text-sm">
          <p>&copy; 2024 ECG-DigitizeNet. Advanced ECG Analysis Platform.</p>
        </div>
      </footer>
    </main>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Card className="hover:border-primary/50 transition-colors">
      <CardContent className="pt-6 space-y-4">
        <div className="text-primary">{icon}</div>
        <h3 className="font-semibold text-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}

function StepCard({ step, title, description }: { step: number; title: string; description: string }) {
  return (
    <div className="text-center space-y-4">
      <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg mx-auto">
        {step}
      </div>
      <h3 className="text-xl font-semibold text-foreground">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}
