import { Link } from 'react-router-dom';
import { FileText } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 mt-20">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-6 h-6 text-emerald-400" />
              <span className="text-white font-bold">PDFPro</span>
            </div>
            <p className="text-sm text-slate-500">
              Your complete PDF solution. Edit, merge, convert, and manage PDFs with ease.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/#tools" className="hover:text-slate-300 transition-colors">
                  All Tools
                </a>
              </li>
              <li>
                <a href="/#features" className="hover:text-slate-300 transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="/pricing" className="hover:text-slate-300 transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-slate-300 transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-slate-300 transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-slate-300 transition-colors">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-slate-300 transition-colors">
                  API Reference
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-slate-300 transition-colors">
                  Support
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-slate-300 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-slate-300 transition-colors">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-slate-300 transition-colors">
                  Cookie Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-slate-300 transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-slate-500">
              © 2026 PDFPro. All rights reserved.
            </p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="text-slate-400 hover:text-slate-300 transition-colors">
                Twitter
              </a>
              <a href="#" className="text-slate-400 hover:text-slate-300 transition-colors">
                Facebook
              </a>
              <a href="#" className="text-slate-400 hover:text-slate-300 transition-colors">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
