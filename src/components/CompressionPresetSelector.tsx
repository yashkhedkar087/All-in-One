import React from 'react';
import { Zap, Gauge, Sparkles } from 'lucide-react';

interface CompressionPreset {
  id: string;
  name: string;
  description: string;
  imageQuality: number;
  dpi: number;
  icon: React.ReactNode;
}

const PRESETS: CompressionPreset[] = [
  {
    id: 'extreme',
    name: 'Extreme',
    description: 'Smallest size (job portals, govt forms)',
    imageQuality: 40,
    dpi: 72,
    icon: <Zap className="w-5 h-5" />,
  },
  {
    id: 'recommended',
    name: 'Recommended',
    description: 'Balanced quality & size',
    imageQuality: 85,
    dpi: 150,
    icon: <Gauge className="w-5 h-5" />,
  },
  {
    id: 'high-quality',
    name: 'High Quality',
    description: 'Best visual quality',
    imageQuality: 95,
    dpi: 300,
    icon: <Sparkles className="w-5 h-5" />,
  },
];

interface CompressionPresetSelectorProps {
  selectedPreset: string;
  onPresetChange: (preset: CompressionPreset) => void;
  showCustom?: boolean;
}

export const CompressionPresetSelector: React.FC<CompressionPresetSelectorProps> = ({
  selectedPreset,
  onPresetChange,
  showCustom = true,
}) => {
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-slate-900">Compression Preset</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {PRESETS.map((preset) => (
          <button
            key={preset.id}
            onClick={() => onPresetChange(preset)}
            className={`p-4 rounded-lg border-2 transition-all text-left ${
              selectedPreset === preset.id
                ? 'border-emerald-500 bg-emerald-50'
                : 'border-slate-200 hover:border-emerald-300 bg-white'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={selectedPreset === preset.id ? 'text-emerald-600' : 'text-slate-600'}>
                {preset.icon}
              </div>
              <div>
                <p className="font-medium text-slate-900">{preset.name}</p>
                <p className="text-xs text-slate-600 mt-1">{preset.description}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {showCustom && (
        <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
          <p className="text-sm font-medium text-slate-900 mb-3">Custom Size Target</p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
            {[10, 20, 50, 100].map((size) => (
              <button
                key={size}
                className="py-2 px-3 bg-white border border-slate-200 rounded hover:border-emerald-400 text-sm font-medium text-slate-700 transition-colors"
              >
                {size}KB
              </button>
            ))}
            <input
              type="number"
              placeholder="Custom KB"
              className="py-2 px-3 border border-slate-200 rounded text-sm focus:outline-none focus:border-emerald-400"
            />
          </div>
        </div>
      )}
    </div>
  );
};
