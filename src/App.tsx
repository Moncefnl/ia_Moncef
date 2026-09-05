import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Download,
  Eye,
  Palette,
  Layers,
  Plus,
  RotateCcw,
  LayoutTemplate,
  Monitor,
  Tablet,
  Smartphone,
  CheckCircle2,
  FolderArchive,
  ArrowRight,
  Globe,
  Share2,
} from 'lucide-react';
import { CardBlock, CardType, ProjectType, SiteProject } from './types';
import { getTheme, THEMES } from './data/themes';
import { STARTER_PROJECTS } from './data/templates';
import { requestAIGeneration, requestAIEditCard } from './utils/geminiClient';
import { Header } from './components/Header';
import { SidebarOutline } from './components/SidebarOutline';
import { CardRenderer } from './components/CardRenderer';
import { BlockToolbar } from './components/BlockToolbar';
import { AIPromptModal } from './components/AIPromptModal';
import { AICopilotCardModal } from './components/AICopilotCardModal';
import { ExportModal } from './components/ExportModal';
import { LiveWebsitePreviewModal } from './components/LiveWebsitePreviewModal';
import { ThemeSelectorModal } from './components/ThemeSelectorModal';
import { PresentationView } from './components/PresentationView';

const STORAGE_KEY = 'gamma_builder_project_v1';

export default function App() {
  // Initialize state with local storage or default starter
  const [project, setProject] = useState<SiteProject>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Failed to load project from localStorage');
    }
    return STARTER_PROJECTS[0];
  });

  const [activeCardIndex, setActiveCardIndex] = useState<number>(0);
  const [viewportMode, setViewportMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Modals state
  const [isAIPromptOpen, setIsAIPromptOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isLivePreviewOpen, setIsLivePreviewOpen] = useState(false);
  const [isThemeSelectorOpen, setIsThemeSelectorOpen] = useState(false);
  const [isPresentationOpen, setIsPresentationOpen] = useState(false);
  const [copilotCard, setCopilotCard] = useState<CardBlock | null>(null);

  // Loading state
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [isCardEditingAI, setIsCardEditingAI] = useState(false);
  const [savedBadge, setSavedBadge] = useState(true);

  // Current theme config
  const currentTheme = getTheme(project.themeId);
  const isRtl = project.direction === 'rtl';

  // Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(project));
      setSavedBadge(true);
    } catch (e) {
      console.warn('Could not save to localStorage');
    }
  }, [project]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'e') {
        e.preventDefault();
        setIsExportOpen(true);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsAIPromptOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Update whole project helper
  const updateProject = (updater: (prev: SiteProject) => SiteProject) => {
    setProject((prev) => {
      const updated = updater(prev);
      return {
        ...updated,
        updatedAt: new Date().toISOString(),
      };
    });
  };

  // Card operations
  const handleUpdateCard = (updatedCard: CardBlock, index: number) => {
    updateProject((prev) => {
      const newCards = [...prev.cards];
      newCards[index] = updatedCard;
      return { ...prev, cards: newCards };
    });
  };

  const handleDeleteCard = (index: number) => {
    if (project.cards.length <= 1) return;
    updateProject((prev) => {
      const newCards = prev.cards.filter((_, i) => i !== index);
      return { ...prev, cards: newCards };
    });
    setActiveCardIndex((prev) => Math.max(0, prev - 1));
  };

  const handleDuplicateCard = (index: number) => {
    const sourceCard = project.cards[index];
    const newCard: CardBlock = {
      ...sourceCard,
      id: `card-${Date.now()}`,
      title: `${sourceCard.title} (نسخة)`,
    };
    updateProject((prev) => {
      const newCards = [...prev.cards];
      newCards.splice(index + 1, 0, newCard);
      return { ...prev, cards: newCards };
    });
    setActiveCardIndex(index + 1);
  };

  const handleMoveCard = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= project.cards.length) return;

    updateProject((prev) => {
      const newCards = [...prev.cards];
      const temp = newCards[index];
      newCards[index] = newCards[targetIndex];
      newCards[targetIndex] = temp;
      return { ...prev, cards: newCards };
    });
    setActiveCardIndex(targetIndex);
  };

  const handleAddCard = (type: CardType) => {
    const defaultTitles: Record<CardType, { title: string; subtitle: string; badge: string }> = {
      hero: { title: 'عنوان رئيسي جديد لموقعك', subtitle: 'اشرح فكرة وقيمة مشروعك بأسلوب جذاب ومقنع.', badge: 'بداية مميزة' },
      features: { title: 'مزايا فريدة تقدمها لعملائك', subtitle: 'نظرة شاملة على الخصائص والأدوات المتاحة.', badge: 'المزايا' },
      stats: { title: 'أرقام وإحصائيات تثبت الجودة', subtitle: 'بيانات واقعية تعزز ثقة الزوار.', badge: 'إحصائيات' },
      pricing: { title: 'باقات أسعار مرونة وواضحة', subtitle: 'اختر الخطة المناسبة لاحتياجاتك.', badge: 'الأسعار' },
      testimonials: { title: 'تجارب وآراء عملائنا', subtitle: 'ماذا يقول المستخدمون عنا؟', badge: 'آراء' },
      faq: { title: 'الأسئلة الأكثر تكراراً', subtitle: 'كل ما تحتاج لمعرفته بالتفصيل.', badge: 'الأسئلة الشائعة' },
      contact: { title: 'تواصل مع فريقنا مباشرة', subtitle: 'نحن هنا لمساعدتك في أي وقت.', badge: 'اتصل بنا' },
      cta: { title: 'هل أنت مستعد للانطلاق الآن؟', subtitle: 'انضم لآلاف المبدعين وابدأ اليوم.', badge: 'ابدأ فوراً' },
      columns: { title: 'أعمدة ومحاور رئيسية', subtitle: 'تنظيم متعدد الأعمدة للمحتوى.', badge: 'تفاصيل' },
      gallery: { title: 'معرض الأعمال والصور', subtitle: 'استعراض بصري للمنتجات والتطبيقات.', badge: 'المعرض' },
      timeline: { title: 'خطوات ومراحل العمل', subtitle: 'كيف نصل بك إلى هدفك خطوة بخطوة.', badge: 'المسار' },
    };

    const meta = defaultTitles[type] || defaultTitles.features;
    const newCard: CardBlock = {
      id: `card-${Date.now()}`,
      type,
      badge: meta.badge,
      title: meta.title,
      subtitle: meta.subtitle,
      ctaText: 'ابدأ الآن',
      secondaryCtaText: 'المزيد',
    };

    updateProject((prev) => ({
      ...prev,
      cards: [...prev.cards, newCard],
    }));
    setActiveCardIndex(project.cards.length);
  };

  // AI Generator Submit
  const handleGenerateSiteWithAI = async (params: {
    prompt: string;
    type: ProjectType;
    numCards: number;
    language: 'ar' | 'en' | 'auto';
    tone: string;
  }) => {
    try {
      setIsGeneratingAI(true);
      const newProj = await requestAIGeneration(params);
      setProject(newProj);
      setActiveCardIndex(0);
      setIsAIPromptOpen(false);
    } catch (err) {
      console.error('AI Generation error:', err);
    } finally {
      setIsGeneratingAI(false);
    }
  };

  // Switch to Template
  const handleLoadTemplate = (templateIndex: number) => {
    const chosen = STARTER_PROJECTS[templateIndex];
    if (chosen) {
      setProject({
        ...chosen,
        id: 'proj-' + Date.now(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      setActiveCardIndex(0);
    }
  };

  // Calculate viewport style
  const getViewportContainerClass = () => {
    switch (viewportMode) {
      case 'mobile':
        return 'max-w-[420px] mx-auto border-x border-[#222a44] px-4 py-8 shadow-2xl';
      case 'tablet':
        return 'max-w-[800px] mx-auto border-x border-[#222a44] px-6 py-8 shadow-2xl';
      case 'desktop':
      default:
        return 'max-w-5xl mx-auto px-4 sm:px-8 py-8';
    }
  };

  return (
    <div
      className={`min-h-screen flex flex-col font-sans transition-colors duration-300 ${currentTheme.backgroundClass}`}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* Top Main Navigation */}
      <Header
        project={project}
        currentTheme={currentTheme}
        viewportMode={viewportMode}
        setViewportMode={setViewportMode}
        onOpenAIGenerator={() => setIsAIPromptOpen(true)}
        onOpenExportModal={() => setIsExportOpen(true)}
        onOpenLivePreview={() => setIsLivePreviewOpen(true)}
        onOpenThemeSelector={() => setIsThemeSelectorOpen(true)}
        onStartPresentation={() => setIsPresentationOpen(true)}
        onUpdateTitle={(title) => updateProject((p) => ({ ...p, title }))}
        onResetToTemplate={() => handleLoadTemplate(0)}
        isSaved={savedBadge}
      />

      {/* Main Workspace Area: Sidebar + Canvas */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Card Outline Navigator */}
        <SidebarOutline
          cards={project.cards}
          activeCardIndex={activeCardIndex}
          direction={project.direction}
          onSelectCard={(idx) => {
            setActiveCardIndex(idx);
            const el = document.getElementById(project.cards[idx]?.id || `card-${idx}`);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
          }}
          onMoveCard={handleMoveCard}
          onDuplicateCard={handleDuplicateCard}
          onDeleteCard={handleDeleteCard}
          onAddCard={handleAddCard}
          onToggleDirection={() =>
            updateProject((p) => ({
              ...p,
              direction: p.direction === 'rtl' ? 'ltr' : 'rtl',
            }))
          }
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        />

        {/* Center Main Visual Canvas */}
        <main className="flex-1 overflow-y-auto custom-scrollbar relative">
          {/* Quick Starter Templates Bar */}
          <div className="bg-[#0e1220]/60 border-b border-[#1b223a] px-4 py-2 flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-slate-400 overflow-x-auto">
              <span className="font-semibold text-slate-300 shrink-0">قوالب جاهزة:</span>
              <button
                onClick={() => handleLoadTemplate(0)}
                className="px-2.5 py-1 rounded-lg bg-[#161c2e] hover:bg-[#202842] text-slate-200 border border-[#273252] transition-colors shrink-0"
              >
                🇸🇦 شركة ذكاء اصطناعي (عربي)
              </button>
              <button
                onClick={() => handleLoadTemplate(1)}
                className="px-2.5 py-1 rounded-lg bg-[#161c2e] hover:bg-[#202842] text-slate-200 border border-[#273252] transition-colors shrink-0"
              >
                🌐 SaaS PulseFlow (English)
              </button>
            </div>

            {/* Quick Export CTA Pill */}
            <button
              onClick={() => setIsExportOpen(true)}
              className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-300 bg-emerald-950/50 hover:bg-emerald-900/60 border border-emerald-500/40 px-2.5 py-1 rounded-lg transition-colors shrink-0"
            >
              <FolderArchive className="w-3.5 h-3.5" />
              <span>تحميل ZIP (Ctrl+E)</span>
            </button>
          </div>

          {/* Cards Canvas Container */}
          <div className={getViewportContainerClass()}>
            {project.cards.map((card, index) => (
              <CardRenderer
                key={card.id || index}
                card={card}
                index={index}
                totalCards={project.cards.length}
                isActive={activeCardIndex === index}
                theme={currentTheme}
                direction={project.direction}
                onUpdateCard={(updated) => handleUpdateCard(updated, index)}
                onDeleteCard={() => handleDeleteCard(index)}
                onDuplicateCard={() => handleDuplicateCard(index)}
                onMoveCard={(dir) => handleMoveCard(index, dir)}
                onOpenAICopilot={(c) => setCopilotCard(c)}
              />
            ))}

            {/* Bottom Add Block Toolbar */}
            <BlockToolbar onAddCard={handleAddCard} />

            {/* Prominent Bottom Action Bar for Easy Download */}
            <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-[#141b2d] via-[#161d33] to-[#121727] border border-[#263359] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xl">
              <div>
                <h3 className="text-base font-bold text-white mb-1">
                  هل انتهيت من تصميم موقعك؟
                </h3>
                <p className="text-xs text-slate-400">
                  قم بتحميل حزمة الملفات كاملة (HTML + CSS + JS) بنقرة واحدة لرفعها على استضافتك المفضلة.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsLivePreviewOpen(true)}
                  className="px-4 py-2.5 rounded-xl bg-[#1d253f] hover:bg-[#273256] text-slate-200 text-xs font-bold transition-colors"
                >
                  معاينة حية
                </button>
                <button
                  onClick={() => setIsExportOpen(true)}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-emerald-500/25 transition-all transform hover:scale-105"
                >
                  <Download className="w-4 h-4 stroke-[2.5]" />
                  <span>تحميل ملفات الموقع الآن</span>
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* --- MODALS --- */}

      {/* 1. AI Generation Modal */}
      <AIPromptModal
        isOpen={isAIPromptOpen}
        onClose={() => setIsAIPromptOpen(false)}
        onGenerate={handleGenerateSiteWithAI}
        isGenerating={isGeneratingAI}
      />

      {/* 2. THE CORE EXPORT & DOWNLOAD MODAL */}
      <ExportModal
        project={project}
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        onOpenLivePreview={() => setIsLivePreviewOpen(true)}
      />

      {/* 3. Live Browser Preview Modal */}
      <LiveWebsitePreviewModal
        project={project}
        isOpen={isLivePreviewOpen}
        onClose={() => setIsLivePreviewOpen(false)}
        onOpenExportModal={() => setIsExportOpen(true)}
      />

      {/* 4. Theme Selector Modal */}
      <ThemeSelectorModal
        currentThemeId={project.themeId}
        isOpen={isThemeSelectorOpen}
        onClose={() => setIsThemeSelectorOpen(false)}
        onSelectTheme={(themeId) => updateProject((p) => ({ ...p, themeId }))}
      />

      {/* 5. Fullscreen Presentation Deck Mode */}
      <PresentationView
        project={project}
        theme={currentTheme}
        isOpen={isPresentationOpen}
        onClose={() => setIsPresentationOpen(false)}
        onOpenExportModal={() => setIsExportOpen(true)}
      />

      {/* 6. AI Card Copilot Modal */}
      <AICopilotCardModal
        card={copilotCard}
        isOpen={Boolean(copilotCard)}
        onClose={() => setCopilotCard(null)}
        onApplyChanges={(updated) => {
          if (copilotCard) {
            const idx = project.cards.findIndex((c) => c.id === copilotCard.id);
            if (idx !== -1) {
              handleUpdateCard(updated, idx);
            }
          }
        }}
        isEditing={isCardEditingAI}
        onRunEdit={requestAIEditCard}
      />
    </div>
  );
}
