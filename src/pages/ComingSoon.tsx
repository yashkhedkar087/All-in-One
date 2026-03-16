import { Construction } from 'lucide-react';
import ToolLayout from '../components/ToolLayout';
import * as Icons from 'lucide-react';

interface ComingSoonProps {
  title: string;
  description: string;
  iconName: string;
}

export default function ComingSoon({ title, description, iconName }: ComingSoonProps) {
  const Icon = (Icons as any)[iconName] || Icons.File;

  return (
    <ToolLayout
      title={title}
      description={description}
      icon={<Icon className="w-8 h-8" />}
    >
      <div className="text-center py-12">
        <Construction className="w-16 h-16 text-slate-400 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-slate-800 mb-2">Coming Soon</h3>
        <p className="text-slate-600 mb-6">
          This feature is currently under development and will be available soon.
        </p>
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-sm">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
          In Development
        </div>
      </div>
    </ToolLayout>
  );
}
