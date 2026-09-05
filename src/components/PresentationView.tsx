import React, { useState, useEffect } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Sparkles,
  Download,
} from 'lucide-react';
import { CardBlock, SiteProject, ThemeConfig } from '../types';
import { CardRenderer } from './CardRenderer';

interface PresentationViewProps {
  project: SiteProject;
  theme: ThemeConfig;
  isOpen: boolean;
  onClose: () => void;
  onOpenExportModal: () => void;
}

export const PresentationView: React.FC<PresentationViewProps> = ({
  project,
  theme,
  isOpen,
  onClose,
  onOpenExportModal,
}) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const isRtl = project.direction === 'rtl';

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        setCurrentSlideIndex((prev) => Math.min(prev + 1, project.cards.length - 1));
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        setCurrentSlideIndex((prev) => Math.max(prev - 1, 0));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, project.cards.length, onClose]);

  if (!isOpen) return null;

  const currentCard = project.cards[currentSlideIndex] || project.cards[0];
  const progressPercent = ((currentSlideIndex + 1) / project.cards.length) * 100;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col justify-between p-4 sm:p-8 select-none transition-colors duration-300 ${theme.backgroundClass}`}
      style={{
        backgroundImage: `radial-gradient(circle at 50% 30%, ${theme.previewAccent}15 0%, transparent 70%)`,
      }}
    >
      {/* Top Header Controls */}
      <div className="flex items-center justify-between z-10">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
          <span>{project.title}</span>
          <span className="opacity-40">•</span>
          <span>شريحة {currentSlideIndex + 1} من {project.cards.length}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenExportModal}
            className="flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold px-3 py-1.5 rounded-xl shadow transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">تحميل كود الموقع</span>
          </button>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-black/40 hover:bg-black/60 border border-white/10 text-slate-300 hover:text-white transition-colors"
            title="إنهاء العرض (ESC)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Slide Card Container */}
      <div className="flex-1 flex items-center justify-center max-w-5xl mx-auto w-full my-auto py-6">
        <div className="w-full transform transition-all duration-300 animate-in fade-in zoom-in-95">
          <CardRenderer
            card={currentCard}
            index={currentSlideIndex}
            totalCards={project.cards.length}
            isActive={true}
            theme={theme}
            direction={project.direction}
            onUpdateCard={() => {}}
            onDeleteCard={() => {}}
            onDuplicateCard={() => {}}
            onMoveCard={() => {}}
            onOpenAICopilot={() => {}}
          />
        </div>
      </div>

      {/* Bottom Slide Navigation Bar */}
      <div className="flex items-center justify-between gap-4 max-w-4xl mx-auto w-full z-10 bg-black/40 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/10">
        <button
          onClick={() => setCurrentSlideIndex((prev) => Math.max(prev - 1, 0))}
          disabled={currentSlideIndex === 0}
          className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/15 disabled:opacity-20 text-xs font-bold text-slate-200 transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
          <span>السابق</span>
        </button>

        {/* Progress Bar */}
        <div className="flex-1 mx-4 flex flex-col items-center gap-1">
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="text-[10px] text-slate-400">استخدم أسهم لوحة المفاتيح أو المسافة للتنقل</span>
        </div>

        <button
          onClick={() => setCurrentSlideIndex((prev) => Math.min(prev + 1, project.cards.length - 1))}
          disabled={currentSlideIndex === project.cards.length - 1}
          className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/15 disabled:opacity-20 text-xs font-bold text-slate-200 transition-colors"
        >
          <span>التالي</span>
          <ChevronLeft className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
