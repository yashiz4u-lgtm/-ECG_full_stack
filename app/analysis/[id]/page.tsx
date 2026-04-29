'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { AnalysisResults } from '@/components/ecg/analysis-results';
import { ECGChart } from '@/components/visualization/ecg-chart';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, ArrowLeft, Download } from 'lucide-react';
import Link from 'next/link';
import { generateMockWaveformData } from '@/lib/ecg-service';

export default function AnalysisPage() {
  const params = useParams();
  const router = useRouter();
  const { token, isAuthenticated, isLoading } = useAuth();
  const [analysis, setAnalysis] = useState<any>(null);
  const [waveformData, setWaveformData] = useState<number[]>([]);
  const [pageLoading, setPageLoading] = useState(true);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/auth/login');
    }
  }, [isAuthenticated, isLoading, router]);

  useEffect(() => {
    if (!token || !params.id) return;

    const fetchAnalysis = async () => {
      try {
        setPageLoading(true);
        const response = await fetch(`/api/ecg/analysis/${params.id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) throw new Error('Failed to fetch analysis');

        const data = await response.json();
        setAnalysis(data.analysis);
        
        // Generate or fetch waveform data
        const waveform = generateMockWaveformData();
        setWaveformData(waveform);
      } catch (error) {
        console.error('Error fetching analysis:', error);
      } finally {
        setPageLoading(false);
      }
    };

    fetchAnalysis();
  }, [token, params.id]);

  if (isLoading || pageLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Heart className="w-12 h-12 text-primary mx-auto mb-4 animate-pulse" />
          <p>Loading analysis...</p>
        </div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <main className="min-h-screen bg-background">
        <header className="border-b border-border">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back to Dashboard
              </Button>
            </Link>
          </div>
        </header>
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <p className="text-muted-foreground">Analysis not found</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/dashboard">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6 text-primary" />
            <span className="font-semibold text-foreground">ECG Analysis Report</span>
          </div>
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="w-4 h-4" />
            Download
          </Button>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Title */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">ECG Analysis Results</h1>
          <p className="text-muted-foreground">
            Analysis Date: {new Date(analysis.analysisDate).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
        </div>

        {/* Waveform Chart */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>ECG Waveform</CardTitle>
          </CardHeader>
          <CardContent>
            <ECGChart data={waveformData} />
          </CardContent>
        </Card>

        {/* Analysis Results */}
        <AnalysisResults analysis={analysis} />

        {/* Download Section */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Export Report</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4 flex-wrap">
              <Button variant="outline" className="gap-2">
                <Download className="w-4 h-4" />
                Download as PDF
              </Button>
              <Button variant="outline" className="gap-2">
                <Download className="w-4 h-4" />
                Download as CSV
              </Button>
              <Button variant="outline" className="gap-2">
                <Download className="w-4 h-4" />
                Share Results
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
