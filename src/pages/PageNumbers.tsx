import { useState } from 'react';
import { Hash, Upload, Loader2, AlertCircle, Download } from 'lucide-react';
import ToolLayout from '../components/ToolLayout';
import { PDFDocument, rgb } from 'pdf-lib';
import { saveAs } from 'file-saver';

export default function PageNumbers() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [position, setPosition] = useState<'bottom-right' | 'bottom-center' | 'bottom-left'>('bottom-right');
  const [fontSize, setFontSize] = useState(12);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setError('');
    }
  };

  const handleAddPageNumbers = async () => {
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

      pages.forEach((page, index) => {
        const { width, height } = page.getSize();
        const pageNumber = (index + 1).toString();

        let x = width - 50;
        if (position === 'bottom-center') x = width / 2 - 10;
        if (position === 'bottom-left') x = 50;

        page.drawText(pageNumber, {
          x,
          y: 30,
          size: fontSize,
          color: rgb(0, 0, 0),
        });
      });

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      saveAs(blob, `numbered-${file.name}`);

      setFile(null);
    } catch (err: any) {
      setError(err.message || 'Failed to add page numbers');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolLayout
      title="Page Numbers"
      description="Add page numbers into PDFs with ease. Choose positions and typography"
      icon={<Hash className="w-8 h-8" />}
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
            <p className="text-sm text-slate-500">Select the PDF you want to add page numbers</p>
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
              <label className="block text-sm font-medium text-slate-700 mb-3">
                Page Number Position
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['bottom-left', 'bottom-center', 'bottom-right'] as const).map((pos) => (
                  <button
                    key={pos}
                    onClick={() => setPosition(pos)}
                    className={`p-3 rounded-lg border-2 transition-all text-sm ${
                      position === pos
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-300'
                    }`}
                  >
                    {pos === 'bottom-left' && '↙ Left'}
                    {pos === 'bottom-center' && '↓ Center'}
                    {pos === 'bottom-right' && '↘ Right'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="font-size" className="block text-sm font-medium text-slate-700 mb-2">
                Font Size: {fontSize}px
              </label>
              <input
                id="font-size"
                type="range"
                min="8"
                max="24"
                value={fontSize}
                onChange={(e) => setFontSize(parseInt(e.target.value))}
                className="w-full"
              />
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
          onClick={handleAddPageNumbers}
          disabled={loading || !file}
          className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Adding Page Numbers...
            </>
          ) : (
            <>
              <Download className="w-5 h-5" />
              Add Page Numbers
            </>
          )}
        </button>
      </div>
    </ToolLayout>
  );
}
