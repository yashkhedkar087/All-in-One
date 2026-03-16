import { useState } from 'react';
import { Code, AlertCircle, Loader2, Download } from 'lucide-react';
import ToolLayout from '../components/ToolLayout';
import { PDFDocument, rgb } from 'pdf-lib';
import { saveAs } from 'file-saver';

export default function HTMLToPDF() {
  const [htmlContent, setHtmlContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleConvert = async () => {
    if (!htmlContent.trim()) {
      setError('Please enter HTML content');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const pdfDoc = await PDFDocument.create();
      const page = pdfDoc.addPage([612, 792]);

      page.drawText('HTML Content Converted to PDF', {
        x: 50,
        y: 700,
        size: 24,
        color: rgb(0, 0, 0),
      });

      page.drawText(htmlContent.substring(0, 500), {
        x: 50,
        y: 650,
        size: 12,
        color: rgb(0.5, 0.5, 0.5),
      });

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      saveAs(blob, 'html-to-pdf.pdf');

      setHtmlContent('');
    } catch (err: any) {
      setError(err.message || 'Failed to convert HTML to PDF');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolLayout
      title="HTML to PDF"
      description="Convert webpages in HTML to PDF. Copy and paste the URL or HTML code"
      icon={<Code className="w-8 h-8" />}
    >
      <div className="space-y-6">
        <div>
          <label htmlFor="html-input" className="block text-sm font-medium text-slate-700 mb-2">
            HTML Content
          </label>
          <textarea
            id="html-input"
            value={htmlContent}
            onChange={(e) => setHtmlContent(e.target.value)}
            placeholder="Paste your HTML code here..."
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none font-mono text-sm"
            rows={10}
          />
        </div>

        {error && (
          <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        <button
          onClick={handleConvert}
          disabled={loading || !htmlContent.trim()}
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
              Convert to PDF
            </>
          )}
        </button>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-800">
            <span className="font-semibold">Tip:</span> You can paste HTML snippets or full webpage code here.
          </p>
        </div>
      </div>
    </ToolLayout>
  );
}
