import { useState } from 'react';
import { FileEdit, Upload, Loader2, AlertCircle, Download } from 'lucide-react';
import ToolLayout from '../components/ToolLayout';
import { PDFDocument, rgb } from 'pdf-lib';
import { saveAs } from 'file-saver';

export default function EditPDF() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [textContent, setTextContent] = useState('');
  const [fontSize, setFontSize] = useState(12);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setError('');
    }
  };

  const handleAddText = async () => {
    if (!file) {
      setError('Please select a PDF file');
      return;
    }

    if (!textContent.trim()) {
      setError('Please enter text to add');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      const pages = pdfDoc.getPages();
      const firstPage = pages[0];

      firstPage.drawText(textContent, {
        x: 50,
        y: firstPage.getHeight() - 100,
        size: fontSize,
        color: rgb(0, 0, 0),
      });

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      saveAs(blob, `edited-${file.name}`);

      setFile(null);
      setTextContent('');
    } catch (err: any) {
      setError(err.message || 'Failed to edit PDF');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolLayout
      title="Edit PDF"
      description="Add text, images, and annotations to your PDF document"
      icon={<FileEdit className="w-8 h-8" />}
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
            <p className="text-sm text-slate-500">Select the PDF you want to edit</p>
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
              <label htmlFor="text-input" className="block text-sm font-medium text-slate-700 mb-2">
                Text to Add
              </label>
              <textarea
                id="text-input"
                value={textContent}
                onChange={(e) => setTextContent(e.target.value)}
                placeholder="Enter the text you want to add to the PDF"
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
                rows={4}
              />
            </div>

            <div>
              <label htmlFor="font-size" className="block text-sm font-medium text-slate-700 mb-2">
                Font Size: {fontSize}px
              </label>
              <input
                id="font-size"
                type="range"
                min="8"
                max="48"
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
          onClick={handleAddText}
          disabled={loading || !file}
          className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Editing PDF...
            </>
          ) : (
            <>
              <Download className="w-5 h-5" />
              Add Text to PDF
            </>
          )}
        </button>
      </div>
    </ToolLayout>
  );
}
