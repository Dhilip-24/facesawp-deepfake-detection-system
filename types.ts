
export interface DetectionResult {
  isDeepfake: boolean;
  confidence: number;
  analysis: string;
  metadata?: {
    pixelAnomalies: number;
    lightingInconsistency: number;
    motionBlurArtifacts: number;
  };
}

export interface MetricData {
  name: string;
  value: number;
  color: string;
}

export enum FileType {
  IMAGE = 'image',
  VIDEO = 'video',
  AUDIO = 'audio',
  CAMERA = 'camera'
}

export interface ReviewItem {
  id: string;
  type: FileType;
  preview: string;
  mimeType: string;
  result: DetectionResult;
  timestamp: number;
  status: 'pending' | 'approved' | 'rejected';
}
