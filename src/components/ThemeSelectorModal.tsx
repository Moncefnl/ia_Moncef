import React from 'react';
import { X, Palette, Check, Sparkles } from 'lucide-react';
import { THEMES } from '../data/themes';
import { ThemeConfig } from '../types';

interface ThemeSelectorModalProps {
  currentThemeId: string;
  isOpen: boolean;
  onClose: () => void;
  onSelectTheme: (themeId: string) => void;
}

export const ThemeSelectorModal: React.FC<ThemeSelectorModalProps> = ({
  currentThemeId,
  isOpen,
  onClose,
  onSelectTheme,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-[#0e111c] border border-[#232b45] rounded-2xl w-full max-w-3xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#1c2338] bg-[#121626] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white">
                معرض السمات والتنسيقات البصرية (Themes)
              </h2>
              <p className="text-xs text-slate-400">
                اختر الهوية البصرية التي تناسب مشروعك؛ يتم تحديث التنسيقات فوراً
              </p>
            </div>
          </div>

          <button onClick={onClose} className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Theme Grid */}
        <div className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-h-[70vh] overflow-y-auto custom-scrollbar">
          {THEMES.map((theme) => {
            const isSelected = theme.id === currentThemeId;

            return (
              <button
                key={theme.id}
                onClick={() => {
                  onSelectTheme(theme.id);
                  onClose();
                }}
                className={`group relative rounded-2xl p-4 text-start border transition-all duration-200 cursor-pointer overflow-hidden ${
                  isSelected
                    ? 'bg-[#181f33] border-indigo-500 ring-2 ring-indigo-500/50 shadow-xl shadow-indigo-950/60'
                    : 'bg-[#121524] border-[#222a42] hover:border-indigo-500/40 hover:bg-[#161a2c]'
                }`}
              >
                {/* Theme Color Palette Preview Box */}
                <div
                  className="w-full h-24 rounded-xl p-3 mb-3 border border-white/10 flex flex-col justify-between shadow-inner relative overflow-hidden"
                  style={{ backgroundColor: theme.previewBg }}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className="w-4 h-4 rounded-full border border-white/30"
                      style={{ backgroundColor: theme.previewAccent }}
                    />
                    {theme.isDark ? (
                      <span className="text-[9px] bg-black/50 text-slate-300 px-1.5 py-0.5 rounded backdrop-blur-sm">
                        داكن
                      </span>
                    ) : (
                      <span className="text-[9px] bg-slate-200 text-slate-700 px-1.5 py-0.5 rounded">
                        فاتح
                      </span>
                    )}
                  </div>

                  <div className="space-y-1">
                    <div
                      className="h-2 rounded-full w-2/3"
                      style={{ backgroundColor: theme.previewAccent }}
                    />
                    <div className="h-1.5 rounded-full w-1/2 bg-white/20" />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xs font-bold text-white group-hover:text-indigo-300 transition-colors">
                      {theme.nameAr}
                    </h3>
                    <span className="text-[10px] text-slate-400">{theme.name}</span>
                  </div>

                  {isSelected && (
                    <div className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
