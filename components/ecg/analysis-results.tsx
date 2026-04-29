'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, AlertCircle } from 'lucide-react';

interface AnalysisResultsProps {
  analysis: {
    heartRate: number;
    heartRateVariability: number;
    qrsComplex: number;
    prInterval: number;
    qtInterval: number;
    diagnosis: string;
    confidence: number;
    signalQuality: number;
  };
}

export function AnalysisResults({ analysis }: AnalysisResultsProps) {
  const isNormal = analysis.diagnosis === 'Normal Sinus Rhythm';

  return (
    <div className="space-y-6">
      {/* Diagnosis Card */}
      <Card className={isNormal ? 'border-green-200 bg-green-50/50' : 'border-yellow-200 bg-yellow-50/50'}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {isNormal ? (
              <CheckCircle className="w-6 h-6 text-green-600" />
            ) : (
              <AlertCircle className="w-6 h-6 text-yellow-600" />
            )}
            {analysis.diagnosis}
          </CardTitle>
          <CardDescription>Confidence: {(analysis.confidence * 100).toFixed(1)}%</CardDescription>
        </CardHeader>
      </Card>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <MetricCard
          label="Heart Rate"
          value={`${Math.round(analysis.heartRate)} bpm`}
          normal={analysis.heartRate >= 60 && analysis.heartRate <= 100}
          range="60-100 bpm"
        />
        <MetricCard
          label="Heart Rate Variability"
          value={`${Math.round(analysis.heartRateVariability)} ms`}
          normal={analysis.heartRateVariability > 15}
          range="&gt;15 ms"
        />
        <MetricCard
          label="QRS Complex"
          value={`${Math.round(analysis.qrsComplex)} ms`}
          normal={analysis.qrsComplex >= 80 && analysis.qrsComplex <= 120}
          range="80-120 ms"
        />
        <MetricCard
          label="PR Interval"
          value={`${Math.round(analysis.prInterval)} ms`}
          normal={analysis.prInterval >= 120 && analysis.prInterval <= 200}
          range="120-200 ms"
        />
        <MetricCard
          label="QT Interval"
          value={`${Math.round(analysis.qtInterval)} ms`}
          normal={analysis.qtInterval >= 330 && analysis.qtInterval <= 430}
          range="330-430 ms"
        />
        <MetricCard
          label="Signal Quality"
          value={`${(analysis.signalQuality * 100).toFixed(1)}%`}
          normal={analysis.signalQuality > 0.8}
          range="&gt;80%"
        />
      </div>

      {/* Reference Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">ECG Parameters Reference</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground space-y-2">
          <p>
            <strong>Heart Rate (HR):</strong> Number of heartbeats per minute. Normal range is 60-100 bpm at rest.
          </p>
          <p>
            <strong>Heart Rate Variability (HRV):</strong> Variation in time between heartbeats. Higher values indicate better cardiovascular health.
          </p>
          <p>
            <strong>QRS Complex:</strong> Duration of ventricular depolarization. Normal range is 80-120 ms.
          </p>
          <p>
            <strong>PR Interval:</strong> Time from atrial to ventricular depolarization. Normal range is 120-200 ms.
          </p>
          <p>
            <strong>QT Interval:</strong> Duration of ventricular depolarization and repolarization. Normal range is 330-430 ms.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

interface MetricCardProps {
  label: string;
  value: string;
  normal: boolean;
  range: string;
}

function MetricCard({ label, value, normal, range }: MetricCardProps) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-2">{label}</p>
            <p className="text-2xl font-bold text-foreground">{value}</p>
            <p className="text-xs text-muted-foreground mt-1">Normal: {range}</p>
          </div>
          {normal && <Badge className="bg-green-100 text-green-800">Normal</Badge>}
          {!normal && <Badge className="bg-yellow-100 text-yellow-800">Abnormal</Badge>}
        </div>
      </CardContent>
    </Card>
  );
}
