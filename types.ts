
export interface AngleConfig {
  label: string;
  angle: number;
  description: string;
  resultUrl?: string;
  loading?: boolean;
  error?: string;
}

export type GenerationStatus = 'idle' | 'processing' | 'completed' | 'error';

export interface ImageRef {
  base64: string;
  mimeType: string;
}
