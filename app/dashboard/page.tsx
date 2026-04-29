'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { UploadSection } from '@/components/ecg/upload-section';
import { AnalysisHistory } from '@/components/ecg/analysis-history';
import { Heart, LogOut, Activity } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const router = useRouter();
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/auth/login');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Heart className="w-12 h-12 text-primary mx-auto mb-4 animate-pulse" />
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <Heart className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold text-foreground">ECG-DigitizeNet</span>
          </Link>
          
          <div className="flex items-center gap-4">
            <div className="text-sm text-muted-foreground">
              Welcome, <span className="font-semibold text-foreground">{user?.name}</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                logout();
                router.push('/');
              }}
              className="gap-2"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">ECG Analysis Dashboard</h1>
          <p className="text-muted-foreground">Upload and analyze your ECG files with AI-powered insights</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Upload Section */}
            <UploadSection onUploadComplete={() => setRefreshKey((k) => k + 1)} />

            {/* Quick Start Guide */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" />
                  Quick Start Guide
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">1. Prepare Your ECG File</h4>
                    <p className="text-sm text-muted-foreground">
                      Ensure your ECG file is in one of the supported formats: CSV, TXT, DAT, ECG, or XML.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">2. Upload File</h4>
                    <p className="text-sm text-muted-foreground">
                      Drag and drop your file in the upload section or click to browse.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">3. Review Analysis</h4>
                    <p className="text-sm text-muted-foreground">
                      View detailed ECG analysis with heart rate, waveform parameters, and AI diagnosis in seconds.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">4. Access History</h4>
                    <p className="text-sm text-muted-foreground">
                      All your analyses are saved and accessible from the history panel on the right.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div>
            <AnalysisHistory key={refreshKey} />
          </div>
        </div>
      </div>
    </main>
  );
}
