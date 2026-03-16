import { useState } from 'react';
import { RotateCw, Upload, Loader2, AlertCircle, Download } from 'lucide-react';
import ToolLayout from '../components/ToolLayout';
import { PDFDocument, degrees } from 'pdf-lib';
import { saveAs } from 'file-saver';

export default function RotatePDF() {
  const [file, setFile] = useState<File | null>(null);
  const [rotation, setRotation] = useState(90);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setError('');
    }
  };

  const handleRotate = async () => {
    if (!file) {
      setError('Please select a PDF file');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      const pages = pdfDoc.getPages();

      pages.forEach(page => {
        page.setRotation(degrees(rotation));
      });

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      saveAs(blob, `rotated-${file.name}`);

      setFile(null);
    } catch (err: any) {
      setError(err.message || 'Failed to rotate PDF');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolLayout
      title="Rotate PDF"
      description="Rotate your PDFs the way you need them"
      icon={<RotateCw className="w-8 h-8" />}
    >
      <div className="space-y-6">
        <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-emerald-400 transition-colors">
          <input
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className="hidden"
            id="pdf-upload"
          />
          <label htmlFor="pdf-upload" className="cursor-pointer">
            <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <p className="text-slate-700 font-medium mb-2">Click to upload PDF file</p>
            <p className="text-sm text-slate-500">Select the PDF you want to rotate</p>
          </label>
        </div>

        {file && (
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
            <p className="text-sm text-slate-700">
              <span className="font-semibold">File:</span> {file.name}
            </p>
          </div>
        )}

        <div className="space-y-3">
          <label className="block text-sm font-medium text-slate-700">
            Rotation Angle
          </label>
          <div className="grid grid-cols-4 gap-3">
            {[90, 180, 270, 360].map((angle) => (
              <button
                key={angle}
                onClick={() => setRotation(angle)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  rotation === angle
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-300'
                }`}
              >
                <RotateCw className="w-6 h-6 mx-auto mb-2" />
                <span className="text-sm font-semibold">{angle}°</span>
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        <button
          onClick={handleRotate}
          disabled={loading || !file}
          className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Rotating PDF...
            </>
          ) : (
            <>
              <Download className="w-5 h-5" />
              Rotate PDF
            </>
          )}
        </button>
      </div>
    </ToolLayout>
  );
}
