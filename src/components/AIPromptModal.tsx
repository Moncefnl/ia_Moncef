import React, { useState } from 'react';
import {
  Sparkles,
  X,
  Globe,
  Layers,
  FileText,
  Zap,
  ArrowRight,
  Sliders,
  CheckCircle,
} from 'lucide-react';
import { ProjectType } from '../types';

interface AIPromptModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGenerate: (params: {
    prompt: string;
    type: ProjectType;
    numCards: number;
    language: 'ar' | 'en' | 'auto';
    tone: string;
  }) => Promise<void>;
  isGenerating: boolean;
}

const SAMPLE_PROMPTS = [
  {
    titleAr: 'موقع شركة ناشئة لخدمات الذكاء الاصطناعي',
    titleEn: 'AI SaaS Platform Landing Page',
    prompt: 'موقع عصري لشركة ناشئة تقدم حلول الذكاء الاصطناعي التوليدي للشركات وتطبيقات الويب السريعة',
    type: 'webpage' as ProjectType,
  },
  {
    titleAr: 'عرض تقديمي لإطلاق منتج تقني جديد',
    titleEn: 'Product Launch Pitch Deck',
    prompt: 'عرض تقديمي احترافي مكون من 6 شرائح لجذب المستثمرين لمنتج تطبيق سحابي لإدارة المهام',
    type: 'presentation' as ProjectType,
  },
  {
    titleAr: 'موقع معرض أعمال (Portfolio) لمصمم ومطور',
    titleEn: 'Designer & Developer Portfolio',
    prompt: 'موقع شخصي أنيق لمطور واجهات ومصمم UX/UI مع استعراض المشاريع والمهارات ونموذج تواصل',
    type: 'webpage' as ProjectType,
  },
  {
    titleAr: 'صفحة هبوط لوكالة تسويق رقمي وإعلانات',
    titleEn: 'Digital Marketing Agency Landing Page',
    prompt: 'صفحة هبوط جذابة لوكالة تسويق رقمي تركز على زيادة المبيعات وإدارة الحملات الإعلانية مع باقات الأسعار',
    type: 'webpage' as ProjectType,
  },
];

export const AIPromptModal: React.FC<AIPromptModalProps> = ({
  isOpen,
  onClose,
  onGenerate,
  isGenerating,
}) => {
  const [prompt, setPrompt] = useState('');
  const [type, setType] = useState<ProjectType>('webpage');
  const [numCards, setNumCards] = useState<number>(6);
  const [language, setLanguage] = useState<'ar' | 'en' | 'auto'>('auto');
  const [tone, setTone] = useState<string>('professional');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isGenerating) return;
    await onGenerate({
      prompt: prompt.trim(),
      type,
      numCards,
      language,
      tone,
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-[#0e111c] border border-[#232b45] rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#1c2338] bg-[#121626] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-600/30">
              <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white">
                توليد موقع أو عرض جديد بالذكاء الاصطناعي (Gamma AI)
              </h2>
              <p className="text-xs text-slate-400">
                اكتب فكرتك وسيقوم الذكاء الاصطناعي ببناء الهيكل والتصميم والمحتوى
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            disabled={isGenerating}
            className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition-colors disabled:opacity-30"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-5">
          {/* Format / Type Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-2">نوع المشروع:</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setType('webpage')}
                className={`p-3 rounded-xl border text-start flex flex-col gap-1 transition-all ${
                  type === 'webpage'
                    ? 'bg-indigo-950/60 border-indigo-500 text-white ring-1 ring-indigo-500/50'
                    : 'bg-[#121626] border-[#222a44] text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-bold">
                  <Globe className="w-4 h-4 text-indigo-400" />
                  <span>صفحة ويب (Webpage)</span>
                </div>
                <span className="text-[11px] text-slate-400">موقع كامل متجاوب قابل للتمرير</span>
              </button>

              <button
                type="button"
                onClick={() => setType('presentation')}
                className={`p-3 rounded-xl border text-start flex flex-col gap-1 transition-all ${
                  type === 'presentation'
                    ? 'bg-indigo-950/60 border-indigo-500 text-white ring-1 ring-indigo-500/50'
                    : 'bg-[#121626] border-[#222a44] text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-bold">
                  <Layers className="w-4 h-4 text-purple-400" />
                  <span>عرض شرائح (Deck)</span>
                </div>
                <span className="text-[11px] text-slate-400">شرائح تقديمية تفاعلية</span>
              </button>

              <button
                type="button"
                onClick={() => setType('document')}
                className={`p-3 rounded-xl border text-start flex flex-col gap-1 transition-all ${
                  type === 'document'
                    ? 'bg-indigo-950/60 border-indigo-500 text-white ring-1 ring-indigo-500/50'
                    : 'bg-[#121626] border-[#222a44] text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-bold">
                  <FileText className="w-4 h-4 text-emerald-400" />
                  <span>مستند تفاعلي (Doc)</span>
                </div>
                <span className="text-[11px] text-slate-400">تقرير أو مقترح أعمال منظم</span>
              </button>
            </div>
          </div>

          {/* Prompt Textarea */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-2">
              ماذا تريد أن تبني؟ (اكتب وصفاً لفكرة موقعك أو مشروعك):
            </label>
            <textarea
              rows={4}
              required
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="مثال: موقع هبوط لشركة ناشئة في مجال الذكاء الاصطناعي تقدم حلول أتمتة الأعمال، مع قسم للمزايا، والإحصائيات، وباقات الأسعار، ونموذج تواصل..."
              className="w-full bg-[#121626] border border-[#222a44] rounded-xl p-3 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none leading-relaxed"
            />
          </div>

          {/* Sample Prompts */}
          <div>
            <span className="text-[11px] font-semibold text-slate-400 block mb-2">
              أو اختر من الأفكار الجاهزة:
            </span>
            <div className="flex flex-wrap gap-2">
              {SAMPLE_PROMPTS.map((sample, sIdx) => (
                <button
                  key={sIdx}
                  type="button"
                  onClick={() => {
                    setPrompt(sample.prompt);
                    setType(sample.type);
                  }}
                  className="text-xs bg-[#141829] hover:bg-[#1f253d] border border-[#232b45] text-slate-300 hover:text-white px-3 py-1.5 rounded-lg transition-colors text-start"
                >
                  ✦ {sample.titleAr}
                </button>
              ))}
            </div>
          </div>

          {/* Controls: Number of Cards & Language */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#121626] p-4 rounded-xl border border-[#1f263e]">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                عدد البطاقات / الأقسام: ({numCards})
              </label>
              <input
                type="range"
                min={3}
                max={10}
                value={numCards}
                onChange={(e) => setNumCards(Number(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>3 (بسيط)</span>
                <span>6 (شامل)</span>
                <span>10 (مفصل)</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">اللغة:</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as any)}
                className="w-full bg-[#181e33] border border-[#273150] text-slate-200 text-xs rounded-lg p-2 focus:outline-none focus:border-indigo-500"
              >
                <option value="auto">تلقائي (حسب لغة الوصف)</option>
                <option value="ar">العربية (Arabic - RTL)</option>
                <option value="en">الإنجليزية (English - LTR)</option>
              </select>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isGenerating}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              إلغاء
            </button>

            <button
              type="submit"
              disabled={!prompt.trim() || isGenerating}
              className="py-2.5 px-6 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition-all disabled:opacity-50 cursor-pointer"
            >
              {isGenerating ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>جاري التوليد بالذكاء الاصطناعي...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>توليد الموقع الآن ✨</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
