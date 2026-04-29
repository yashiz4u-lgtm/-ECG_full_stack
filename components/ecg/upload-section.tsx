'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/lib/auth-context';
import { Upload, CheckCircle, AlertCircle } from 'lucide-react';

interface UploadSectionProps {
  onUploadComplete?: () => void;
}

export function UploadSection({ onUploadComplete }: UploadSectionProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { token } = useAuth();

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    if (!token) {
      setStatus('error');
      setMessage('Not authenticated');
      return;
    }

    const file = files[0];
    setIsUploading(true);
    setStatus('idle');
    setMessage('Processing ECG...');

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/ecg/upload', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Upload failed');
      }

      setStatus('success');
      setMessage('ECG analysis complete! File: ' + file.name);
      if (onUploadComplete) {
        setTimeout(onUploadComplete, 1500);
      }
    } catch (error: any) {
      setStatus('error');
      setMessage(error.message || 'Upload failed');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleUpload(e.dataTransfer.files);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleUpload(e.target.files);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload ECG File</CardTitle>
        <CardDescription>Drag and drop your ECG file or click to select</CardDescription>
      </CardHeader>
      <CardContent>
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer ${
            isDragging
              ? 'border-primary bg-primary/5'
              : 'border-muted-foreground/25 hover:border-muted-foreground/50'
          }`}
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,.txt,.dat,.ecg,.xml"
            onChange={handleFileSelect}
            disabled={isUploading}
            className="hidden"
          />

          <Upload className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
          <h3 className="font-semibold text-foreground mb-2">
            {isUploading ? 'Processing...' : 'Select ECG File'}
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            Supported formats: CSV, TXT, DAT, ECG, XML
          </p>

          {status === 'success' && (
            <div className="flex items-center gap-2 text-green-600 text-sm justify-center">
              <CheckCircle className="w-4 h-4" />
              {message}
            </div>
          )}

          {status === 'error' && (
            <div className="flex items-center gap-2 text-red-600 text-sm justify-center">
              <AlertCircle className="w-4 h-4" />
              {message}
            </div>
          )}

          {status === 'idle' && message && (
            <p className="text-sm text-muted-foreground">{message}</p>
          )}

          <Button
            type="button"
            disabled={isUploading}
            className="mt-4"
            onClick={() => fileInputRef.current?.click()}
          >
            {isUploading ? 'Uploading...' : 'Choose File'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
