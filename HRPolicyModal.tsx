import { motion } from 'motion/react';
import { X, FileText, Globe, CheckCircle2, AlertTriangle, TrendingUp, Users, BookOpen, Shield } from 'lucide-react';

interface HRPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function HRPolicyModal({ isOpen, onClose }: HRPolicyModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-xl shadow-2xl overflow-hidden flex flex-col my-8"
      >
        {/* Header */}
        <div className="flex justify-between items-start p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
          <div>
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 mb-2">
              <FileText className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Strategic Policy Review</span>
            </div>
            <h2 className="text-2xl font-bold font-serif text-slate-900 dark:text-white">HR Policy Review Report</h2>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-2 text-sm text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1">
                <BuildingIcon className="w-3 h-3" /> Federal Ministry of Education
              </div>
              <div className="hidden sm:block w-1 h-1 bg-slate-300 rounded-full"></div>
              <div className="flex items-center gap-1">
                <Users className="w-3 h-3" /> Workforce Consulting
              </div>
              <div className="hidden sm:block w-1 h-1 bg-slate-300 rounded-full"></div>
              <div className="flex items-center gap-1">
                <BookOpen className="w-3 h-3" /> October 2025
              </div>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 overflow-y-auto max-h-[80vh] space-y-10">
          
          {/* 1. Core Objective */}
          <section>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800 dark:text-slate-200">
              <span className="w-6 h-6 rounded bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center text-xs">1</span>
              Core Objective
            </h3>
            <div className="bg-blue-50 dark:bg-blue-900/10 border-l-4 border-blue-500 p-4 rounded-r-lg">
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                To assess the alignment of the Ministry's HR functions with modern governance standards and identify gaps where the <span className="font-semibold">Public Service Rules (PSR) 2021</span> may be lagging behind global trends. The ultimate aim is to transition from a <span className="font-semibold text-blue-700 dark:text-blue-400">"compliance-based"</span> system to a <span className="font-semibold text-green-700 dark:text-green-400">"performance-driven"</span> one.
              </p>
            </div>
          </section>

          {/* 2. Key Findings */}
          <section>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800 dark:text-slate-200">
              <span className="w-6 h-6 rounded bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center text-xs">2</span>
              Key Findings: The Performance Gap
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FindingCard 
                title="Recruitment" 
                icon={<Users className="w-4 h-4" />}
                description="Lacks a competency-based framework. Hiring focuses more on qualifications than specific skill sets."
                status="warning"
              />
              <FindingCard 
                title="Promotions" 
                icon={<TrendingUp className="w-4 h-4" />}
                description="Heavily skewed toward seniority rather than measurable performance results."
                status="warning"
              />
              <FindingCard 
                title="Digitalization" 
                icon={<Globe className="w-4 h-4" />}
                description="Operations are manual and paper-heavy, causing slow processing times in disciplinary actions and retirement."
                status="critical"
              />
              <FindingCard 
                title="Succession Planning" 
                icon={<Shield className="w-4 h-4" />}
                description="Absence of formal structures to groom future leaders, creating risks for institutional continuity."
                status="critical"
              />
              <FindingCard 
                title="Welfare" 
                icon={<CheckCircle2 className="w-4 h-4" />}
                description="Meets statutory requirements but fails to incorporate modern employee well-being or flexible work arrangements."
                status="neutral"
              />
            </div>
          </section>

          {/* 3. Global Benchmarking */}
          <section>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800 dark:text-slate-200">
              <span className="w-6 h-6 rounded bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center text-xs">3</span>
              Global Benchmarking
            </h3>
            <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-6 border border-slate-100 dark:border-slate-700">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="text-center">
                  <div className="text-2xl mb-2">🇳🇿</div>
                  <h4 className="font-bold text-sm mb-1">New Zealand</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">High trust & devolved management</p>
                </div>
                <div className="text-center border-l border-r border-slate-200 dark:border-slate-700">
                  <div className="text-2xl mb-2">🇫🇮</div>
                  <h4 className="font-bold text-sm mb-1">Finland</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Continuous learning & skilled workforce</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl mb-2">🇯🇵</div>
                  <h4 className="font-bold text-sm mb-1">Japan</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Merit-based culture & stability</p>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
                <p className="text-sm text-center text-slate-700 dark:text-slate-300 italic">
                  "These countries utilize skills-based civil service systems that remain adaptable to change, which Nigeria should emulate."
                </p>
              </div>
            </div>
          </section>

          {/* 4. Strategic Recommendations */}
          <section>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800 dark:text-slate-200">
              <span className="w-6 h-6 rounded bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center text-xs">4</span>
              Strategic Recommendations
            </h3>
            <div className="space-y-3">
              {[
                { title: "Validation", desc: "Confirm findings with stakeholders to ensure buy-in." },
                { title: "Policy Update", desc: "Amend PSR 2021 to include digital HR processes and performance management." },
                { title: "Framework Development", desc: "Create SOPs and a comprehensive HR Manual." },
                { title: "PMS Institutionalization", desc: "Fully link performance evaluations to career progression." },
                { title: "Digital Transformation", desc: "Deploy centralized HRMIS and use data analytics for decision-making." },
                { title: "Leadership Pipelines", desc: "Introduce formal mentorship and succession planning." },
                { title: "Accountability", desc: "Establish Steering Committee and publish annual HR/Diversity reports." }
              ].map((rec, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  <div className="mt-1 w-5 h-5 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 flex items-center justify-center flex-shrink-0 text-xs font-bold">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">{rec.title}</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{rec.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Conclusion */}
          <section className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 p-6 rounded-xl">
            <h3 className="text-lg font-bold mb-2">Summary Conclusion</h3>
            <p className="text-sm leading-relaxed opacity-90">
              While the PSR 2021 provides a solid foundation for fairness and governance, it is currently too procedural and rigid. For the Federal Ministry of Education to reach global standards, it must embrace <span className="font-bold underline decoration-blue-400 underline-offset-2">digitalization</span>, <span className="font-bold underline decoration-blue-400 underline-offset-2">performance-linked rewards</span>, and <span className="font-bold underline decoration-blue-400 underline-offset-2">structured capability building</span>.
            </p>
          </section>

        </div>
      </motion.div>
    </div>
  );
}

function FindingCard({ title, icon, description, status }: { title: string, icon: any, description: string, status: 'critical' | 'warning' | 'neutral' }) {
  const colors = {
    critical: "bg-red-50 dark:bg-red-900/10 border-red-100 dark:border-red-900/30 text-red-700 dark:text-red-400",
    warning: "bg-orange-50 dark:bg-orange-900/10 border-orange-100 dark:border-orange-900/30 text-orange-700 dark:text-orange-400",
    neutral: "bg-slate-50 dark:bg-slate-800 border-slate-100 dark:border-slate-700 text-slate-700 dark:text-slate-300"
  };

  return (
    <div className={`p-4 rounded-lg border ${colors[status]}`}>
      <div className="flex items-center gap-2 mb-2 font-bold">
        {icon}
        <span>{title}</span>
        {status === 'critical' && <AlertTriangle className="w-3 h-3 ml-auto" />}
      </div>
      <p className="text-sm opacity-90">{description}</p>
    </div>
  );
}

function BuildingIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
      <line x1="9" y1="22" x2="9" y2="22.01"></line>
      <line x1="15" y1="22" x2="15" y2="22.01"></line>
      <line x1="12" y1="22" x2="12" y2="22.01"></line>
      <line x1="12" y1="2" x2="12" y2="22"></line>
      <line x1="20" y1="8" x2="20" y2="8.01"></line>
      <line x1="20" y1="16" x2="20" y2="16.01"></line>
      <line x1="4" y1="8" x2="4" y2="8.01"></line>
      <line x1="4" y1="16" x2="4" y2="16.01"></line>
    </svg>
  );
}
