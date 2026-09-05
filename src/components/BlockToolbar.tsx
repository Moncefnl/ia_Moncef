import React from 'react';
import {
  Plus,
  Zap,
  Layers,
  BarChart3,
  DollarSign,
  MessageSquareQuote,
  HelpCircle,
  Flame,
  Mail,
} from 'lucide-react';
import { CardType } from '../types';

interface BlockToolbarProps {
  onAddCard: (type: CardType) => void;
}

const BLOCK_TYPES: { type: CardType; labelAr: string; icon: React.ReactNode }[] = [
  { type: 'hero', labelAr: 'قسم رئيسي (Hero)', icon: <Zap className="w-3.5 h-3.5 text-indigo-400" /> },
  { type: 'features', labelAr: 'المزايا (Features)', icon: <Layers className="w-3.5 h-3.5 text-emerald-400" /> },
  { type: 'stats', labelAr: 'الإحصائيات (Stats)', icon: <BarChart3 className="w-3.5 h-3.5 text-amber-400" /> },
  { type: 'pricing', labelAr: 'باقات الأسعار (Pricing)', icon: <DollarSign className="w-3.5 h-3.5 text-rose-400" /> },
  { type: 'testimonials', labelAr: 'آراء العملاء (Reviews)', icon: <MessageSquareQuote className="w-3.5 h-3.5 text-purple-400" /> },
  { type: 'faq', labelAr: 'الأسئلة الشائعة (FAQ)', icon: <HelpCircle className="w-3.5 h-3.5 text-sky-400" /> },
  { type: 'contact', labelAr: 'نموذج تواصل (Contact)', icon: <Mail className="w-3.5 h-3.5 text-blue-400" /> },
  { type: 'cta', labelAr: 'دعوة لاتخاذ إجراء (CTA)', icon: <Flame className="w-3.5 h-3.5 text-orange-400" /> },
];

export const BlockToolbar: React.FC<BlockToolbarProps> = ({ onAddCard }) => {
  return (
    <div className="my-8 p-4 rounded-2xl bg-[#0e1220]/80 border border-dashed border-[#232d4b] hover:border-indigo-500/50 transition-all text-center">
      <div className="flex items-center justify-center gap-2 mb-3">
        <Plus className="w-4 h-4 text-indigo-400" />
        <span className="text-xs font-bold text-slate-300">إضافة بطاقة جديدة إلى الموقع:</span>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        {BLOCK_TYPES.map((b) => (
          <button
            key={b.type}
            onClick={() => onAddCard(b.type)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#14192b] hover:bg-[#1f2642] border border-[#242e4e] hover:border-indigo-500/40 text-slate-200 text-xs font-medium transition-all hover:scale-105"
          >
            {b.icon}
            <span>{b.labelAr}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
