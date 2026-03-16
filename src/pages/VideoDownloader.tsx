import { useState } from 'react';
import { Download, Loader2, AlertCircle, CheckCircle } from 'lucide-react';
import ToolLayout from '../components/ToolLayout';

export default function VideoDownloader() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleDownload = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!url.trim()) {
      setError('Please enter a valid video URL');
      return;
    }

    setLoading(true);

    try {
      const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/video-downloader`;

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to process video');
      }

      if (data.downloadUrl) {
        const link = document.createElement('a');
        link.href = data.downloadUrl;
        link.download = data.filename || 'video.mp4';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        setSuccess('Video download started successfully!');
        setUrl('');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred while downloading the video');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolLayout
      title="Video Downloader"
      description="Download videos from any supported platform"
      icon={<Download className="w-8 h-8" />}
    >
      <form onSubmit={handleDownload} className="space-y-6">
        <div>
          <label htmlFor="video-url" className="block text-sm font-medium text-slate-700 mb-2">
            Video URL
          </label>
          <input
            id="video-url"
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://www.youtube.com/watch?v=..."
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            disabled={loading}
          />
          <p className="mt-2 text-sm text-slate-500">
            Supported platforms: YouTube, Vimeo, Dailymotion, and more
          </p>
        </div>

        {error && (
          <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        {success && (
          <div className="flex items-start gap-3 p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
            <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-emerald-800">{success}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !url.trim()}
          className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <Download className="w-5 h-5" />
              Download Video
            </>
          )}
        </button>
      </form>

      <div className="mt-8 pt-8 border-t border-slate-200">
        <h3 className="font-semibold text-slate-800 mb-3">How to use:</h3>
        <ol className="space-y-2 text-sm text-slate-600">
          <li className="flex items-start gap-2">
            <span className="font-semibold text-emerald-600">1.</span>
            <span>Copy the video URL from your browser</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="font-semibold text-emerald-600">2.</span>
            <span>Paste it in the field above</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="font-semibold text-emerald-600">3.</span>
            <span>Click Download and wait for the video to be processed</span>
          </li>
        </ol>
      </div>
    </ToolLayout>
  );
}
