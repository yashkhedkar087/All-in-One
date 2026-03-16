import { useState } from 'react';
import { Scan, Camera, Loader2, AlertCircle, Download, X } from 'lucide-react';
import ToolLayout from '../components/ToolLayout';
import { PDFDocument } from 'pdf-lib';
import { saveAs } from 'file-saver';

export default function ScanToPDF() {
  const [scans, setScans] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files).filter(file =>
        file.type.startsWith('image/')
      );
      setScans(prev => [...prev, ...newFiles]);
      setError('');
    }
  };

  const removeScan = (index: number) => {
    setScans(prev => prev.filter((_, i) => i !== index));
  };

  const handleConvert = async () => {
    if (scans.length === 0) {
      setError('Please add at least one scanned document');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const pdfDoc = await PDFDocument.create();

      for (const scan of scans) {
        const arrayBuffer = await scan.arrayBuffer();

        let image;
        if (scan.type === 'image/png') {
          image = await pdfDoc.embedPng(arrayBuffer);
        } else {
          image = await pdfDoc.embedJpg(arrayBuffer);
        }

        const page = pdfDoc.addPage([image.width, image.height]);
        page.drawImage(image, {
          x: 0,
          y: 0,
          width: image.width,
          height: image.height,
        });
      }

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      saveAs(blob, 'scanned-document.pdf');

      setScans([]);
    } catch (err: any) {
      setError(err.message || 'Failed to create PDF from scans');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolLayout
      title="Scan to PDF"
      description="Capture document scans from your device and send them to PDF"
      icon={<Scan className="w-8 h-8" />}
    >
      <div className="space-y-6">
        <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-emerald-400 transition-colors">
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileChange}
            className="hidden"
            id="scan-upload"
          />
          <label htmlFor="scan-upload" className="cursor-pointer">
            <Camera className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <p className="text-slate-700 font-medium mb-2">Click to upload scanned images</p>
            <p className="text-sm text-slate-500">Take photos or upload scans from your device</p>
          </label>
        </div>

        {scans.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-semibold text-slate-800">Scanned Documents ({scans.length})</h3>
            <div className="grid grid-cols-2 gap-3">
              {scans.map((scan, index) => (
                <div key={index} className="relative group">
                  <img
                    src={URL.createObjectURL(scan)}
                    alt={`Scan ${index + 1}`}
                    className="w-full h-32 object-cover rounded-lg border-2 border-slate-200"
                  />
                  <button
                    onClick={() => removeScan(index)}
                    className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity p-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <p className="text-xs text-slate-600 mt-1 truncate">{scan.name}</p>
                </div>
              ))}
            </div>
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
          disabled={loading || scans.length === 0}
          className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Creating PDF...
            </>
          ) : (
            <>
              <Download className="w-5 h-5" />
              Create PDF
            </>
          )}
        </button>
      </div>
    </ToolLayout>
  );
}
