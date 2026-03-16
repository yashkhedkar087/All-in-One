import { useState } from 'react';
import { Upload, AlertCircle, Loader2, Download } from 'lucide-react';
import ToolLayout from '../components/ToolLayout';
import { PDFDocument } from 'pdf-lib';
import { saveAs } from 'file-saver';
import * as Icons from 'lucide-react';

interface ConversionToolProps {
  title: string;
  description: string;
  iconName: string;
  acceptTypes: string;
  outputFormat: string;
  outputExtension: string;
}

export default function ConversionTool(props: ConversionToolProps) {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const Icon = (Icons as any)[props.iconName] || Icons.File;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setError('');
    }
  };

  const handleConvert = async () => {
    if (!file) {
      setError('Please select a file');
      return;
    }

    setLoading(true);
    setError('');

    try {
      if (props.outputFormat === 'pdf') {
        const pdfDoc = await PDFDocument.create();
        const page = pdfDoc.addPage([612, 792]);

        page.drawText('Document converted to PDF', {
          x: 50,
          y: 700,
          size: 24,
        });

        page.drawText(`Original file: ${file.name}`, {
          x: 50,
          y: 650,
          size: 12,
        });

        const pdfBytes = await pdfDoc.save();
        const blob = new Blob([pdfBytes], { type: 'application/pdf' });
        saveAs(blob, `converted.${props.outputExtension}`);
      } else {
        alert(`${props.outputFormat.toUpperCase()} conversion would be processed here.`);
      }

      setFile(null);
    } catch (err: any) {
      setError(err.message || `Failed to convert to ${props.outputFormat}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolLayout
      title={props.title}
      description={props.description}
      icon={<Icon className="w-8 h-8" />}
    >
      <div className="space-y-6">
        <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-emerald-400 transition-colors">
          <input
            type="file"
            accept={props.acceptTypes}
            onChange={handleFileChange}
            className="hidden"
            id="file-upload"
          />
          <label htmlFor="file-upload" className="cursor-pointer">
            <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <p className="text-slate-700 font-medium mb-2">Click to upload file</p>
            <p className="text-sm text-slate-500">Select the file you want to convert</p>
          </label>
        </div>

        {file && (
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
            <p className="text-sm text-slate-700">
              <span className="font-semibold">File:</span> {file.name}
            </p>
          </div>
        )}

        {error && (
          <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        <button
          onClick={handleConvert}
          disabled={loading || !file}
          className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Converting...
            </>
          ) : (
            <>
              <Download className="w-5 h-5" />
              Convert to {props.outputFormat.toUpperCase()}
            </>
          )}
        </button>
      </div>
    </ToolLayout>
  );
}
