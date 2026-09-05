import React, { useState } from 'react';
import {
  X,
  Monitor,
  Tablet,
  Smartphone,
  Download,
  ExternalLink,
  RefreshCw,
  Sparkles,
  Globe,
} from 'lucide-react';
import { SiteProject } from '../types';
import { generateStandaloneHtml } from '../utils/exportGenerator';

interface LiveWebsitePreviewModalProps {
  project: SiteProject;
  isOpen: boolean;
  onClose: () => void;
  onOpenExportModal: () => void;
}

export const LiveWebsitePreviewModal: React.FC<LiveWebsitePreviewModalProps> = ({
  project,
  isOpen,
  onClose,
  onOpenExportModal,
}) => {
  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [refreshKey, setRefreshKey] = useState(0);

  if (!isOpen) return null;

  const standaloneHtml = generateStandaloneHtml(project);

  const getContainerWidth = () => {
    switch (device) {
      case 'mobile':
        return 'w-[390px] h-[780px] rounded-[36px] border-[10px] border-[#1e2336]';
      case 'tablet':
        return 'w-[768px] h-[85vh] rounded-2xl border-4 border-[#1e2336]';
      case 'desktop':
      default:
        return 'w-full h-[85vh] rounded-xl border border-[#232b45]';
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col items-center justify-between p-3 sm:p-5 overflow-hidden animate-in fade-in duration-200">
      {/* Top Browser Bar Controls */}
      <div className="w-full max-w-6xl bg-[#121626] border border-[#222a44] rounded-2xl px-4 py-2.5 flex items-center justify-between gap-3 shadow-2xl mb-3 shrink-0">
        {/* Left: Window Dots & Title */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
          </div>

          <div className="hidden sm:flex items-center gap-2 bg-[#090b14] border border-[#1f263e] px-3 py-1 rounded-lg text-xs text-slate-300 font-mono">
            <Globe className="w-3.5 h-3.5 text-cyan-400" />
            <span className="truncate max-w-[200px]">https://{project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'my-site'}.web</span>
          </div>
        </div>

        {/* Center: Device Mode Toggles */}
        <div className="flex items-center gap-1 bg-[#090b14] border border-[#1f263e] p-1 rounded-xl">
          <button
            onClick={() => setDevice('desktop')}
            className={`p-1.5 rounded-lg text-xs flex items-center gap-1.5 transition-colors ${
              device === 'desktop' ? 'bg-indigo-600 text-white font-semibold' : 'text-slate-400 hover:text-white'
            }`}
            title="سطح المكتب"
          >
            <Monitor className="w-4 h-4" />
            <span className="hidden md:inline text-[11px]">شاشة كاملة</span>
          </button>
          <button
            onClick={() => setDevice('tablet')}
            className={`p-1.5 rounded-lg text-xs flex items-center gap-1.5 transition-colors ${
              device === 'tablet' ? 'bg-indigo-600 text-white font-semibold' : 'text-slate-400 hover:text-white'
            }`}
            title="جهاز لوحي (Tablet)"
          >
            <Tablet className="w-4 h-4" />
            <span className="hidden md:inline text-[11px]">تابلت</span>
          </button>
          <button
            onClick={() => setDevice('mobile')}
            className={`p-1.5 rounded-lg text-xs flex items-center gap-1.5 transition-colors ${
              device === 'mobile' ? 'bg-indigo-600 text-white font-semibold' : 'text-slate-400 hover:text-white'
            }`}
            title="هاتف ذكي (Mobile)"
          >
            <Smartphone className="w-4 h-4" />
            <span className="hidden md:inline text-[11px]">هاتف</span>
          </button>
          <button
            onClick={() => setRefreshKey((k) => k + 1)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            title="إعادة تحميل المعاينة"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Right: Download Action & Close */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              onClose();
              onOpenExportModal();
            }}
            className="flex items-center gap-1.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 px-3 py-1.5 rounded-xl text-xs font-bold shadow-md shadow-emerald-500/20 hover:opacity-90 transition-opacity"
          >
            <Download className="w-3.5 h-3.5" />
            <span>تحميل الملفات (ZIP)</span>
          </button>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Iframe Canvas Viewport */}
      <div className="flex-1 w-full flex items-center justify-center overflow-auto p-2">
        <div className={`transition-all duration-300 shadow-2xl bg-white overflow-hidden ${getContainerWidth()}`}>
          <iframe
            key={refreshKey}
            title="Live Generated Website Preview"
            srcDoc={standaloneHtml}
            className="w-full h-full border-0 bg-white"
            sandbox="allow-scripts allow-same-origin allow-forms"
          />
        </div>
      </div>
    </div>
  );
};
