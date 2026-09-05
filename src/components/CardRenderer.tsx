import React, { useState } from 'react';
import {
  Sparkles,
  Trash2,
  Copy,
  ChevronUp,
  ChevronDown,
  Image as ImageIcon,
  Plus,
  X,
  Check,
  Zap,
  Wand2,
  ExternalLink,
  HelpCircle,
  BarChart3,
  DollarSign,
  MessageSquareQuote,
  Flame,
  Layout,
  Mail,
} from 'lucide-react';
import { CardBlock, CardType, ThemeConfig, FeatureItem, PricingPlan, TestimonialItem, FaqItem, StatItem } from '../types';

interface CardRendererProps {
  card: CardBlock;
  index: number;
  totalCards: number;
  isActive: boolean;
  theme: ThemeConfig;
  direction: 'ltr' | 'rtl';
  onUpdateCard: (updated: CardBlock) => void;
  onDeleteCard: () => void;
  onDuplicateCard: () => void;
  onMoveCard: (dir: 'up' | 'down') => void;
  onOpenAICopilot: (card: CardBlock) => void;
}

const UNSPLASH_PRESETS = [
  { label: 'Technology / AI', url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=80' },
  { label: 'SaaS / Dashboard', url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&auto=format&fit=crop&q=80' },
  { label: 'Business / Team', url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&auto=format&fit=crop&q=80' },
  { label: 'Creative / Studio', url: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=1200&auto=format&fit=crop&q=80' },
  { label: 'Mobile / Device', url: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&auto=format&fit=crop&q=80' },
  { label: 'Modern Abstract', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80' },
];

export const CardRenderer: React.FC<CardRendererProps> = ({
  card,
  index,
  totalCards,
  isActive,
  theme,
  direction,
  onUpdateCard,
  onDeleteCard,
  onDuplicateCard,
  onMoveCard,
  onOpenAICopilot,
}) => {
  const [showImagePicker, setShowImagePicker] = useState(false);
  const [customImageUrl, setCustomImageUrl] = useState('');
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(0);
  const isRtl = direction === 'rtl';

  // Helper updater for top-level fields
  const handleFieldChange = (field: keyof CardBlock, value: any) => {
    onUpdateCard({
      ...card,
      [field]: value,
    });
  };

  return (
    <div
      id={card.id || `card-${index}`}
      className={`group relative rounded-2xl transition-all duration-300 ${
        theme.cardBgClass
      } ${
        isActive
          ? 'ring-2 ring-indigo-500/80 shadow-2xl shadow-indigo-950/60'
          : 'hover:border-indigo-500/40 shadow-xl'
      } p-6 sm:p-10 mb-8`}
    >
      {/* Floating Card Actions Bar (Top-Right / Top-Left depending on direction) */}
      <div
        className={`absolute top-4 ${
          isRtl ? 'left-4' : 'right-4'
        } flex items-center gap-1.5 bg-[#0f121d]/90 backdrop-blur-md border border-[#232a42] p-1 rounded-xl shadow-lg opacity-80 group-hover:opacity-100 transition-opacity z-10`}
      >
        {/* Card Number Badge */}
        <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
          #{index + 1}
        </span>

        {/* AI Copilot Edit Button */}
        <button
          onClick={() => onOpenAICopilot(card)}
          className="flex items-center gap-1 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-[11px] font-semibold px-2 py-1 rounded-lg shadow-sm transition-all"
          title="تحسين أو تعديل هذه البطاقة بالذكاء الاصطناعي"
        >
          <Sparkles className="w-3 h-3 text-amber-300" />
          <span className="hidden sm:inline">تعديل AI</span>
        </button>

        {/* Image Picker Trigger */}
        {(card.type === 'hero' || card.type === 'gallery' || card.type === 'columns') && (
          <button
            onClick={() => setShowImagePicker(!showImagePicker)}
            className="p-1 text-slate-400 hover:text-cyan-400 hover:bg-slate-800 rounded-lg transition-colors"
            title="تغيير الصورة"
          >
            <ImageIcon className="w-3.5 h-3.5" />
          </button>
        )}

        <div className="h-3 w-px bg-slate-700 mx-0.5" />

        <button
          onClick={() => onMoveCard('up')}
          disabled={index === 0}
          className="p-1 text-slate-400 hover:text-white disabled:opacity-20 hover:bg-slate-800 rounded transition-colors"
          title="تحريك لأعلى"
        >
          <ChevronUp className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => onMoveCard('down')}
          disabled={index === totalCards - 1}
          className="p-1 text-slate-400 hover:text-white disabled:opacity-20 hover:bg-slate-800 rounded transition-colors"
          title="تحريك لأسفل"
        >
          <ChevronDown className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={onDuplicateCard}
          className="p-1 text-slate-400 hover:text-sky-300 hover:bg-slate-800 rounded transition-colors"
          title="تكرار البطاقة"
        >
          <Copy className="w-3.5 h-3.5" />
        </button>
        {totalCards > 1 && (
          <button
            onClick={onDeleteCard}
            className="p-1 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded transition-colors"
            title="حذف البطاقة"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Image Picker Dropdown */}
      {showImagePicker && (
        <div className="mb-6 p-4 rounded-xl bg-[#090c14] border border-[#232c45] shadow-2xl animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-200">اختر صورة جاهزة أو الصق رابط صورة:</span>
            <button onClick={() => setShowImagePicker(false)} className="text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-3">
            {UNSPLASH_PRESETS.map((preset, pIdx) => (
              <button
                key={pIdx}
                onClick={() => {
                  handleFieldChange('imageUrl', preset.url);
                  setShowImagePicker(false);
                }}
                className="group/img relative rounded-lg overflow-hidden border border-slate-700 hover:border-indigo-500 aspect-video"
              >
                <img src={preset.url} alt={preset.label} className="w-full h-full object-cover" />
                <span className="absolute inset-0 bg-black/60 flex items-center justify-center text-[10px] text-white opacity-0 group-hover/img:opacity-100 transition-opacity p-1 text-center font-medium">
                  {preset.label}
                </span>
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="أو ضع رابط صورة مخصص (https://...)"
              value={customImageUrl}
              onChange={(e) => setCustomImageUrl(e.target.value)}
              className="flex-1 bg-[#131726] border border-[#242d48] text-xs px-3 py-1.5 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500"
            />
            <button
              onClick={() => {
                if (customImageUrl.trim()) {
                  handleFieldChange('imageUrl', customImageUrl.trim());
                  setShowImagePicker(false);
                  setCustomImageUrl('');
                }
              }}
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs px-3 py-1.5 rounded-lg font-semibold"
            >
              تطبيق
            </button>
          </div>
        </div>
      )}

      {/* --- RENDER CARD BY TYPE --- */}

      {/* 1. HERO BLOCK */}
      {card.type === 'hero' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            {/* Badge */}
            <div className="inline-block">
              <input
                type="text"
                value={card.badge || ''}
                onChange={(e) => handleFieldChange('badge', e.target.value)}
                placeholder="شارة تعريفية (Badge)..."
                className={`text-xs font-semibold px-3 py-1 rounded-full ${theme.badgeClass} focus:outline-none focus:ring-1 focus:ring-indigo-400`}
              />
            </div>

            {/* Hero Title */}
            <textarea
              value={card.title}
              onChange={(e) => handleFieldChange('title', e.target.value)}
              rows={2}
              className={`w-full bg-transparent resize-none text-2xl sm:text-4xl font-extrabold ${theme.textPrimaryClass} focus:outline-none focus:bg-slate-900/30 rounded p-1`}
              placeholder="عنوان رئيسي جذاب..."
            />

            {/* Subtitle */}
            <textarea
              value={card.subtitle || ''}
              onChange={(e) => handleFieldChange('subtitle', e.target.value)}
              rows={3}
              className={`w-full bg-transparent resize-none text-sm sm:text-base ${theme.textSecondaryClass} focus:outline-none focus:bg-slate-900/30 rounded p-1 leading-relaxed`}
              placeholder="وصف تفصيلي أو قيمة فريدة تقدمها..."
            />

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <div className="flex items-center gap-1">
                <input
                  type="text"
                  value={card.ctaText || 'ابدأ الآن'}
                  onChange={(e) => handleFieldChange('ctaText', e.target.value)}
                  className={`text-xs sm:text-sm font-bold px-4 py-2 rounded-xl ${theme.buttonPrimaryClass} focus:outline-none`}
                  placeholder="نص الزر الرئيسي"
                />
              </div>
              <div className="flex items-center gap-1">
                <input
                  type="text"
                  value={card.secondaryCtaText || 'استكشف المزيد'}
                  onChange={(e) => handleFieldChange('secondaryCtaText', e.target.value)}
                  className={`text-xs sm:text-sm font-semibold px-4 py-2 rounded-xl ${theme.buttonSecondaryClass} focus:outline-none`}
                  placeholder="نص الزر الثانوي"
                />
              </div>
            </div>
          </div>

          {/* Hero Image */}
          {card.imageUrl && (
            <div className="relative rounded-2xl overflow-hidden border border-[#263050] shadow-2xl group/img">
              <img
                src={card.imageUrl}
                alt={card.title}
                className="w-full h-auto max-h-[360px] object-cover transition-transform duration-500 group-hover/img:scale-105"
              />
              <button
                onClick={() => setShowImagePicker(true)}
                className="absolute bottom-3 end-3 bg-black/70 hover:bg-black/90 text-white text-xs px-2.5 py-1 rounded-lg backdrop-blur-sm flex items-center gap-1 font-medium transition-colors"
              >
                <ImageIcon className="w-3 h-3" />
                <span>تغيير الصورة</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* 2. FEATURES GRID */}
      {card.type === 'features' && (
        <div>
          <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
            <input
              type="text"
              value={card.badge || ''}
              onChange={(e) => handleFieldChange('badge', e.target.value)}
              placeholder="شارة القسم..."
              className={`text-xs font-semibold px-3 py-1 rounded-full ${theme.badgeClass} focus:outline-none`}
            />
            <input
              type="text"
              value={card.title}
              onChange={(e) => handleFieldChange('title', e.target.value)}
              className={`w-full text-center bg-transparent text-xl sm:text-3xl font-extrabold ${theme.textPrimaryClass} focus:outline-none focus:bg-slate-900/30 rounded p-1`}
              placeholder="عنوان قسم المزايا..."
            />
            <textarea
              value={card.subtitle || ''}
              onChange={(e) => handleFieldChange('subtitle', e.target.value)}
              rows={2}
              className={`w-full text-center bg-transparent resize-none text-xs sm:text-sm ${theme.textSecondaryClass} focus:outline-none focus:bg-slate-900/30 rounded p-1`}
              placeholder="وصف مختصر لمزايا المنتج..."
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {(card.items || [
              { icon: '⚡', title: 'سرعة فائقة', description: 'أداء عالي وسرعة استجابة متناهية في كافة العمليات.' },
              { icon: '🛡️', title: 'أمان معتمد', description: 'حماية وتشفير متكامل وفق أفضل الممارسات العالمية.' },
              { icon: '✨', title: 'تصميم ساحر', description: 'واجهات بصرية متناسقة وجذابة تأسر عيون الزوار.' },
            ]).map((item: FeatureItem, fIdx: number) => (
              <div
                key={fIdx}
                className="bg-[#101422]/70 border border-[#202942] hover:border-indigo-500/50 p-4 rounded-xl space-y-2 transition-all"
              >
                <div className="w-9 h-9 rounded-lg bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-lg">
                  {item.icon || '✦'}
                </div>
                <input
                  type="text"
                  value={item.title}
                  onChange={(e) => {
                    const newItems = [...(card.items || [])];
                    newItems[fIdx] = { ...item, title: e.target.value };
                    handleFieldChange('items', newItems);
                  }}
                  className={`w-full bg-transparent font-bold text-sm sm:text-base ${theme.textPrimaryClass} focus:outline-none focus:bg-slate-900/30 rounded`}
                  placeholder="عنوان الميزة..."
                />
                <textarea
                  value={item.description}
                  onChange={(e) => {
                    const newItems = [...(card.items || [])];
                    newItems[fIdx] = { ...item, description: e.target.value };
                    handleFieldChange('items', newItems);
                  }}
                  rows={2}
                  className={`w-full bg-transparent resize-none text-xs ${theme.textSecondaryClass} focus:outline-none focus:bg-slate-900/30 rounded leading-relaxed`}
                  placeholder="شرح تفصيلي للميزة..."
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. STATS BLOCK */}
      {card.type === 'stats' && (
        <div>
          <div className="text-center max-w-xl mx-auto mb-8 space-y-2">
            <input
              type="text"
              value={card.badge || ''}
              onChange={(e) => handleFieldChange('badge', e.target.value)}
              placeholder="شارة الإحصائيات..."
              className={`text-xs font-semibold px-3 py-1 rounded-full ${theme.badgeClass} focus:outline-none`}
            />
            <input
              type="text"
              value={card.title}
              onChange={(e) => handleFieldChange('title', e.target.value)}
              className={`w-full text-center bg-transparent text-xl sm:text-3xl font-extrabold ${theme.textPrimaryClass} focus:outline-none`}
              placeholder="عنوان الإحصائيات..."
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {(card.stats || [
              { value: '99.9%', label: 'مستوى التوافر', description: 'جاهزية مستمرة' },
              { value: '10x', label: 'توفير الوقت', description: 'أداء مضاعف' },
              { value: '+50K', label: 'مستخدم نشط', description: 'حول العالم' },
            ]).map((stat: StatItem, sIdx: number) => (
              <div
                key={sIdx}
                className="text-center p-6 rounded-xl bg-[#101422]/60 border border-[#202942] space-y-1"
              >
                <input
                  type="text"
                  value={stat.value}
                  onChange={(e) => {
                    const newStats = [...(card.stats || [])];
                    newStats[sIdx] = { ...stat, value: e.target.value };
                    handleFieldChange('stats', newStats);
                  }}
                  className={`w-full text-center bg-transparent text-3xl sm:text-4xl font-extrabold bg-gradient-to-r ${theme.accentGradientClass} bg-clip-text text-transparent focus:outline-none`}
                  placeholder="99%"
                />
                <input
                  type="text"
                  value={stat.label}
                  onChange={(e) => {
                    const newStats = [...(card.stats || [])];
                    newStats[sIdx] = { ...stat, label: e.target.value };
                    handleFieldChange('stats', newStats);
                  }}
                  className={`w-full text-center bg-transparent font-semibold text-sm ${theme.textPrimaryClass} focus:outline-none`}
                  placeholder="الوصف الأساسي"
                />
                <input
                  type="text"
                  value={stat.description || ''}
                  onChange={(e) => {
                    const newStats = [...(card.stats || [])];
                    newStats[sIdx] = { ...stat, description: e.target.value };
                    handleFieldChange('stats', newStats);
                  }}
                  className={`w-full text-center bg-transparent text-xs ${theme.textMutedClass} focus:outline-none`}
                  placeholder="تفصيل إضافي..."
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. PRICING PLANS */}
      {card.type === 'pricing' && (
        <div>
          <div className="text-center max-w-xl mx-auto mb-8 space-y-2">
            <input
              type="text"
              value={card.badge || ''}
              onChange={(e) => handleFieldChange('badge', e.target.value)}
              placeholder="شارة خطط الأسعار..."
              className={`text-xs font-semibold px-3 py-1 rounded-full ${theme.badgeClass} focus:outline-none`}
            />
            <input
              type="text"
              value={card.title}
              onChange={(e) => handleFieldChange('title', e.target.value)}
              className={`w-full text-center bg-transparent text-xl sm:text-3xl font-extrabold ${theme.textPrimaryClass} focus:outline-none`}
              placeholder="عنوان خطط الأسعار..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {(card.plans || [
              { name: 'الباقة الأساسية', price: '$19', period: '/شهرياً', description: 'لتجربة الميزات الأساسية', features: ['5 مواقع ذكية', 'تحميل كود HTML', 'دعم بريدي'], highlighted: false },
              { name: 'الباقة الاحترافية Pro', price: '$49', period: '/شهرياً', description: 'للمبدعين والشركات', features: ['مواقع غير محدودة', 'تحميل ZIP كامل', 'دعم فني مباشر', 'تخصيص الكود'], highlighted: true },
            ]).map((plan: PricingPlan, pIdx: number) => (
              <div
                key={pIdx}
                className={`relative rounded-2xl p-6 border flex flex-col justify-between ${
                  plan.highlighted
                    ? 'bg-[#151a2d] border-indigo-500 shadow-xl shadow-indigo-950/50'
                    : 'bg-[#101422]/70 border-[#202942]'
                }`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 end-6 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-[10px] font-bold uppercase px-3 py-0.5 rounded-full shadow">
                    الأكثر طلباً
                  </span>
                )}

                <div className="space-y-3">
                  <input
                    type="text"
                    value={plan.name}
                    onChange={(e) => {
                      const newPlans = [...(card.plans || [])];
                      newPlans[pIdx] = { ...plan, name: e.target.value };
                      handleFieldChange('plans', newPlans);
                    }}
                    className={`w-full bg-transparent font-bold text-lg ${theme.textPrimaryClass} focus:outline-none`}
                  />
                  <input
                    type="text"
                    value={plan.description}
                    onChange={(e) => {
                      const newPlans = [...(card.plans || [])];
                      newPlans[pIdx] = { ...plan, description: e.target.value };
                      handleFieldChange('plans', newPlans);
                    }}
                    className={`w-full bg-transparent text-xs ${theme.textSecondaryClass} focus:outline-none`}
                  />
                  <div className="flex items-baseline gap-2 py-2">
                    <input
                      type="text"
                      value={plan.price}
                      onChange={(e) => {
                        const newPlans = [...(card.plans || [])];
                        newPlans[pIdx] = { ...plan, price: e.target.value };
                        handleFieldChange('plans', newPlans);
                      }}
                      className={`bg-transparent text-3xl font-extrabold ${theme.textPrimaryClass} focus:outline-none max-w-[120px]`}
                    />
                    <input
                      type="text"
                      value={plan.period || '/شهرياً'}
                      onChange={(e) => {
                        const newPlans = [...(card.plans || [])];
                        newPlans[pIdx] = { ...plan, period: e.target.value };
                        handleFieldChange('plans', newPlans);
                      }}
                      className={`bg-transparent text-xs ${theme.textMutedClass} focus:outline-none max-w-[80px]`}
                    />
                  </div>

                  <div className="space-y-1.5 pt-2">
                    {plan.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2 text-xs text-slate-300">
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <input
                          type="text"
                          value={feat}
                          onChange={(e) => {
                            const newPlans = [...(card.plans || [])];
                            const newFeats = [...plan.features];
                            newFeats[fIdx] = e.target.value;
                            newPlans[pIdx] = { ...plan, features: newFeats };
                            handleFieldChange('plans', newPlans);
                          }}
                          className="w-full bg-transparent focus:outline-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6">
                  <button
                    className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all ${
                      plan.highlighted ? theme.buttonPrimaryClass : theme.buttonSecondaryClass
                    }`}
                  >
                    {plan.buttonText || 'اختيار هذه الخطة'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. TESTIMONIALS */}
      {card.type === 'testimonials' && (
        <div>
          <div className="text-center max-w-xl mx-auto mb-8 space-y-2">
            <input
              type="text"
              value={card.badge || ''}
              onChange={(e) => handleFieldChange('badge', e.target.value)}
              placeholder="شارة آراء العملاء..."
              className={`text-xs font-semibold px-3 py-1 rounded-full ${theme.badgeClass} focus:outline-none`}
            />
            <input
              type="text"
              value={card.title}
              onChange={(e) => handleFieldChange('title', e.target.value)}
              className={`w-full text-center bg-transparent text-xl sm:text-3xl font-extrabold ${theme.textPrimaryClass} focus:outline-none`}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(card.testimonials || [
              { quote: 'تجربة رائعة مكنتنا من إطلاق مشروعنا في نصف الوقت المطلوب.', author: 'سارة خالد', role: 'مديرة تسويق', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80' },
              { quote: 'تنزيل ملفات الموقع كاملة بضغطة زر ميزة فريدة جداً لا تجدها بسهولة.', author: 'فيصل العتيبي', role: 'مؤسس شركة تقنية', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80' },
            ]).map((test: TestimonialItem, tIdx: number) => (
              <div
                key={tIdx}
                className="p-5 rounded-xl bg-[#101422]/70 border border-[#202942] flex flex-col justify-between space-y-4"
              >
                <textarea
                  value={test.quote}
                  onChange={(e) => {
                    const newTests = [...(card.testimonials || [])];
                    newTests[tIdx] = { ...test, quote: e.target.value };
                    handleFieldChange('testimonials', newTests);
                  }}
                  rows={3}
                  className={`w-full bg-transparent resize-none text-xs sm:text-sm italic ${theme.textSecondaryClass} focus:outline-none leading-relaxed`}
                />
                <div className="flex items-center gap-3 pt-2">
                  {test.avatar && (
                    <img src={test.avatar} alt={test.author} className="w-9 h-9 rounded-full object-cover border border-indigo-400" />
                  )}
                  <div>
                    <input
                      type="text"
                      value={test.author}
                      onChange={(e) => {
                        const newTests = [...(card.testimonials || [])];
                        newTests[tIdx] = { ...test, author: e.target.value };
                        handleFieldChange('testimonials', newTests);
                      }}
                      className={`bg-transparent font-bold text-xs ${theme.textPrimaryClass} focus:outline-none`}
                    />
                    <input
                      type="text"
                      value={test.role || ''}
                      onChange={(e) => {
                        const newTests = [...(card.testimonials || [])];
                        newTests[tIdx] = { ...test, role: e.target.value };
                        handleFieldChange('testimonials', newTests);
                      }}
                      className={`block bg-transparent text-[11px] ${theme.textMutedClass} focus:outline-none`}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. FAQ ACCORDION */}
      {card.type === 'faq' && (
        <div>
          <div className="text-center max-w-xl mx-auto mb-8 space-y-2">
            <input
              type="text"
              value={card.badge || ''}
              onChange={(e) => handleFieldChange('badge', e.target.value)}
              placeholder="شارة الأسئلة الشائعة..."
              className={`text-xs font-semibold px-3 py-1 rounded-full ${theme.badgeClass} focus:outline-none`}
            />
            <input
              type="text"
              value={card.title}
              onChange={(e) => handleFieldChange('title', e.target.value)}
              className={`w-full text-center bg-transparent text-xl sm:text-3xl font-extrabold ${theme.textPrimaryClass} focus:outline-none`}
            />
          </div>

          <div className="space-y-3 max-w-3xl mx-auto">
            {(card.faqs || [
              { question: 'كيف أقوم بتحميل ملفات الموقع واستضافتها؟', answer: 'انقر على زر "تحميل ملفات الموقع" في الأعلى لتحميل ملف ZIP كامل يحتوي على HTML و CSS و JS جاهزة للاستضافة.' },
              { question: 'هل يمكنني التعديل على الكود بعد التنزيل؟', answer: 'نعم! الكود نظيف ومعياري ويمكن فتحه وتعديله بأي محرر مثل VS Code بسهولة.' },
            ]).map((faq: FaqItem, fIdx: number) => {
              const isOpen = activeFaqIndex === fIdx;
              return (
                <div
                  key={fIdx}
                  className="border border-[#232b45] rounded-xl bg-[#101422]/60 overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setActiveFaqIndex(isOpen ? null : fIdx)}
                    className="w-full p-4 flex items-center justify-between gap-4 text-start font-bold text-sm text-slate-200 hover:text-white"
                  >
                    <input
                      type="text"
                      value={faq.question}
                      onClick={(e) => e.stopPropagation()}
                      onChange={(e) => {
                        const newFaqs = [...(card.faqs || [])];
                        newFaqs[fIdx] = { ...faq, question: e.target.value };
                        handleFieldChange('faqs', newFaqs);
                      }}
                      className="w-full bg-transparent focus:outline-none"
                    />
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="p-4 pt-0 border-t border-[#1c2338]">
                      <textarea
                        value={faq.answer}
                        onChange={(e) => {
                          const newFaqs = [...(card.faqs || [])];
                          newFaqs[fIdx] = { ...faq, answer: e.target.value };
                          handleFieldChange('faqs', newFaqs);
                        }}
                        rows={2}
                        className={`w-full bg-transparent resize-none text-xs ${theme.textSecondaryClass} focus:outline-none leading-relaxed`}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 7. CONTACT FORM BLOCK */}
      {card.type === 'contact' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <input
              type="text"
              value={card.badge || ''}
              onChange={(e) => handleFieldChange('badge', e.target.value)}
              placeholder="شارة التواصل..."
              className={`text-xs font-semibold px-3 py-1 rounded-full ${theme.badgeClass} focus:outline-none`}
            />
            <input
              type="text"
              value={card.title}
              onChange={(e) => handleFieldChange('title', e.target.value)}
              className={`w-full bg-transparent text-xl sm:text-3xl font-extrabold ${theme.textPrimaryClass} focus:outline-none`}
            />
            <textarea
              value={card.subtitle || ''}
              onChange={(e) => handleFieldChange('subtitle', e.target.value)}
              rows={2}
              className={`w-full bg-transparent resize-none text-xs sm:text-sm ${theme.textSecondaryClass} focus:outline-none`}
            />
            <div className="space-y-2 pt-4 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-indigo-400" />
                <input
                  type="text"
                  value={card.contactEmail || 'contact@example.com'}
                  onChange={(e) => handleFieldChange('contactEmail', e.target.value)}
                  className="bg-transparent focus:outline-none w-full"
                />
              </div>
            </div>
          </div>

          <div className="bg-[#0f1322] border border-[#232b45] p-5 rounded-xl space-y-3">
            <div>
              <label className="text-[11px] font-semibold text-slate-400 block mb-1">الاسم الكامل</label>
              <input type="text" disabled placeholder="الاسم هنا..." className="w-full bg-[#161a2c] border border-[#252e4a] rounded-lg px-3 py-1.5 text-xs text-slate-300 opacity-80" />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-400 block mb-1">البريد الإلكتروني</label>
              <input type="email" disabled placeholder="user@example.com" className="w-full bg-[#161a2c] border border-[#252e4a] rounded-lg px-3 py-1.5 text-xs text-slate-300 opacity-80" />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-400 block mb-1">الرسالة</label>
              <textarea disabled rows={3} placeholder="اكتب استفسارك هنا..." className="w-full bg-[#161a2c] border border-[#252e4a] rounded-lg px-3 py-1.5 text-xs text-slate-300 opacity-80 resize-none" />
            </div>
            <button className={`w-full py-2 rounded-lg text-xs font-bold ${theme.buttonPrimaryClass}`}>
              إرسال الرسالة →
            </button>
          </div>
        </div>
      )}

      {/* 8. CTA BANNER (Call to Action) */}
      {card.type === 'cta' && (
        <div className="text-center max-w-2xl mx-auto space-y-4 py-4">
          <input
            type="text"
            value={card.badge || ''}
            onChange={(e) => handleFieldChange('badge', e.target.value)}
            placeholder="شارة الدعوة للعمل..."
            className={`text-xs font-semibold px-3 py-1 rounded-full ${theme.badgeClass} focus:outline-none`}
          />
          <textarea
            value={card.title}
            onChange={(e) => handleFieldChange('title', e.target.value)}
            rows={2}
            className={`w-full text-center bg-transparent resize-none text-2xl sm:text-4xl font-extrabold ${theme.textPrimaryClass} focus:outline-none`}
            placeholder="عنوان الدعوة الرئيسي..."
          />
          <textarea
            value={card.subtitle || ''}
            onChange={(e) => handleFieldChange('subtitle', e.target.value)}
            rows={2}
            className={`w-full text-center bg-transparent resize-none text-xs sm:text-sm ${theme.textSecondaryClass} focus:outline-none`}
            placeholder="وصف مشجع لاتخاذ خطوة..."
          />
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <input
              type="text"
              value={card.ctaText || 'ابدأ الآن مجاناً'}
              onChange={(e) => handleFieldChange('ctaText', e.target.value)}
              className={`text-xs sm:text-sm font-bold px-6 py-2.5 rounded-xl ${theme.buttonPrimaryClass} focus:outline-none`}
            />
          </div>
        </div>
      )}
    </div>
  );
};
