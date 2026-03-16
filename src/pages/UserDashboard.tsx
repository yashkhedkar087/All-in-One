import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, FileText, Zap, Settings } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface UserStats {
  filesProcessed: number;
  totalOperations: number;
  storageUsed: number;
}

export default function UserDashboard() {
  const { user, signOut, loading } = useAuth();
  const navigate = useNavigate();
  const [stats] = useState<UserStats>({
    filesProcessed: 0,
    totalOperations: 0,
    storageUsed: 0,
  });

  useEffect(() => {
    if (!loading && !user) {
      navigate('/auth');
    }
  }, [user, loading, navigate]);

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
          <p className="mt-4 text-slate-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-bold text-slate-800 mb-2">Dashboard</h1>
            <p className="text-slate-600">Welcome back, {user?.email}</p>
          </div>
          <button
            onClick={handleSignOut}
            className="flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-700">Files Processed</h3>
              <FileText className="w-8 h-8 text-emerald-600" />
            </div>
            <p className="text-3xl font-bold text-slate-800">{stats.filesProcessed}</p>
            <p className="text-xs text-slate-500 mt-2">This month</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-700">Operations</h3>
              <Zap className="w-8 h-8 text-blue-600" />
            </div>
            <p className="text-3xl font-bold text-slate-800">{stats.totalOperations}</p>
            <p className="text-xs text-slate-500 mt-2">Total usage</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-700">Storage Used</h3>
              <Settings className="w-8 h-8 text-purple-600" />
            </div>
            <p className="text-3xl font-bold text-slate-800">
              {stats.storageUsed} MB
            </p>
            <p className="text-xs text-slate-500 mt-2">Of 5 GB free</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 mb-4">Recent Files</h2>
            <div className="space-y-3">
              <p className="text-slate-500 text-sm">No files yet. Start by uploading a file.</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 mb-4">Quick Actions</h2>
            <div className="space-y-2">
              <a
                href="/merge-pdf"
                className="block w-full text-center bg-emerald-50 text-emerald-700 px-4 py-2 rounded-lg font-medium hover:bg-emerald-100 transition-colors"
              >
                Merge PDF
              </a>
              <a
                href="/batch-processing"
                className="block w-full text-center bg-amber-50 text-amber-700 px-4 py-2 rounded-lg font-medium hover:bg-amber-100 transition-colors"
              >
                Batch Processing
              </a>
              <a
                href="/pdf-summarizer"
                className="block w-full text-center bg-purple-50 text-purple-700 px-4 py-2 rounded-lg font-medium hover:bg-purple-100 transition-colors"
              >
                PDF Summarizer
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
