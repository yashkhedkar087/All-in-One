import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, Zap, Lock, Sparkles } from 'lucide-react';
import { tools } from '../types/tools';
import Header from '../components/Header';
import Footer from '../components/Footer';

const categories = [
  { id: 'all', label: 'All' },
  { id: 'organize', label: 'Organize PDF' },
  { id: 'optimize', label: 'Optimize PDF' },
  { id: 'convert', label: 'Convert PDF' },
  { id: 'edit', label: 'Edit PDF' },
  { id: 'security', label: 'PDF Security' },
  { id: 'ai', label: 'PDF Intelligence' },
];

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const pdfTools = tools.filter(t => t.category === 'pdf');

  const filteredTools = pdfTools.filter(tool => {
    const matchesCategory = activeCategory === 'all' || tool.subcategory === activeCategory;
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="pt-20">
        <section className="bg-gradient-to-br from-emerald-50 via-white to-blue-50 py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-4">
                Every tool you need to work with PDFs in one place
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
                All 100% FREE and easy to use. Merge, split, compress, convert, edit, protect, and more. No registration needed.
              </p>

              <div className="relative max-w-xl mx-auto mb-8">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search tools..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
              </div>

              <div className="flex flex-wrap justify-center gap-2">
                {['Merge', 'Split', 'Compress', 'Convert', 'Edit'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSearchQuery(tag)}
                    className="px-4 py-2 bg-white border border-slate-200 rounded-full text-sm font-medium text-slate-700 hover:border-emerald-300 hover:bg-emerald-50 transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="tools" className="container mx-auto px-4 py-16">
          <div className="mb-12 overflow-x-auto">
            <div className="flex gap-2 pb-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setSearchQuery('');
                  }}
                  className={`px-4 py-2 rounded-full font-medium whitespace-nowrap transition-all ${
                    activeCategory === cat.id
                      ? 'bg-emerald-600 text-white shadow-lg'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {filteredTools.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {filteredTools.map((tool) => (
                <Link
                  key={tool.id}
                  to={tool.path}
                  className="group bg-white border border-slate-200 rounded-xl p-6 hover:border-emerald-300 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-4xl">📄</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-emerald-600 transition-colors">
                    {tool.name}
                  </h3>
                  <p className="text-sm text-slate-600 mb-4">{tool.description}</p>
                  <div className="flex items-center text-emerald-600 font-semibold group-hover:gap-2 transition-all">
                    Use Tool <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-lg text-slate-600">No tools found matching your search.</p>
            </div>
          )}
        </section>

        <section id="features" className="bg-slate-50 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">
              Why Choose Our Platform?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl p-8 border border-slate-200">
                <Zap className="w-12 h-12 text-emerald-600 mb-4" />
                <h3 className="text-xl font-bold text-slate-800 mb-2">Lightning Fast</h3>
                <p className="text-slate-600">
                  Process files instantly with our optimized servers. No waiting, no delays.
                </p>
              </div>
              <div className="bg-white rounded-xl p-8 border border-slate-200">
                <Lock className="w-12 h-12 text-emerald-600 mb-4" />
                <h3 className="text-xl font-bold text-slate-800 mb-2">100% Secure</h3>
                <p className="text-slate-600">
                  Your files are encrypted and deleted after processing. Your privacy matters.
                </p>
              </div>
              <div className="bg-white rounded-xl p-8 border border-slate-200">
                <Sparkles className="w-12 h-12 text-emerald-600 mb-4" />
                <h3 className="text-xl font-bold text-slate-800 mb-2">AI-Powered</h3>
                <p className="text-slate-600">
                  Advanced AI technology for summarization, translation, and more.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-16">
          <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-2xl p-12 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-lg mb-8 opacity-90">
              Create an account to save your work history and unlock premium features.
            </p>
            <Link
              to="/auth"
              className="inline-block px-8 py-3 bg-white text-emerald-600 font-bold rounded-lg hover:bg-slate-100 transition-colors"
            >
              Sign Up Now
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
