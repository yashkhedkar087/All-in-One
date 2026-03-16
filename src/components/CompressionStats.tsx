import React from 'react';
import { TrendingDown, HardDrive } from 'lucide-react';

interface CompressionStatsProps {
  originalSize?: number;
  compressedSize?: number;
  originalDPI?: number;
  compressedDPI?: number;
  imageQuality?: number;
  processingTime?: number;
}

const formatBytes = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
};

export const CompressionStats: React.FC<CompressionStatsProps> = ({
  originalSize,
  compressedSize,
  originalDPI,
  compressedDPI,
  imageQuality,
  processingTime,
}) => {
  const reductionPercentage = originalSize && compressedSize
    ? Math.round(((originalSize - compressedSize) / originalSize) * 100)
    : 0;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg border border-slate-200">
      {originalSize && compressedSize && (
        <>
          <div className="space-y-1">
            <p className="text-xs text-slate-600 font-medium">Original Size</p>
            <p className="text-lg font-bold text-slate-900">{formatBytes(originalSize)}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-slate-600 font-medium">Compressed Size</p>
            <p className="text-lg font-bold text-emerald-600">{formatBytes(compressedSize)}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-slate-600 font-medium flex items-center gap-1">
              <TrendingDown className="w-3 h-3" /> Reduced
            </p>
            <p className="text-lg font-bold text-emerald-600">{reductionPercentage}%</p>
          </div>
        </>
      )}

      {imageQuality && (
        <div className="space-y-1">
          <p className="text-xs text-slate-600 font-medium">Image Quality</p>
          <p className="text-lg font-bold text-slate-900">{imageQuality}%</p>
        </div>
      )}

      {(originalDPI || compressedDPI) && (
        <div className="space-y-1">
          <p className="text-xs text-slate-600 font-medium">DPI</p>
          <p className="text-lg font-bold text-slate-900">
            {compressedDPI || originalDPI}
          </p>
        </div>
      )}

      {processingTime && (
        <div className="space-y-1">
          <p className="text-xs text-slate-600 font-medium">Processing Time</p>
          <p className="text-lg font-bold text-slate-900">{processingTime}ms</p>
        </div>
      )}
    </div>
  );
};
