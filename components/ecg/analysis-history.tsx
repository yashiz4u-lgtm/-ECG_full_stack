'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useAuth } from '@/lib/auth-context';
import { Badge } from '@/components/ui/badge';
import { Eye } from 'lucide-react';

interface AnalysisHistoryItem {
  upload: {
    id: string;
    fileName: string;
    uploadedAt: string;
  };
  analysis: {
    id: string;
    diagnosis: string;
    heartRate: number;
  } | null;
}

export function AnalysisHistory() {
  const [history, setHistory] = useState<AnalysisHistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { token } = useAuth();

  useEffect(() => {
    fetchHistory();
  }, [token]);

  const fetchHistory = async () => {
    if (!token) return;

    try {
      setIsLoading(true);
      const response = await fetch('/api/ecg/history', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) throw new Error('Failed to fetch history');

      const data = await response.json();
      setHistory(data.history);
    } catch (error) {
      console.error('Error fetching history:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getDiagnosisBadgeColor = (diagnosis: string) => {
    if (diagnosis === 'Normal Sinus Rhythm') {
      return 'bg-green-100 text-green-800';
    }
    return 'bg-yellow-100 text-yellow-800';
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Analysis History</CardTitle>
          <CardDescription>Your previous ECG analyses</CardDescription>
        </div>
        <Button onClick={fetchHistory} variant="outline" size="sm" disabled={isLoading}>
          {isLoading ? 'Refreshing...' : 'Refresh'}
        </Button>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="text-center py-8 text-muted-foreground">Loading history...</div>
        ) : history.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No analyses yet. Upload an ECG file to get started.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>File Name</TableHead>
                  <TableHead>Diagnosis</TableHead>
                  <TableHead>Heart Rate</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {history.map((item) => (
                  <TableRow key={item.upload.id}>
                    <TableCell className="font-medium">{item.upload.fileName}</TableCell>
                    <TableCell>
                      {item.analysis ? (
                        <Badge className={getDiagnosisBadgeColor(item.analysis.diagnosis)}>
                          {item.analysis.diagnosis}
                        </Badge>
                      ) : (
                        <span className="text-muted-foreground">Pending</span>
                      )}
                    </TableCell>
                    <TableCell>
                      {item.analysis ? `${Math.round(item.analysis.heartRate)} bpm` : '-'}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {formatDate(item.upload.uploadedAt)}
                    </TableCell>
                    <TableCell className="text-right">
                      <Link href={`/analysis/${item.analysis?.id}`}>
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                          <span className="sr-only">View analysis</span>
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
