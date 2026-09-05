import React, { useState } from 'react';
import { Sparkles, X, Wand2, Check, RefreshCw, Languages, FileText, Zap } from 'lucide-react';
import { CardBlock } from '../types';

interface AICopilotCardModalProps {
  card: CardBlock | null;
  isOpen: boolean;
  onClose: () => void;
  onApplyChanges: (updatedCard: CardBlock) => void;
  isEditing: boolean;
  onRunEdit: (card: CardBlock, instruction: string, language: string) => Promise<CardBlock | null>;
}

const QUICK_INSTRUCTIONS = [
  { label: '✨ توسيع الشرح وإضافة تفاصيل غنية', instruction: 'قم بتوسيع النصوص وإضافة تفاصيل قيمة ومقنعة مع أسلوب تسويقي راقٍ.' },
  { label: '🇸🇦 ترجمة البطاقة إلى اللغة العربية بالكامل', instruction: 'ترجم جميع النصوص والشارات والعناصر إلى لغة عربية فصحى احترافية.' },
  { label: '🇬🇧 Translate card to Professional English', instruction: 'Translate all titles, subtitles, badges and items into natural modern English.' },
  { label: '🎯 اختصار النصوص وجعلها مركزة ومباشرة', instruction: 'اجعل النصوص موجزة وبليغة وموجهة مباشرة لقيمة المستخدم بدون حشو.' },
  { label: '🔥 جعل الأسلوب أكثر حماساً وإقناعاً (High Conversion)', instruction: 'اجعل العناوين والنداءات أكثر قوة وتحفيزاً للشراء والتفاعل.' },
];

export const AICopilotCardModal: React.FC<AICopilotCardModalProps> = ({
  card,
  isOpen,
  onClose,
  onApplyChanges,
  isEditing,
  onRunEdit,
}) => {
  const [customPrompt, setCustomPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [previewCard, setPreviewCard] = useState<CardBlock | null>(null);

  if (!isOpen || !card) return null;

  const handleExecute = async (instruction: string) => {
    try {
      setLoading(true);
      const result = await onRunEdit(card, instruction, 'auto');
      if (result) {
        setPreviewCard(result);
      }
    } catch (err) {
      console.error('Error running AI edit:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = () => {
    if (previewCard) {
      onApplyChanges(previewCard);
      onClose();
      setPreviewCard(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-[#0e111c] border border-[#232b45] rounded-2xl w-full max-w-xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#1c2338] bg-[#121626] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-purple-600/30 border border-purple-500/40 flex items-center justify-center text-purple-300">
              <Wand2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white">
                مساعد الذكاء الاصطناعي لتعديل البطاقة
              </h3>
              <p className="text-xs text-slate-400">
                عدّل هذه البطاقة مباشرة بالأوامر الصوتية أو النصية
              </p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-2">
              اختر أمراً سريعاً:
            </label>
            <div className="space-y-1.5">
              {QUICK_INSTRUCTIONS.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleExecute(q.instruction)}
                  disabled={loading}
                  className="w-full text-start p-2.5 rounded-xl bg-[#131728] hover:bg-[#1c223c] border border-[#232c48] hover:border-purple-500/50 text-xs text-slate-200 transition-all disabled:opacity-50 flex items-center justify-between"
                >
                  <span>{q.label}</span>
                  <Sparkles className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              أو اكتب تعليماتك المخصصة:
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder="مثال: أضف ميزة رابعة تتعلق بالأمان وحماية البيانات..."
                className="flex-1 bg-[#131728] border border-[#232c48] rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-purple-500"
              />
              <button
                onClick={() => {
                  if (customPrompt.trim()) {
                    handleExecute(customPrompt.trim());
                  }
                }}
                disabled={!customPrompt.trim() || loading}
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold disabled:opacity-50 flex items-center gap-1.5"
              >
                {loading ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <>
                    <Wand2 className="w-3.5 h-3.5" />
                    <span>تطبيق</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Preview of changes if generated */}
          {previewCard && (
            <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/40 space-y-2 animate-in fade-in">
              <span className="text-[11px] font-bold text-purple-300 block">
                معاينة التعديل الناتج من الذكاء الاصطناعي:
              </span>
              <h4 className="text-sm font-bold text-white">{previewCard.title}</h4>
              <p className="text-xs text-slate-300">{previewCard.subtitle}</p>
              <div className="pt-2 flex justify-end gap-2">
                <button
                  onClick={() => setPreviewCard(null)}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs text-slate-300 hover:text-white"
                >
                  تراجع
                </button>
                <button
                  onClick={handleApply}
                  className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1 shadow"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>اعتماد التعديل في البطاقة</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
