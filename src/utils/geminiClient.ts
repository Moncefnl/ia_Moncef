import { CardBlock, ProjectType, SiteProject } from '../types';

export interface GenerateSiteParams {
  prompt: string;
  type: ProjectType;
  numCards: number;
  language: 'ar' | 'en' | 'auto';
  tone: string;
}

export async function requestAIGeneration(params: GenerateSiteParams): Promise<SiteProject> {
  try {
    const res = await fetch('/api/gemini/generate-site', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(params),
    });

    if (!res.ok) {
      const errJson = await res.json().catch(() => ({}));
      throw new Error(errJson.error || `Server responded with ${res.status}`);
    }

    const data = await res.json();
    return {
      id: 'proj-' + Date.now(),
      title: data.title || 'Untitled Project',
      tagline: data.tagline || '',
      type: (data.type as ProjectType) || params.type,
      themeId: data.themeId || 'midnight',
      direction: data.direction || (params.language === 'ar' || /[\u0600-\u06FF]/.test(params.prompt) ? 'rtl' : 'ltr'),
      language: params.language,
      cards: Array.isArray(data.cards) ? data.cards : [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  } catch (err: any) {
    console.warn('AI Generation network request failed, generating client-side structured fallback:', err);
    return generateFallbackProject(params);
  }
}

export async function requestAIEditCard(card: CardBlock, instruction: string, language: string): Promise<CardBlock> {
  try {
    const res = await fetch('/api/gemini/edit-card', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ card, instruction, language }),
    });

    if (!res.ok) {
      throw new Error(`Failed to edit card`);
    }

    const modified = await res.json();
    return modified;
  } catch (err) {
    console.warn('AI Edit Card fallback applied:', err);
    return {
      ...card,
      subtitle: `${card.subtitle || ''} [Edited: ${instruction}]`,
    };
  }
}

/**
 * Intelligent client-side fallback if Gemini is offline or initializing
 */
function generateFallbackProject(params: GenerateSiteParams): SiteProject {
  const isArabic = params.language === 'ar' || /[\u0600-\u06FF]/.test(params.prompt);
  const prompt = params.prompt.trim();

  if (isArabic) {
    return {
      id: 'proj-' + Date.now(),
      title: prompt.length > 30 ? prompt.slice(0, 30) + '...' : prompt,
      tagline: `منصة مبتكرة لتنفيذ: ${prompt}`,
      type: params.type,
      themeId: 'midnight',
      direction: 'rtl',
      language: 'ar',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      cards: [
        {
          id: 'card-1',
          type: 'hero',
          badge: 'إطلاق النسخة الأحدث 2026',
          title: `مستقبل ${prompt} بين يديك الآن`,
          subtitle: `نقدم لك أحدث الحلول الرقمية التفاعلية لتحقيق أهدافك بكل كفاءة وسرعة، مع إمكانية تحميل وتنزيل ملفات الموقع كاملة.`,
          ctaText: 'ابدأ التجربة مجاناً',
          secondaryCtaText: 'استكشف المزايا',
          imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&auto=format&fit=crop&q=80',
          imageAlt: 'واجهة المشروع',
        },
        {
          id: 'card-2',
          type: 'features',
          badge: 'المزايا الجوهرية',
          title: 'حلول استثنائية مصممة خصيصاً لاحتياجاتك',
          subtitle: 'سرعة، أمان، ومرونة متناهية في مكان واحد',
          items: [
            { icon: '⚡', title: 'كفاءة وسرعة فائقة', description: 'تجربة مستخدم سريعة الاستجابة بأحدث المعايير الحديثة.' },
            { icon: '📦', title: 'تحميل ملفات الكود (ZIP)', description: 'احصل على كامل ملفات HTML و CSS و JS جاهزة للاستضافة المباشرة.' },
            { icon: '🛡️', title: 'أعلى درجات الحماية', description: 'تأمين كامل للبيانات وتشفير عالي الاعتمادية.' },
          ],
        },
        {
          id: 'card-3',
          type: 'stats',
          badge: 'أرقام وحقائق',
          title: 'إنجازات واقعية وثقة متنامية',
          subtitle: 'نفتخر بمشاركة الأرقام التي تعكس نجاح رواد الأعمال معنا',
          stats: [
            { value: '99.9%', label: 'مستوى التوافر', description: 'جاهزية مستمرة' },
            { value: '10x', label: 'توفير الوقت', description: 'أداء مضاعف' },
            { value: '+45K', label: 'عميل مستفيد', description: 'حول العالم' },
          ],
        },
        {
          id: 'card-4',
          type: 'pricing',
          badge: 'الأسعار والباقات',
          title: 'باقات تناسب جميع تطلعاتك',
          subtitle: 'ابدأ مجاناً وقم بالترقية عند نمو أعمالك',
          plans: [
            {
              name: 'الباقة القياسية',
              price: 'مجاناً',
              period: ' مدى الحياة',
              description: 'لتجربة الميزات الأساسية وتصدير الصفحات الفردية',
              features: ['توليد ذكي للمحتوى', 'تحميل كود HTML', 'دعم فني عبر البريد'],
              highlighted: false,
              buttonText: 'ابدأ الآن',
            },
            {
              name: 'الباقة المتقدمة Pro',
              price: '$39',
              period: '/شهرياً',
              description: 'للمحترفين والشركات الراغبة في حزمة ملفات كاملة',
              features: ['تحميل ZIP كامل بدون قيود', 'تخصيص الكود وإزالة العلامات', 'أولوية في سرعة التوليد', 'دعم فني مباشر'],
              highlighted: true,
              buttonText: 'اشترك الآن',
            },
          ],
        },
        {
          id: 'card-5',
          type: 'contact',
          badge: 'تواصل معنا',
          title: 'دعنا نبدأ مشروعك القادم سوياً',
          subtitle: 'فريقنا متاح للإجابة على جميع الاستفسارات ومساعدتك على الانطلاق',
          contactEmail: 'hello@gamma-builder.example.com',
          contactPhone: '+966 50 000 0000',
          contactAddress: 'الرياض - المملكة العربية السعودية',
        },
      ],
    };
  }

  // English fallback
  return {
    id: 'proj-' + Date.now(),
    title: prompt.length > 30 ? prompt.slice(0, 30) + '...' : prompt,
    tagline: `The modern standard for: ${prompt}`,
    type: params.type,
    themeId: 'midnight',
    direction: 'ltr',
    language: 'en',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    cards: [
      {
        id: 'card-1',
        type: 'hero',
        badge: 'New Edition 2026',
        title: `The Future of ${prompt} Starts Here`,
        subtitle: `Empowering your business with high-conversion web experiences, interactive blocks, and instant source code ZIP downloads.`,
        ctaText: 'Get Started Free',
        secondaryCtaText: 'Explore Features',
        imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=80',
        imageAlt: 'Hero Showcase',
      },
      {
        id: 'card-2',
        type: 'features',
        badge: 'Core Capabilities',
        title: 'Engineered for Performance & Scale',
        subtitle: 'Everything you need to succeed without technical overhead',
        items: [
          { icon: '⚡', title: 'Lightning Fast', description: 'Optimized rendering with zero bloat and instant interactivity.' },
          { icon: '📦', title: 'Full ZIP Export', description: 'Download clean HTML, CSS, and JS ready for immediate self-hosting.' },
          { icon: '🛡️', title: 'Enterprise Security', description: 'Built with rock-solid standards and automated best practices.' },
        ],
      },
      {
        id: 'card-3',
        type: 'stats',
        badge: 'Proven Metrics',
        title: 'Delivering Impact Across the Globe',
        subtitle: 'Key indicators from thousands of active production deployments',
        stats: [
          { value: '99.9%', label: 'Uptime Guarantee', description: 'Always online' },
          { value: '5x', label: 'Workflow Acceleration', description: 'Faster release cycles' },
          { value: '50K+', label: 'Active Creators', description: 'Worldwide community' },
        ],
      },
      {
        id: 'card-4',
        type: 'cta',
        badge: 'Join Us Today',
        title: `Ready to Build Your ${prompt}?`,
        subtitle: 'Start creating, editing, and downloading your complete website files in minutes.',
        ctaText: 'Launch Project Now',
        secondaryCtaText: 'Read Docs',
      },
    ],
  };
}
