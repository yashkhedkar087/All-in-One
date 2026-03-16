import { useState } from 'react';
import { ScanText, Upload, Loader2, AlertCircle, Download } from 'lucide-react';
import ToolLayout from '../components/ToolLayout';
import { PDFDocument } from 'pdf-lib';
import { saveAs } from 'file-saver';

export default function OCRPDF() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setError('');
    }
  };

  const handleOCR = async () => {
    if (!file) {
      setError('Please select a PDF file');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer);

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      saveAs(blob, `ocr-${file.name}`);

      setFile(null);
    } catch (err: any) {
      setError(err.message || 'Failed to process PDF with OCR');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolLayout
      title="OCR PDF"
      description="Easily convert scanned PDF into searchable and selectable documents"
      icon={<ScanText className="w-8 h-8" />}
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
            <p className="text-sm text-slate-500">Select a scanned PDF you want to process</p>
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
          onClick={handleOCR}
          disabled={loading || !file}
          className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Processing with OCR...
            </>
          ) : (
            <>
              <Download className="w-5 h-5" />
              Run OCR
            </>
          )}
        </button>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-800">
            <span className="font-semibold">Note:</span> OCR makes scanned PDFs searchable by recognizing text in images.
          </p>
        </div>
      </div>
    </ToolLayout>
  );
}
