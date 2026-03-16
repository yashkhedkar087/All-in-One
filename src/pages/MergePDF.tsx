import { useState } from 'react';
import { FileStack, Upload, Loader2, AlertCircle, Download, X, Eye, ChevronDown, ChevronUp } from 'lucide-react';
import ToolLayout from '../components/ToolLayout';
import { PDFDocument } from 'pdf-lib';
import { saveAs } from 'file-saver';

interface FileItem {
  file: File;
  id: string;
}

export default function MergePDF() {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [usePageRanges, setUsePageRanges] = useState(false);
  const [pageRanges, setPageRanges] = useState<Record<string, string>>({});
  const [addBlankPages, setAddBlankPages] = useState(false);
  const [passwordProtected, setPasswordProtected] = useState(false);
  const [mergePassword, setMergePassword] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files)
        .filter(file => file.type === 'application/pdf')
        .map(file => ({
          file,
          id: Math.random().toString(36).substr(2, 9),
        }));
      setFiles(prev => [...prev, ...newFiles]);
      setError('');
    }
  };

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(item => item.id !== id));
    setPageRanges(prev => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
  };

  const moveFile = (id: string, direction: 'up' | 'down') => {
    const index = files.findIndex(f => f.id === id);
    if ((direction === 'up' && index <= 0) || (direction === 'down' && index >= files.length - 1)) {
      return;
    }

    const newFiles = [...files];
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    [newFiles[index], newFiles[newIndex]] = [newFiles[newIndex], newFiles[index]];
    setFiles(newFiles);
  };

  const handleMerge = async () => {
    if (files.length < 2) {
      setError('Please select at least 2 PDF files to merge');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const mergedPdf = await PDFDocument.create();

      for (let i = 0; i < files.length; i++) {
        const { file, id } = files[i];
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await PDFDocument.load(arrayBuffer);

        let indicesToCopy: number[] = [];
        if (usePageRanges && pageRanges[id]) {
          const ranges = pageRanges[id].split(',').map(r => r.trim());
          for (const range of ranges) {
            if (range.includes('-')) {
              const [start, end] = range.split('-').map(Number);
              for (let j = start - 1; j < end; j++) {
                if (j < pdf.getPageCount()) indicesToCopy.push(j);
              }
            } else {
              const page = Number(range) - 1;
              if (page < pdf.getPageCount()) indicesToCopy.push(page);
            }
          }
        } else {
          indicesToCopy = pdf.getPageIndices();
        }

        const copiedPages = await mergedPdf.copyPages(pdf, indicesToCopy);
        copiedPages.forEach(page => mergedPdf.addPage(page));

        if (addBlankPages && i < files.length - 1) {
          mergedPdf.addBlankPage();
        }
      }

      let mergedPdfBytes = await mergedPdf.save();

      if (passwordProtected && mergePassword) {
        const encryptedPdf = await PDFDocument.load(mergedPdfBytes);
        encryptedPdf.encrypt({
          userPassword: mergePassword,
          ownerPassword: mergePassword,
          permissions: {
            printing: 'highResolution',
            modifying: false,
            copying: false,
          },
        });
        mergedPdfBytes = await encryptedPdf.save();
      }

      const blob = new Blob([mergedPdfBytes], { type: 'application/pdf' });
      saveAs(blob, 'merged.pdf');

      setFiles([]);
      setPageRanges({});
      setUsePageRanges(false);
      setAddBlankPages(false);
      setPasswordProtected(false);
      setMergePassword('');
    } catch (err: any) {
      setError(err.message || 'Failed to merge PDFs');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolLayout
      title="Merge PDF"
      description="Combine PDFs with advanced options"
      icon={<FileStack className="w-8 h-8" />}
    >
      <div className="space-y-6">
        <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-emerald-400 transition-colors">
          <input
            type="file"
            accept=".pdf"
            multiple
            onChange={handleFileChange}
            className="hidden"
            id="pdf-upload"
          />
          <label htmlFor="pdf-upload" className="cursor-pointer">
            <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <p className="text-slate-700 font-medium mb-2">Click to upload PDF files</p>
            <p className="text-sm text-slate-500">or drag and drop</p>
          </label>
        </div>

        {files.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-semibold text-slate-800">Selected Files ({files.length})</h3>
            {files.map((item, index) => (
              <div key={item.id} className="space-y-2">
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <span className="text-sm font-semibold text-slate-600 w-6">{index + 1}</span>
                  <div className="flex gap-1">
                    <button
                      onClick={() => moveFile(item.id, 'up')}
                      disabled={index === 0}
                      className="p-1 text-slate-400 hover:text-emerald-600 disabled:opacity-30"
                      title="Move up"
                    >
                      <ChevronUp className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => moveFile(item.id, 'down')}
                      disabled={index === files.length - 1}
                      className="p-1 text-slate-400 hover:text-emerald-600 disabled:opacity-30"
                      title="Move down"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-slate-700 truncate font-medium">{item.file.name}</p>
                    <p className="text-xs text-slate-500">{(item.file.size / 1024).toFixed(1)} KB</p>
                  </div>
                  <button
                    onClick={() => removeFile(item.id)}
                    className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {usePageRanges && (
                  <div className="ml-6 p-3 bg-blue-50 rounded border border-blue-200">
                    <label className="text-xs font-medium text-slate-700">
                      Page ranges (e.g., 1-5, 8, 10-15):
                    </label>
                    <input
                      type="text"
                      value={pageRanges[item.id] || ''}
                      onChange={(e) => setPageRanges(prev => ({
                        ...prev,
                        [item.id]: e.target.value,
                      }))}
                      placeholder="All pages by default"
                      className="w-full mt-1 px-2 py-1 text-sm border border-blue-300 rounded focus:outline-none focus:ring-2 focus:ring-emerald-400"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="space-y-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
          <h3 className="font-semibold text-slate-900 text-sm">Advanced Options</h3>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={usePageRanges}
              onChange={(e) => setUsePageRanges(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-emerald-600"
            />
            <span className="text-sm text-slate-700">Merge specific page ranges</span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={addBlankPages}
              onChange={(e) => setAddBlankPages(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-emerald-600"
            />
            <span className="text-sm text-slate-700">Add blank page between PDFs</span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={passwordProtected}
              onChange={(e) => setPasswordProtected(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-emerald-600"
            />
            <span className="text-sm text-slate-700">Protect with password</span>
          </label>

          {passwordProtected && (
            <div className="ml-6 p-3 bg-blue-50 rounded border border-blue-200">
              <label className="block text-xs font-medium text-slate-700 mb-2">
                Password:
              </label>
              <input
                type="password"
                value={mergePassword}
                onChange={(e) => setMergePassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-3 py-2 text-sm border border-blue-300 rounded focus:outline-none focus:ring-2 focus:ring-emerald-400"
              />
            </div>
          )}
        </div>

        {error && (
          <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        <button
          onClick={handleMerge}
          disabled={loading || files.length < 2}
          className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Merging PDFs...
            </>
          ) : (
            <>
              <Download className="w-5 h-5" />
              Merge PDFs
            </>
          )}
        </button>
      </div>
    </ToolLayout>
  );
}
