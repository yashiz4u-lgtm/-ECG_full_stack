import { db } from './db';

/**
 * Mock ECG Analysis Service
 * In production, this would call real ML models or AI services
 */

export interface ECGAnalysisResult {
  heartRate: number;
  heartRateVariability: number;
  qrsComplex: number;
  prInterval: number;
  qtInterval: number;
  diagnosis: string;
  confidence: number;
  signalQuality: number;
  abnormalities: string[];
}

export async function analyzeECG(fileData: string): Promise<ECGAnalysisResult> {
  // Simulate API processing time
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // Mock analysis based on data characteristics
  const dataLength = fileData.length;
  const seed = dataLength % 100;

  // Generate realistic mock ECG parameters
  const baseHeartRate = 60 + seed;
  const heartRate = baseHeartRate + Math.floor(Math.random() * 30 - 15);

  // Determine diagnosis based on heart rate
  let diagnosis = 'Normal Sinus Rhythm';
  let abnormalities: string[] = [];

  if (heartRate > 100) {
    diagnosis = 'Sinus Tachycardia';
    abnormalities.push('Elevated heart rate');
  } else if (heartRate < 60) {
    diagnosis = 'Sinus Bradycardia';
    abnormalities.push('Low heart rate');
  }

  // Random chance of detecting other abnormalities
  if (Math.random() > 0.7) {
    abnormalities.push('ST segment elevation');
  }
  if (Math.random() > 0.8) {
    abnormalities.push('T wave inversion');
  }

  const confidence = 0.85 + Math.random() * 0.14; // 85-99%
  const signalQuality = 0.75 + Math.random() * 0.24; // 75-99%

  return {
    heartRate,
    heartRateVariability: 20 + Math.random() * 40, // ms
    qrsComplex: 80 + Math.random() * 40, // ms
    prInterval: 120 + Math.random() * 60, // ms
    qtInterval: 340 + Math.random() * 80, // ms
    diagnosis,
    confidence: Math.round(confidence * 10000) / 10000,
    signalQuality: Math.round(signalQuality * 10000) / 10000,
    abnormalities,
  };
}

export async function processECGUpload(
  userId: string,
  fileName: string,
  fileData: string
): Promise<{
  upload: any;
  analysis: any;
}> {
  // Save upload
  const upload = await db.createUpload(userId, fileName, fileData);

  // Analyze ECG
  const analysisResult = await analyzeECG(fileData);

  // Save analysis
  const analysis = await db.createAnalysis(upload.id, userId, {
    heartRate: analysisResult.heartRate,
    heartRateVariability: analysisResult.heartRateVariability,
    qrsComplex: analysisResult.qrsComplex,
    prInterval: analysisResult.prInterval,
    qtInterval: analysisResult.qtInterval,
    diagnosis: analysisResult.diagnosis,
    confidence: analysisResult.confidence,
    signalQuality: analysisResult.signalQuality,
  });

  return {
    upload,
    analysis,
  };
}

export async function getECGHistory(userId: string): Promise<
  Array<{
    upload: any;
    analysis: any;
  }>
> {
  const uploads = await db.getUploadsByUserId(userId);
  const analyses = await db.getAnalysesByUserId(userId);

  const history = uploads.map((upload) => {
    const analysis = analyses.find((a) => a.uploadId === upload.id);
    return {
      upload,
      analysis,
    };
  });

  return history.sort((a, b) => b.upload.uploadedAt.getTime() - a.upload.uploadedAt.getTime());
}

export async function getAnalysisDetails(analysisId: string): Promise<any> {
  // This would query the database for a specific analysis
  // For now, we'll return a mock detailed analysis
  return {
    id: analysisId,
    detailedReport: 'Comprehensive ECG analysis available in full report',
    waveformData: generateMockWaveformData(),
  };
}

export function generateMockWaveformData(): number[] {
  // Generate mock ECG waveform data for visualization
  const data: number[] = [];
  const points = 1000;

  for (let i = 0; i < points; i++) {
    const t = (i / points) * 4 * Math.PI;
    // Simulated ECG waveform with P, QRS, T waves
    const pWave = 0.1 * Math.sin(t - Math.PI / 2) * Math.exp(-Math.pow(t - Math.PI / 2, 2) / 0.3);
    const qrsWave = 1.2 * Math.sin(t) * Math.exp(-Math.pow(t - Math.PI, 2) / 0.08);
    const tWave = 0.4 * Math.sin(t + Math.PI / 2) * Math.exp(-Math.pow(t - 2.5 * Math.PI, 2) / 0.3);
    const noise = (Math.random() - 0.5) * 0.05;

    data.push(pWave + qrsWave + tWave + noise);
  }

  return data;
}
