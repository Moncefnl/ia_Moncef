import React from 'react';
import {
  Sparkles,
  Download,
  Eye,
  Palette,
  Monitor,
  Tablet,
  Smartphone,
  Play,
  Globe,
  FileText,
  Layers,
  ChevronDown,
  RotateCcw,
  Check,
} from 'lucide-react';
import { ProjectType, SiteProject, ThemeConfig } from '../types';
import { getTheme } from '../data/themes';

interface HeaderProps {
  project: SiteProject;
  currentTheme: ThemeConfig;
  viewportMode: 'desktop' | 'tablet' | 'mobile';
  setViewportMode: (mode: 'desktop' | 'tablet' | 'mobile') => void;
  onOpenAIGenerator: () => void;
  onOpenExportModal: () => void;
  onOpenLivePreview: () => void;
  onOpenThemeSelector: () => void;
  onStartPresentation: () => void;
  onUpdateTitle: (title: string) => void;
  onResetToTemplate: () => void;
  isSaved?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  project,
  currentTheme,
  viewportMode,
  setViewportMode,
  onOpenAIGenerator,
  onOpenExportModal,
  onOpenLivePreview,
  onOpenThemeSelector,
  onStartPresentation,
  onUpdateTitle,
  onResetToTemplate,
  isSaved,
}) => {
  const isRtl = project.direction === 'rtl';

  return (
    <header className="sticky top-0 z-40 bg-[#0f111a]/95 backdrop-blur-md border-b border-[#1f2538] px-4 py-2.5 flex items-center justify-between gap-3 text-slate-200">
      {/* Left: Brand + Project Title */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 px-3 py-1.5 rounded-lg text-white font-bold text-sm shadow-md shadow-indigo-500/20 shrink-0">
          <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
          <span>Gamma AI</span>
        </div>

        <div className="h-5 w-px bg-slate-800 shrink-0" />

        {/* Editable Title */}
        <div className="flex items-center gap-2 min-w-0">
          <input
            type="text"
            value={project.title}
            onChange={(e) => onUpdateTitle(e.target.value)}
            className="bg-transparent hover:bg-slate-800/60 focus:bg-slate-900 px-2 py-1 rounded text-sm font-semibold text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 max-w-[180px] sm:max-w-[260px] truncate transition-colors"
            placeholder="اسم أو عنوان المشروع..."
            title="انقر لتعديل عنوان المشروع"
          />
          {isSaved && (
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 px-1.5 py-0.5 rounded">
              <Check className="w-3 h-3" />
              <span>محفوظ</span>
            </span>
          )}
        </div>
      </div>

      {/* Center: Viewport Toggle & Mode Icons */}
      <div className="hidden lg:flex items-center gap-1 bg-[#161a29] border border-[#252c42] p-1 rounded-lg">
        <button
          onClick={() => setViewportMode('desktop')}
          className={`p-1.5 rounded text-xs flex items-center gap-1.5 transition-all ${
            viewportMode === 'desktop'
              ? 'bg-indigo-600 text-white font-medium shadow-sm'
              : 'text-slate-400 hover:text-slate-200'
          }`}
          title="شاشة سطح المكتب (Desktop)"
        >
          <Monitor className="w-4 h-4" />
          <span className="text-[11px]">كمبيوتر</span>
        </button>
        <button
          onClick={() => setViewportMode('tablet')}
          className={`p-1.5 rounded text-xs flex items-center gap-1.5 transition-all ${
            viewportMode === 'tablet'
              ? 'bg-indigo-600 text-white font-medium shadow-sm'
              : 'text-slate-400 hover:text-slate-200'
          }`}
          title="شاشة التابلت (Tablet)"
        >
          <Tablet className="w-4 h-4" />
          <span className="text-[11px]">تابلت</span>
        </button>
        <button
          onClick={() => setViewportMode('mobile')}
          className={`p-1.5 rounded text-xs flex items-center gap-1.5 transition-all ${
            viewportMode === 'mobile'
              ? 'bg-indigo-600 text-white font-medium shadow-sm'
              : 'text-slate-400 hover:text-slate-200'
          }`}
          title="شاشة الهاتف (Mobile)"
        >
          <Smartphone className="w-4 h-4" />
          <span className="text-[11px]">موبايل</span>
        </button>
      </div>

      {/* Right Action Buttons */}
      <div className="flex items-center gap-2 shrink-0">
        {/* Theme Picker Button */}
        <button
          onClick={onOpenThemeSelector}
          className="flex items-center gap-1.5 bg-[#171b2c] hover:bg-[#20263d] border border-[#27304d] text-slate-200 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors"
          title="تغيير السمة والألوان (Themes)"
        >
          <Palette className="w-3.5 h-3.5 text-indigo-400" />
          <span className="hidden sm:inline">{currentTheme.nameAr || currentTheme.name}</span>
          <div
            className="w-2.5 h-2.5 rounded-full border border-white/20"
            style={{ backgroundColor: currentTheme.previewAccent }}
          />
        </button>

        {/* AI Generator Button */}
        <button
          onClick={onOpenAIGenerator}
          className="flex items-center gap-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold shadow-md shadow-indigo-600/30 transition-all hover:scale-[1.02]"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>توليد بالذكاء AI</span>
        </button>

        {/* Live Presentation Button */}
        <button
          onClick={onStartPresentation}
          className="hidden md:flex items-center gap-1.5 bg-[#171b2c] hover:bg-[#20263d] border border-[#27304d] text-slate-200 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors"
          title="عرض الشرائح بملء الشاشة (Slide Presentation)"
        >
          <Play className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" />
          <span>تقديم</span>
        </button>

        {/* Live Preview Button */}
        <button
          onClick={onOpenLivePreview}
          className="flex items-center gap-1.5 bg-[#171b2c] hover:bg-[#20263d] border border-[#27304d] text-slate-200 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors"
          title="معاينة حية للموقع المصدّر"
        >
          <Eye className="w-3.5 h-3.5 text-sky-400" />
          <span className="hidden sm:inline">معاينة</span>
        </button>

        {/* PRIMARY HIGHLIGHTED BUTTON: Download Website Files (تحميل ملفات الموقع) */}
        <button
          onClick={onOpenExportModal}
          className="flex items-center gap-1.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 px-3.5 py-1.5 rounded-lg text-xs font-bold shadow-lg shadow-emerald-500/25 transition-all hover:scale-[1.03] animate-none"
          title="تحميل وتنزيل ملفات الموقع كاملة (ZIP / HTML / CSS / JS)"
        >
          <Download className="w-4 h-4 stroke-[2.5]" />
          <span>تحميل ملفات الموقع</span>
        </button>
      </div>
    </header>
  );
};
