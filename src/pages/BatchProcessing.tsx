import { useState, useRef } from 'react';
import { Upload, Loader, Download, Trash2 } from 'lucide-react';
import ToolLayout from '../components/ToolLayout';

interface BatchFile {
  id: string;
  file: File;
  status: 'pending' | 'processing' | 'completed' | 'error';
  output?: File;
}

export default function BatchProcessing() {
  const [files, setFiles] = useState<BatchFile[]>([]);
  const [operation, setOperation] = useState<'compress' | 'rotate' | 'convert'>('compress');
  const [processing, setProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    if (!selectedFiles) return;

    const newFiles = Array.from(selectedFiles).map((file) => ({
      id: Math.random().toString(),
      file,
      status: 'pending' as const,
    }));

    setFiles((prev) => [...prev, ...newFiles]);
  };

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const processBatch = async () => {
    setProcessing(true);

    const updatedFiles = files.map((f) => ({ ...f, status: 'processing' as const }));
    setFiles(updatedFiles);

    for (let i = 0; i < updatedFiles.length; i++) {
      try {
        const formData = new FormData();
        formData.append('file', updatedFiles[i].file);
        formData.append('operation', operation);

        const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/batch-process`;
        const response = await fetch(apiUrl, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
          body: formData,
        });

        if (!response.ok) throw new Error('Processing failed');

        const blob = await response.blob();
        const outputFile = new File([blob], `processed-${updatedFiles[i].file.name}`);

        setFiles((prev) =>
          prev.map((f) =>
            f.id === updatedFiles[i].id
              ? { ...f, status: 'completed', output: outputFile }
              : f
          )
        );
      } catch (error) {
        setFiles((prev) =>
          prev.map((f) =>
            f.id === updatedFiles[i].id ? { ...f, status: 'error' } : f
          )
        );
      }
    }

    setProcessing(false);
  };

  const downloadFile = (file: File) => {
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = file.name;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <ToolLayout
      title="Batch Processing"
      description="Process multiple files at once with the same operation"
      icon="FileStack"
    >
      <div className="space-y-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <h3 className="font-semibold text-slate-800 mb-4">Select Operation</h3>
          <div className="grid grid-cols-3 gap-4">
            {(['compress', 'rotate', 'convert'] as const).map((op) => (
              <button
                key={op}
                onClick={() => setOperation(op)}
                className={`py-3 px-4 rounded-lg font-medium transition-colors ${
                  operation === op
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {op.charAt(0).toUpperCase() + op.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-emerald-300 rounded-xl p-12 text-center cursor-pointer hover:bg-emerald-50 transition-colors"
        >
          <Upload className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
          <p className="text-lg font-semibold text-slate-800">Upload Multiple Files</p>
          <p className="text-sm text-slate-600">Click to select files</p>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".pdf"
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>

        {files.length > 0 && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold text-slate-800">
                Files ({files.length})
              </h3>
              {files.length > 0 && (
                <button
                  onClick={processBatch}
                  disabled={processing || files.length === 0}
                  className="bg-emerald-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-emerald-700 transition-colors disabled:opacity-50 flex items-center gap-2"
                >
                  {processing ? (
                    <>
                      <Loader className="w-4 h-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    'Process All'
                  )}
                </button>
              )}
            </div>

            <div className="space-y-2 max-h-96 overflow-y-auto">
              {files.map((file) => (
                <div
                  key={file.id}
                  className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex items-center justify-between"
                >
                  <div className="flex-1">
                    <p className="font-medium text-slate-800 truncate">
                      {file.file.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {(file.file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded ${
                        file.status === 'pending'
                          ? 'bg-slate-100 text-slate-600'
                          : file.status === 'processing'
                          ? 'bg-blue-100 text-blue-600'
                          : file.status === 'completed'
                          ? 'bg-emerald-100 text-emerald-600'
                          : 'bg-red-100 text-red-600'
                      }`}
                    >
                      {file.status === 'processing' && (
                        <Loader className="w-3 h-3 inline animate-spin mr-1" />
                      )}
                      {file.status.charAt(0).toUpperCase() +
                        file.status.slice(1)}
                    </span>

                    {file.status === 'completed' && file.output && (
                      <button
                        onClick={() => downloadFile(file.output!)}
                        className="text-emerald-600 hover:text-emerald-700 p-2"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    )}

                    <button
                      onClick={() => removeFile(file.id)}
                      disabled={processing}
                      className="text-red-600 hover:text-red-700 p-2 disabled:opacity-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
}
