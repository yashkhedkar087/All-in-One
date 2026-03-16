import { useState } from 'react';
import { FileSignature, Upload, Loader2, AlertCircle, Download } from 'lucide-react';
import ToolLayout from '../components/ToolLayout';
import { PDFDocument, rgb } from 'pdf-lib';
import { saveAs } from 'file-saver';

export default function SignPDF() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [signatureName, setSignatureName] = useState('');
  const [canvasRef, setCanvasRef] = useState<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setError('');
    }
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = e.currentTarget;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      ctx.beginPath();
      ctx.moveTo(x, y);
      setIsDrawing(true);
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = e.currentTarget;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      ctx.lineTo(x, y);
      ctx.stroke();
    }
  };

  const stopDrawing = () => {
    const canvas = canvasRef;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.closePath();
    }
    setIsDrawing(false);
  };

  const clearSignature = () => {
    if (canvasRef) {
      const ctx = canvasRef.getContext('2d');
      if (ctx) ctx.clearRect(0, 0, canvasRef.width, canvasRef.height);
    }
  };

  const handleSign = async () => {
    if (!file) {
      setError('Please select a PDF file');
      return;
    }

    if (!canvasRef || !canvasRef.getContext('2d')) {
      setError('Please draw a signature');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      const pages = pdfDoc.getPages();
      const firstPage = pages[0];

      const signatureImage = await pdfDoc.embedPng(canvasRef.toDataURL('image/png'));
      firstPage.drawImage(signatureImage, {
        x: 50,
        y: firstPage.getHeight() - 150,
        width: 150,
        height: 80,
      });

      if (signatureName) {
        firstPage.drawText(`Signed by: ${signatureName}`, {
          x: 50,
          y: firstPage.getHeight() - 160,
          size: 10,
          color: rgb(0.5, 0.5, 0.5),
        });
      }

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      saveAs(blob, `signed-${file.name}`);

      setFile(null);
      clearSignature();
      setSignatureName('');
    } catch (err: any) {
      setError(err.message || 'Failed to sign PDF');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolLayout
      title="Sign PDF"
      description="Sign yourself or request electronic signatures from others"
      icon={<FileSignature className="w-8 h-8" />}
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
            <p className="text-sm text-slate-500">Select the PDF you want to sign</p>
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
              <label htmlFor="signature-name" className="block text-sm font-medium text-slate-700 mb-2">
                Signer Name (Optional)
              </label>
              <input
                id="signature-name"
                type="text"
                value={signatureName}
                onChange={(e) => setSignatureName(e.target.value)}
                placeholder="Enter name to display on signature"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Draw Your Signature
              </label>
              <canvas
                ref={setCanvasRef}
                width={400}
                height={150}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                className="w-full border-2 border-slate-300 rounded-lg cursor-crosshair bg-white"
                style={{ touchAction: 'none' }}
              />
              <button
                onClick={clearSignature}
                className="mt-2 text-sm text-slate-600 hover:text-slate-800 underline"
              >
                Clear Signature
              </button>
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
          onClick={handleSign}
          disabled={loading || !file}
          className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Signing PDF...
            </>
          ) : (
            <>
              <Download className="w-5 h-5" />
              Sign and Download
            </>
          )}
        </button>
      </div>
    </ToolLayout>
  );
}
