import { useState, useRef } from 'react';
import { Upload, Loader, Download } from 'lucide-react';
import ToolLayout from '../components/ToolLayout';

export default function PDFSummarizer() {
  const [file, setFile] = useState<File | null>(null);
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile?.type === 'application/pdf') {
      setFile(selectedFile);
      setSummary('');
    }
  };

  const generateSummary = async () => {
    if (!file) return;

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/pdf-summarizer`;
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: formData,
      });

      if (!response.ok) throw new Error('Failed to generate summary');

      const data = await response.json();
      setSummary(data.summary);
    } catch (error) {
      console.error('Error:', error);
      setSummary('Failed to generate summary. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolLayout
      title="PDF Summarizer"
      description="Get AI-powered summaries of your PDF documents instantly"
      icon="BookOpen"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-emerald-300 rounded-xl p-12 text-center cursor-pointer hover:bg-emerald-50 transition-colors"
          >
            <Upload className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
            <p className="text-lg font-semibold text-slate-800">Upload PDF</p>
            <p className="text-sm text-slate-600">Click to select your PDF file</p>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf"
              onChange={handleFileSelect}
              className="hidden"
            />
          </div>

          {file && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
              <p className="text-sm text-slate-600 mb-2">Selected file:</p>
              <p className="font-semibold text-slate-800 truncate">{file.name}</p>
              <p className="text-xs text-slate-500 mt-1">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          )}

          <button
            onClick={generateSummary}
            disabled={!file || loading}
            className="w-full bg-emerald-600 text-white py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader className="w-5 h-5 animate-spin" />
                Generating Summary...
              </>
            ) : (
              'Generate Summary'
            )}
          </button>
        </div>

        {summary && (
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-xl p-6 h-96 overflow-y-auto">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Summary</h3>
              <div className="prose prose-sm max-w-none text-slate-700 leading-relaxed">
                {summary.split('\n').map((line, i) => (
                  <p key={i} className="mb-2">
                    {line}
                  </p>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                const element = document.createElement('a');
                element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(summary));
                element.setAttribute('download', 'summary.txt');
                element.style.display = 'none';
                document.body.appendChild(element);
                element.click();
                document.body.removeChild(element);
              }}
              className="w-full bg-slate-600 text-white py-3 rounded-lg font-semibold hover:bg-slate-700 transition-colors flex items-center justify-center gap-2"
            >
              <Download className="w-5 h-5" />
              Download Summary
            </button>
          </div>
        )}
      </div>
    </ToolLayout>
  );
}
