import { useState } from 'react';
import { GitCompare, Upload, AlertCircle } from 'lucide-react';
import ToolLayout from '../components/ToolLayout';

export default function ComparePDF() {
  const [file1, setFile1] = useState<File | null>(null);
  const [file2, setFile2] = useState<File | null>(null);
  const [error, setError] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, fileNum: number) => {
    if (e.target.files && e.target.files[0]) {
      if (fileNum === 1) {
        setFile1(e.target.files[0]);
      } else {
        setFile2(e.target.files[0]);
      }
      setError('');
    }
  };

  const handleCompare = () => {
    if (!file1 || !file2) {
      setError('Please select both PDF files');
      return;
    }

    setError('');
    alert(`Comparing:\n${file1.name}\nvs\n${file2.name}\n\nDetailed comparison view would show differences here.`);
  };

  return (
    <ToolLayout
      title="Compare PDF"
      description="Show a side-by-side document comparison and easily spot changes"
      icon={<GitCompare className="w-8 h-8" />}
    >
      <div className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-emerald-400 transition-colors">
            <input
              type="file"
              accept=".pdf"
              onChange={(e) => handleFileChange(e, 1)}
              className="hidden"
              id="pdf-upload-1"
            />
            <label htmlFor="pdf-upload-1" className="cursor-pointer">
              <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <p className="text-slate-700 font-medium mb-2">Upload first PDF</p>
              <p className="text-sm text-slate-500">Select the original document</p>
            </label>
          </div>

          <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-emerald-400 transition-colors">
            <input
              type="file"
              accept=".pdf"
              onChange={(e) => handleFileChange(e, 2)}
              className="hidden"
              id="pdf-upload-2"
            />
            <label htmlFor="pdf-upload-2" className="cursor-pointer">
              <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <p className="text-slate-700 font-medium mb-2">Upload second PDF</p>
              <p className="text-sm text-slate-500">Select the document to compare</p>
            </label>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {file1 && (
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
              <p className="text-sm text-slate-700">
                <span className="font-semibold">File 1:</span> {file1.name}
              </p>
            </div>
          )}

          {file2 && (
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
              <p className="text-sm text-slate-700">
                <span className="font-semibold">File 2:</span> {file2.name}
              </p>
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
          onClick={handleCompare}
          disabled={!file1 || !file2}
          className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          <GitCompare className="w-5 h-5" />
          Compare PDFs
        </button>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-800">
            <span className="font-semibold">How it works:</span> Upload two PDFs to compare them side-by-side and see what has changed between versions.
          </p>
        </div>
      </div>
    </ToolLayout>
  );
}
import { useState } from 'react';
import { GitCompare, Upload, AlertCircle } from 'lucide-react';
import ToolLayout from '../components/ToolLayout';

export default function ComparePDF() {
  const [file1, setFile1] = useState<File | null>(null);
  const [file2, setFile2] = useState<File | null>(null);
  const [error, setError] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, fileNum: number) => {
    if (e.target.files && e.target.files[0]) {
      if (fileNum === 1) {
        setFile1(e.target.files[0]);
      } else {
        setFile2(e.target.files[0]);
      }
      setError('');
    }
  };

  const handleCompare = () => {
    if (!file1 || !file2) {
      setError('Please select both PDF files');
      return;
    }

    setError('');
    alert(`Comparing:\n${file1.name}\nvs\n${file2.name}\n\nDetailed comparison view would show differences here.`);
  };

  return (
    <ToolLayout
      title="Compare PDF"
      description="Show a side-by-side document comparison and easily spot changes"
      icon={<GitCompare className="w-8 h-8" />}
    >
      <div className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-emerald-400 transition-colors">
            <input
              type="file"
              accept=".pdf"
              onChange={(e) => handleFileChange(e, 1)}
              className="hidden"
              id="pdf-upload-1"
            />
            <label htmlFor="pdf-upload-1" className="cursor-pointer">
              <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <p className="text-slate-700 font-medium mb-2">Upload first PDF</p>
              <p className="text-sm text-slate-500">Select the original document</p>
            </label>
          </div>

          <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-emerald-400 transition-colors">
            <input
              type="file"
              accept=".pdf"
              onChange={(e) => handleFileChange(e, 2)}
              className="hidden"
              id="pdf-upload-2"
            />
            <label htmlFor="pdf-upload-2" className="cursor-pointer">
              <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <p className="text-slate-700 font-medium mb-2">Upload second PDF</p>
              <p className="text-sm text-slate-500">Select the document to compare</p>
            </label>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {file1 && (
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
              <p className="text-sm text-slate-700">
                <span className="font-semibold">File 1:</span> {file1.name}
              </p>
            </div>
          )}

          {file2 && (
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
              <p className="text-sm text-slate-700">
                <span className="font-semibold">File 2:</span> {file2.name}
              </p>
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
          onClick={handleCompare}
          disabled={!file1 || !file2}
          className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          <GitCompare className="w-5 h-5" />
          Compare PDFs
        </button>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-800">
            <span className="font-semibold">How it works:</span> Upload two PDFs to compare them side-by-side and see what has changed between versions.
          </p>
        </div>
      </div>
    </ToolLayout>
  );
}
