import { useState } from 'react';
import { FileMinus, Upload, Loader2, AlertCircle, Download } from 'lucide-react';
import ToolLayout from '../components/ToolLayout';
import { PDFDocument } from 'pdf-lib';
import { saveAs } from 'file-saver';

export default function SplitPDF() {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [splitOption, setSplitOption] = useState<'all' | 'range'>('all');
  const [startPage, setStartPage] = useState(1);
  const [endPage, setEndPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setError('');

      try {
        const arrayBuffer = await selectedFile.arrayBuffer();
        const pdf = await PDFDocument.load(arrayBuffer);
        const count = pdf.getPageCount();
        setPageCount(count);
        setEndPage(count);
      } catch (err: any) {
        setError('Failed to load PDF file');
      }
    }
  };

  const handleSplit = async () => {
    if (!file) {
      setError('Please select a PDF file');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await PDFDocument.load(arrayBuffer);

      if (splitOption === 'all') {
        for (let i = 0; i < pageCount; i++) {
          const newPdf = await PDFDocument.create();
          const [copiedPage] = await newPdf.copyPages(pdf, [i]);
          newPdf.addPage(copiedPage);
          const pdfBytes = await newPdf.save();
          const blob = new Blob([pdfBytes], { type: 'application/pdf' });
          saveAs(blob, `page-${i + 1}.pdf`);
        }
      } else {
        const newPdf = await PDFDocument.create();
        const pages = [];
        for (let i = startPage - 1; i < endPage; i++) {
          pages.push(i);
        }
        const copiedPages = await newPdf.copyPages(pdf, pages);
        copiedPages.forEach(page => newPdf.addPage(page));
        const pdfBytes = await newPdf.save();
        const blob = new Blob([pdfBytes], { type: 'application/pdf' });
        saveAs(blob, `pages-${startPage}-to-${endPage}.pdf`);
      }

      setFile(null);
      setPageCount(0);
    } catch (err: any) {
      setError(err.message || 'Failed to split PDF');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolLayout
      title="Split PDF"
      description="Separate pages into independent PDF files"
      icon={<FileMinus className="w-8 h-8" />}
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
            <p className="text-sm text-slate-500">Select the PDF you want to split</p>
          </label>
        </div>

        {file && (
          <div className="space-y-4">
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
              <p className="text-sm text-slate-700 mb-1">
                <span className="font-semibold">File:</span> {file.name}
              </p>
              <p className="text-sm text-slate-600">
                <span className="font-semibold">Pages:</span> {pageCount}
              </p>
            </div>

            <div className="space-y-3">
              <label className="block">
                <input
                  type="radio"
                  value="all"
                  checked={splitOption === 'all'}
                  onChange={(e) => setSplitOption(e.target.value as 'all')}
                  className="mr-2"
                />
                <span className="text-slate-700">Split into individual pages</span>
              </label>

              <label className="block">
                <input
                  type="radio"
                  value="range"
                  checked={splitOption === 'range'}
                  onChange={(e) => setSplitOption(e.target.value as 'range')}
                  className="mr-2"
                />
                <span className="text-slate-700">Extract page range</span>
              </label>

              {splitOption === 'range' && (
                <div className="ml-6 flex items-center gap-4">
                  <div>
                    <label className="block text-sm text-slate-600 mb-1">From</label>
                    <input
                      type="number"
                      min="1"
                      max={pageCount}
                      value={startPage}
                      onChange={(e) => setStartPage(parseInt(e.target.value))}
                      className="w-20 px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-600 mb-1">To</label>
                    <input
                      type="number"
                      min={startPage}
                      max={pageCount}
                      value={endPage}
                      onChange={(e) => setEndPage(parseInt(e.target.value))}
                      className="w-20 px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>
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
          onClick={handleSplit}
          disabled={loading || !file}
          className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Splitting PDF...
            </>
          ) : (
            <>
              <Download className="w-5 h-5" />
              Split PDF
            </>
          )}
        </button>
      </div>
    </ToolLayout>
  );
}
