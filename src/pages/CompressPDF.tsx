import { useState } from 'react';
import { FileArchive, Upload, Loader2, AlertCircle, Download } from 'lucide-react';
import ToolLayout from '../components/ToolLayout';
import { PDFDocument } from 'pdf-lib';
import { saveAs } from 'file-saver';

export default function CompressPDF() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [originalSize, setOriginalSize] = useState(0);
  const [compressedSize, setCompressedSize] = useState(0);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setOriginalSize(selectedFile.size);
      setCompressedSize(0);
      setError('');
    }
  };

  const handleCompress = async () => {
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
      for (const page of pages) {
        const { width, height } = page.getSize();
        page.scale(0.9, 0.9);
      }

      const compressedPdfBytes = await pdfDoc.save();
      const blob = new Blob([compressedPdfBytes], { type: 'application/pdf' });

      setCompressedSize(blob.size);
      saveAs(blob, `compressed-${file.name}`);
      setFile(null);
    } catch (err: any) {
      setError(err.message || 'Failed to compress PDF');
    } finally {
      setLoading(false);
    }
  };

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <ToolLayout
      title="Compress PDF"
      description="Reduce file size while optimizing for maximal PDF quality"
      icon={<FileArchive className="w-8 h-8" />}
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
            <p className="text-sm text-slate-500">Select the PDF you want to compress</p>
          </label>
        </div>

        {file && (
          <div className="space-y-3">
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
              <p className="text-sm text-slate-700 mb-2">
                <span className="font-semibold">File:</span> {file.name}
              </p>
              <p className="text-sm text-slate-600">
                <span className="font-semibold">Original Size:</span> {formatBytes(originalSize)}
              </p>
              {compressedSize > 0 && (
                <>
                  <p className="text-sm text-emerald-600 mt-2">
                    <span className="font-semibold">Compressed Size:</span> {formatBytes(compressedSize)}
                  </p>
                  <p className="text-sm text-emerald-600">
                    <span className="font-semibold">Reduction:</span> {Math.round((1 - compressedSize / originalSize) * 100)}%
                  </p>
                </>
              )}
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
          onClick={handleCompress}
          disabled={loading || !file}
          className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Compressing PDF...
            </>
          ) : (
            <>
              <Download className="w-5 h-5" />
              Compress PDF
            </>
          )}
        </button>
      </div>
    </ToolLayout>
  );
}
