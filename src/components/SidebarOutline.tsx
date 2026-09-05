import React from 'react';
import {
  Layers,
  Plus,
  ChevronUp,
  ChevronDown,
  Trash2,
  Copy,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Layout,
  AlignRight,
  AlignLeft,
  Zap,
  HelpCircle,
  BarChart3,
  DollarSign,
  MessageSquareQuote,
  Mail,
  Flame,
} from 'lucide-react';
import { CardBlock, CardType, SiteProject } from '../types';

interface SidebarOutlineProps {
  cards: CardBlock[];
  activeCardIndex: number;
  direction: 'ltr' | 'rtl';
  onSelectCard: (index: number) => void;
  onMoveCard: (index: number, direction: 'up' | 'down') => void;
  onDuplicateCard: (index: number) => void;
  onDeleteCard: (index: number) => void;
  onAddCard: (type: CardType) => void;
  onToggleDirection: () => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

const CARD_TYPE_META: Record<CardType, { labelAr: string; labelEn: string; icon: React.ReactNode }> = {
  hero: { labelAr: 'الرئيسية (Hero)', labelEn: 'Hero Header', icon: <Zap className="w-3.5 h-3.5 text-indigo-400" /> },
  features: { labelAr: 'المزايا (Features)', labelEn: 'Feature Grid', icon: <Layers className="w-3.5 h-3.5 text-emerald-400" /> },
  columns: { labelAr: 'الأعمدة (Columns)', labelEn: 'Multi Columns', icon: <Layout className="w-3.5 h-3.5 text-cyan-400" /> },
  stats: { labelAr: 'الإحصائيات (Stats)', labelEn: 'Key Numbers', icon: <BarChart3 className="w-3.5 h-3.5 text-amber-400" /> },
  pricing: { labelAr: 'الأسعار (Pricing)', labelEn: 'Pricing Plans', icon: <DollarSign className="w-3.5 h-3.5 text-rose-400" /> },
  testimonials: { labelAr: 'التوصيات (Reviews)', labelEn: 'Testimonials', icon: <MessageSquareQuote className="w-3.5 h-3.5 text-purple-400" /> },
  faq: { labelAr: 'الأسئلة (FAQ)', labelEn: 'FAQ Accordion', icon: <HelpCircle className="w-3.5 h-3.5 text-sky-400" /> },
  cta: { labelAr: 'دعوة لاتخاذ إجراء (CTA)', labelEn: 'Call to Action', icon: <Flame className="w-3.5 h-3.5 text-orange-400" /> },
  gallery: { labelAr: 'معرض الصور (Gallery)', labelEn: 'Image Gallery', icon: <Layout className="w-3.5 h-3.5 text-teal-400" /> },
  timeline: { labelAr: 'المراحل (Timeline)', labelEn: 'Steps Timeline', icon: <Layers className="w-3.5 h-3.5 text-lime-400" /> },
  contact: { labelAr: 'التواصل (Contact)', labelEn: 'Contact Form', icon: <Mail className="w-3.5 h-3.5 text-blue-400" /> },
};

export const SidebarOutline: React.FC<SidebarOutlineProps> = ({
  cards,
  activeCardIndex,
  direction,
  onSelectCard,
  onMoveCard,
  onDuplicateCard,
  onDeleteCard,
  onAddCard,
  onToggleDirection,
  collapsed,
  onToggleCollapse,
}) => {
  const [showAddMenu, setShowAddMenu] = React.useState(false);
  const isRtl = direction === 'rtl';

  if (collapsed) {
    return (
      <div className="w-12 bg-[#0c0e17] border-e border-[#1a1f33] flex flex-col items-center py-4 gap-4 shrink-0 z-20">
        <button
          onClick={onToggleCollapse}
          className="p-2 rounded-lg bg-[#181d2f] text-slate-300 hover:text-white hover:bg-[#222942] transition-colors"
          title="توسيع القائمة الجانبية"
        >
          {isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>

        <div className="h-px w-6 bg-slate-800" />

        <div className="flex flex-col gap-2 w-full px-2">
          {cards.map((card, idx) => (
            <button
              key={card.id || idx}
              onClick={() => onSelectCard(idx)}
              className={`w-8 h-8 rounded-lg text-xs font-bold flex items-center justify-center transition-all ${
                activeCardIndex === idx
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/40 ring-2 ring-indigo-400/50'
                  : 'bg-[#151929] text-slate-400 hover:bg-[#1f253d] hover:text-slate-200'
              }`}
              title={`${idx + 1}. ${card.title || card.type}`}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <aside className="w-64 sm:w-72 bg-[#0c0e17] border-e border-[#1a1f33] flex flex-col h-[calc(100vh-53px)] shrink-0 z-20 select-none">
      {/* Top Sidebar Header */}
      <div className="p-3 border-b border-[#1a1f33] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-indigo-400" />
          <span className="text-xs font-bold text-slate-200">هيكل البطاقات ({cards.length})</span>
        </div>

        <div className="flex items-center gap-1">
          {/* RTL / LTR Direction Toggle */}
          <button
            onClick={onToggleDirection}
            className="p-1 rounded bg-[#161a29] text-slate-400 hover:text-slate-200 border border-[#242c44] text-[11px] px-1.5 flex items-center gap-1"
            title={`تغيير الاتجاه (حالياً: ${isRtl ? 'عربي RTL' : 'English LTR'})`}
          >
            {isRtl ? <AlignRight className="w-3 h-3 text-indigo-400" /> : <AlignLeft className="w-3 h-3 text-indigo-400" />}
            <span>{isRtl ? 'عربي' : 'EN'}</span>
          </button>

          <button
            onClick={onToggleCollapse}
            className="p-1 rounded text-slate-400 hover:text-slate-200 hover:bg-slate-800"
            title="طي القائمة الجانبية"
          >
            {isRtl ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Cards List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2.5 custom-scrollbar">
        {cards.map((card, index) => {
          const meta = CARD_TYPE_META[card.type] || CARD_TYPE_META.features;
          const isActive = activeCardIndex === index;

          return (
            <div
              key={card.id || index}
              onClick={() => onSelectCard(index)}
              className={`group relative rounded-xl border p-2.5 transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#181e33] border-indigo-500/70 shadow-lg shadow-indigo-950/50 ring-1 ring-indigo-500/30'
                  : 'bg-[#121524]/70 border-[#202740] hover:bg-[#161a2c] hover:border-[#2d3759]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`w-5 h-5 rounded-md text-[10px] font-bold flex items-center justify-center shrink-0 ${
                      isActive ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {index + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-300 truncate">
                      {meta.icon}
                      <span className="truncate">{card.badge || meta.labelAr}</span>
                    </div>
                    <p className="text-xs text-slate-400 truncate mt-0.5 max-w-[140px]">
                      {card.title || 'بدون عنوان'}
                    </p>
                  </div>
                </div>

                {/* Card Quick Action Tools */}
                <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onMoveCard(index, 'up');
                    }}
                    disabled={index === 0}
                    className="p-1 text-slate-400 hover:text-white disabled:opacity-20 hover:bg-slate-700/50 rounded"
                    title="تحريك لأعلى"
                  >
                    <ChevronUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onMoveCard(index, 'down');
                    }}
                    disabled={index === cards.length - 1}
                    className="p-1 text-slate-400 hover:text-white disabled:opacity-20 hover:bg-slate-700/50 rounded"
                    title="تحريك لأسفل"
                  >
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDuplicateCard(index);
                    }}
                    className="p-1 text-slate-400 hover:text-sky-300 hover:bg-slate-700/50 rounded"
                    title="تكرار البطاقة"
                  >
                    <Copy className="w-3 h-3" />
                  </button>
                  {cards.length > 1 && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteCard(index);
                      }}
                      className="p-1 text-slate-400 hover:text-rose-400 hover:bg-slate-700/50 rounded"
                      title="حذف البطاقة"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Add Card Button & Menu */}
      <div className="p-3 border-t border-[#1a1f33] bg-[#090b12] relative">
        <button
          onClick={() => setShowAddMenu(!showAddMenu)}
          className="w-full flex items-center justify-center gap-2 bg-[#161c2e] hover:bg-[#1e263d] border border-[#263152] text-slate-200 font-semibold py-2 px-3 rounded-xl text-xs transition-colors"
        >
          <Plus className="w-4 h-4 text-indigo-400" />
          <span>إضافة بطاقة جديدة +</span>
        </button>

        {showAddMenu && (
          <div className="absolute bottom-full start-3 end-3 mb-2 bg-[#131728] border border-[#263152] rounded-xl p-2 shadow-2xl z-30 grid grid-cols-2 gap-1.5 max-h-60 overflow-y-auto custom-scrollbar">
            {(Object.keys(CARD_TYPE_META) as CardType[]).map((type) => {
              const item = CARD_TYPE_META[type];
              return (
                <button
                  key={type}
                  onClick={() => {
                    onAddCard(type);
                    setShowAddMenu(false);
                  }}
                  className="flex items-center gap-2 p-2 rounded-lg bg-[#181e33] hover:bg-[#222b49] text-slate-200 text-xs text-start transition-colors"
                >
                  {item.icon}
                  <span className="text-[11px] truncate">{item.labelAr.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </aside>
  );
};
