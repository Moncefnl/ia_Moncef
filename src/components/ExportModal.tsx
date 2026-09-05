import React, { useState } from 'react';
import {
  X,
  Download,
  FileCode,
  FileText,
  Copy,
  Check,
  Package,
  Globe,
  Server,
  Sparkles,
  ExternalLink,
  Code2,
  FolderArchive,
  Eye,
  CheckCircle2,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { SiteProject } from '../types';
import {
  downloadProjectZip,
  downloadStandaloneHtmlFile,
  downloadJsonFile,
  generateHtmlSource,
  generateCssSource,
  generateJsSource,
  generateReadmeSource,
  generateStandaloneHtml,
} from '../utils/exportGenerator';

interface ExportModalProps {
  project: SiteProject;
  isOpen: boolean;
  onClose: () => void;
  onOpenLivePreview: () => void;
}

type CodeTab = 'html' | 'css' | 'js' | 'readme' | 'standalone' | 'json';

export const ExportModal: React.FC<ExportModalProps> = ({
  project,
  isOpen,
  onClose,
  onOpenLivePreview,
}) => {
  const [activeTab, setActiveTab] = useState<CodeTab>('html');
  const [copied, setCopied] = useState(false);
  const [isZipping, setIsZipping] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!isOpen) return null;

  const htmlCode = generateHtmlSource(project);
  const cssCode = generateCssSource(project);
  const jsCode = generateJsSource(project);
  const readmeCode = generateReadmeSource(project);
  const standaloneCode = generateStandaloneHtml(project);
  const jsonCode = JSON.stringify(project, null, 2);

  const getCurrentCode = () => {
    switch (activeTab) {
      case 'html':
        return htmlCode;
      case 'css':
        return cssCode;
      case 'js':
        return jsCode;
      case 'readme':
        return readmeCode;
      case 'standalone':
        return standaloneCode;
      case 'json':
        return jsonCode;
      default:
        return htmlCode;
    }
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(getCurrentCode());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy code', err);
    }
  };

  const fireConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch (e) {
      // safe fallback
    }
  };

  const handleDownloadZip = async () => {
    try {
      setIsZipping(true);
      await downloadProjectZip(project);
      fireConfetti();
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    } catch (err) {
      console.error('Download ZIP error:', err);
    } finally {
      setIsZipping(false);
    }
  };

  const handleDownloadSingleHtml = () => {
    downloadStandaloneHtmlFile(project);
    fireConfetti();
  };

  const handleDownloadJson = () => {
    downloadJsonFile(project);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-[#0e111c] border border-[#232b45] rounded-2xl w-full max-w-5xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-[#1c2338] bg-[#121626] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-emerald-500/20">
              <Download className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                <span>مركز تحميل وتصدير ملفات الموقع</span>
                <span className="text-[11px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded-full font-semibold">
                  جاهز للنشر 100%
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                حزم برمجية كاملة (HTML5 + CSS3 + JS) بدون أي تبعيات، متوافقة مع كل الاستضافات
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 custom-scrollbar">
          {/* Top Download Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Card 1: Main ZIP Download */}
            <div className="bg-gradient-to-b from-[#162035] to-[#121727] border-2 border-emerald-500/60 rounded-2xl p-5 flex flex-col justify-between shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 end-0 bg-emerald-500 text-slate-950 text-[10px] font-extrabold px-3 py-1 rounded-bl-xl uppercase tracking-wider">
                الخيار الموصى به
              </div>

              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-3">
                  <FolderArchive className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white mb-1">
                  تحميل حزمة الموقع كاملة (ZIP)
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  ملف مضغوط يحتوي على <code className="text-emerald-300">index.html</code> و <code className="text-cyan-300">styles.css</code> و <code className="text-amber-300">script.js</code> مع دليل النشر.
                </p>
              </div>

              <button
                onClick={handleDownloadZip}
                disabled={isZipping}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25 transition-all transform active:scale-95 disabled:opacity-50 cursor-pointer"
              >
                {isZipping ? (
                  <>
                    <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                    <span>جاري ضغط الملفات...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4 stroke-[2.5]" />
                    <span>تنزيل ملف ZIP الآن</span>
                  </>
                )}
              </button>
            </div>

            {/* Card 2: Single HTML File */}
            <div className="bg-[#121727] border border-[#242d48] rounded-2xl p-5 flex flex-col justify-between hover:border-indigo-500/50 transition-colors">
              <div>
                <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center mb-3">
                  <FileCode className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white mb-1">
                  ملف HTML مستقل ومدمج
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  صفحة ويب فردية تحتوي على التنسيقات والبرمجة بداخلها، تعمل بنقرة زر بدون خادم.
                </p>
              </div>

              <button
                onClick={handleDownloadSingleHtml}
                className="w-full py-2.5 px-4 rounded-xl bg-[#1b2238] hover:bg-[#232c48] border border-[#2f3a5e] text-slate-200 hover:text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 text-indigo-400" />
                <span>تنزيل HTML مستقل (.html)</span>
              </button>
            </div>

            {/* Card 3: Live Preview & JSON */}
            <div className="bg-[#121727] border border-[#242d48] rounded-2xl p-5 flex flex-col justify-between hover:border-indigo-500/50 transition-colors">
              <div>
                <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center mb-3">
                  <Globe className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white mb-1">
                  معاينة حية وتصدير البيانات
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  شاهد مظهر الموقع المصدر مباشرة أو قم بتحميل ملف JSON للاحتفاظ بنسخة احتياطية.
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    onClose();
                    onOpenLivePreview();
                  }}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-sky-600/20 hover:bg-sky-600/30 border border-sky-500/40 text-sky-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>معاينة حية</span>
                </button>
                <button
                  onClick={handleDownloadJson}
                  className="py-2.5 px-3 rounded-xl bg-[#1b2238] hover:bg-[#232c48] border border-[#2f3a5e] text-slate-300 text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
                  title="تحميل كود JSON"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>JSON</span>
                </button>
              </div>
            </div>
          </div>

          {/* Success Banner */}
          {downloadSuccess && (
            <div className="p-3.5 rounded-xl bg-emerald-950/60 border border-emerald-500/60 flex items-center gap-3 text-emerald-200 text-xs font-semibold animate-in fade-in">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>تم تحميل ملفات الموقع بنجاح! يمكنك الآن فك الضغط ورفعها على أي استضافة ترغب بها.</span>
            </div>
          )}

          {/* Code Inspector Tabs */}
          <div className="border border-[#222a44] rounded-2xl bg-[#090b14] overflow-hidden">
            <div className="bg-[#121626] px-4 py-2.5 border-b border-[#1c2338] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto">
                <span className="text-xs font-bold text-slate-400 me-2 flex items-center gap-1">
                  <Code2 className="w-3.5 h-3.5 text-indigo-400" />
                  <span>معاينة الكود:</span>
                </span>
                <button
                  onClick={() => setActiveTab('html')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === 'html'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  index.html
                </button>
                <button
                  onClick={() => setActiveTab('css')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === 'css'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  styles.css
                </button>
                <button
                  onClick={() => setActiveTab('js')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === 'js'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  script.js
                </button>
                <button
                  onClick={() => setActiveTab('readme')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === 'readme'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  README.md
                </button>
                <button
                  onClick={() => setActiveTab('standalone')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === 'standalone'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  standalone.html
                </button>
              </div>

              <button
                onClick={handleCopyCode}
                className="flex items-center gap-1.5 bg-[#1a2136] hover:bg-[#232c48] border border-[#2d395c] text-slate-200 px-3 py-1 rounded-lg text-xs font-semibold transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">تم النسخ!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-indigo-400" />
                    <span>نسخ هذا الكود</span>
                  </>
                )}
              </button>
            </div>

            {/* Code Box */}
            <div className="p-4 max-h-72 overflow-y-auto font-mono text-xs text-slate-300 leading-relaxed custom-scrollbar dir-ltr select-text bg-[#070910]">
              <pre className="whitespace-pre">{getCurrentCode()}</pre>
            </div>
          </div>

          {/* Deployment Quick Guide */}
          <div className="bg-[#101424] border border-[#1e2740] rounded-2xl p-5 space-y-3">
            <h4 className="text-xs font-bold text-slate-200 flex items-center gap-2">
              <Server className="w-4 h-4 text-emerald-400" />
              <span>طرق سريعة لنشر واستضافة الموقع مجاناً:</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-[#141a2e] border border-[#222c4d]">
                <div className="font-bold text-white mb-1 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  <span>Netlify Drop (خلال 30 ثانية)</span>
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  افتح <span className="text-cyan-300">app.netlify.com/drop</span> واسحب المجلد المفكوك ليعمل الموقع فوراً برابط مباشر مجاني.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[#141a2e] border border-[#222c4d]">
                <div className="font-bold text-white mb-1 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-purple-400" />
                  <span>Vercel / GitHub Pages</span>
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  ارفع الملفات إلى مستودع GitHub ثم فعّل Pages، أو استخدم أمر <code className="text-purple-300">vercel deploy</code>.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[#141a2e] border border-[#222c4d]">
                <div className="font-bold text-white mb-1 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span>استضافات cPanel / VPS</span>
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  ارفع ملفات <code className="text-amber-300">index.html, styles.css</code> مباشرة داخل مجلد <code className="text-amber-300">public_html</code>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
