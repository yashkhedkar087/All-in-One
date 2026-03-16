import { useState } from 'react';
import { Crop, Upload, Loader2, AlertCircle, Download } from 'lucide-react';
import ToolLayout from '../components/ToolLayout';
import { PDFDocument } from 'pdf-lib';
import { saveAs } from 'file-saver';

export default function CropPDF() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [cropAmount, setCropAmount] = useState(10);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setError('');
    }
  };

  const handleCrop = async () => {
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

      pages.forEach((page) => {
        const { width, height } = page.getSize();
        const crop = cropAmount;

        page.setCropBox(crop, crop, width - crop, height - crop);
      });

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      saveAs(blob, `cropped-${file.name}`);

      setFile(null);
    } catch (err: any) {
      setError(err.message || 'Failed to crop PDF');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolLayout
      title="Crop PDF"
      description="Crop margins of PDF documents or select specific areas"
      icon={<Crop className="w-8 h-8" />}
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
            <p className="text-sm text-slate-500">Select the PDF you want to crop</p>
          </label>
        </div>

        {file && (
          <div className="space-y-4">
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
              <p className="text-sm text-slate-700">
                <span className="font-semibold">File:</span> {file.name}
              </p>
            </div>

            <div>
              <label htmlFor="crop-amount" className="block text-sm font-medium text-slate-700 mb-2">
                Crop Amount from Margins: {cropAmount}px
              </label>
              <input
                id="crop-amount"
                type="range"
                min="0"
                max="100"
                value={cropAmount}
                onChange={(e) => setCropAmount(parseInt(e.target.value))}
                className="w-full"
              />
              <p className="text-xs text-slate-500 mt-2">Higher values remove more from the margins</p>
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
          onClick={handleCrop}
          disabled={loading || !file}
          className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Cropping PDF...
            </>
          ) : (
            <>
              <Download className="w-5 h-5" />
              Crop PDF
            </>
          )}
        </button>
      </div>
    </ToolLayout>
  );
}
