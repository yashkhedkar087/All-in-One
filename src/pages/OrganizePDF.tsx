import { useState } from 'react';
import { FolderTree, Upload, Loader2, AlertCircle, Download, X } from 'lucide-react';
import ToolLayout from '../components/ToolLayout';
import { PDFDocument } from 'pdf-lib';
import { saveAs } from 'file-saver';

export default function OrganizePDF() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [pages, setPages] = useState<number[]>([]);
  const [pageInput, setPageInput] = useState('');

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setError('');

      try {
        const arrayBuffer = await selectedFile.arrayBuffer();
        const pdfDoc = await PDFDocument.load(arrayBuffer);
        const pageCount = pdfDoc.getPageCount();
        setPages(Array.from({ length: pageCount }, (_, i) => i));
      } catch (err: any) {
        setError('Failed to load PDF file');
      }
    }
  };

  const movePageUp = (index: number) => {
    if (index > 0) {
      const newPages = [...pages];
      [newPages[index], newPages[index - 1]] = [newPages[index - 1], newPages[index]];
      setPages(newPages);
    }
  };

  const movePageDown = (index: number) => {
    if (index < pages.length - 1) {
      const newPages = [...pages];
      [newPages[index], newPages[index + 1]] = [newPages[index + 1], newPages[index]];
      setPages(newPages);
    }
  };

  const deletePage = (index: number) => {
    setPages(pages.filter((_, i) => i !== index));
  };

  const handleOrganize = async () => {
    if (!file) {
      setError('Please select a PDF file');
      return;
    }

    if (pages.length === 0) {
      setError('No pages selected');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      const newPdf = await PDFDocument.create();

      for (const pageIndex of pages) {
        const [copiedPage] = await newPdf.copyPages(pdfDoc, [pageIndex]);
        newPdf.addPage(copiedPage);
      }

      const pdfBytes = await newPdf.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      saveAs(blob, `organized-${file.name}`);

      setFile(null);
      setPages([]);
    } catch (err: any) {
      setError(err.message || 'Failed to organize PDF');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolLayout
      title="Organize PDF"
      description="Sort pages, delete or add pages at your convenience"
      icon={<FolderTree className="w-8 h-8" />}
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
            <p className="text-sm text-slate-500">Select the PDF you want to organize</p>
          </label>
        </div>

        {pages.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-semibold text-slate-800">Pages ({pages.length})</h3>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {pages.map((pageNum, index) => (
                <div key={index} className="flex items-center gap-2 p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <span className="text-sm font-semibold text-slate-600 min-w-fit">Page {pageNum + 1}</span>
                  <div className="flex gap-1 ml-auto">
                    <button
                      onClick={() => movePageUp(index)}
                      disabled={index === 0}
                      className="p-1 text-slate-400 hover:text-emerald-600 disabled:opacity-30"
                    >
                      ↑
                    </button>
                    <button
                      onClick={() => movePageDown(index)}
                      disabled={index === pages.length - 1}
                      className="p-1 text-slate-400 hover:text-emerald-600 disabled:opacity-30"
                    >
                      ↓
                    </button>
                    <button
                      onClick={() => deletePage(index)}
                      className="p-1 text-slate-400 hover:text-red-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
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
          onClick={handleOrganize}
          disabled={loading || pages.length === 0}
          className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Organizing PDF...
            </>
          ) : (
            <>
              <Download className="w-5 h-5" />
              Save Organized PDF
            </>
          )}
        </button>
      </div>
    </ToolLayout>
  );
}
