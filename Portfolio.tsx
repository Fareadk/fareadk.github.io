import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ExternalLink, CheckCircle2, ChevronRight, FileText, Presentation } from 'lucide-react';
import { generateRecruiterInsight } from '../services/gemini';
import ReportModal from './ReportModal';
import HRPolicyModal from './HRPolicyModal';

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
  hasReport?: boolean;
  hasPresentation?: boolean;
}

const projects: Project[] = [
  {
    id: 'hr-policy',
    title: 'HR Policy Review & Strategic Reform',
    category: 'Policy & Strategy',
    description: 'A comprehensive evaluation of the Federal Ministry of Education\'s HR practices against Public Service Rules (PSR) 2021 and global best practices. Proposed a transition from compliance-based to performance-driven governance.',
    tags: ['Policy Analysis', 'HRMIS', 'Strategic Planning', 'Public Sector'],
    image: 'https://picsum.photos/seed/policy/800/600',
    hasPresentation: true
  },
  {
    id: 'property-management',
    title: 'Property Management & Market Analysis',
    category: 'Operations & Data',
    description: 'Managed property operations at 93 Property Management Company. Structured client discussions and sales data into weekly performance reports for executive review. Conducted market research to identify emerging trends and competitor strategies, directly supporting strategic decision-making.',
    tags: ['Market Research', 'Data Reporting', 'Client Relations', 'Strategy'],
    image: 'https://picsum.photos/seed/property/800/600',
    hasReport: true
  },
  {
    id: 'social-media',
    title: 'Digital Strategy & Growth',
    category: 'Digital Marketing',
    description: 'Executed social media strategies for UC Hub, and other clients increasing engagement by over 35%. Designed content calendars using Canva and Buffer, and monitored analytics via Meta Business Suite to guide marketing decisions and boost online participation.',
    tags: ['Social Media Strategy', 'Analytics', 'Content Creation', 'Growth'],
    image: 'https://picsum.photos/seed/social/800/600'
  },
  {
    id: 'lab-ops',
    title: 'Laboratory Operations & QA',
    category: 'Biochemistry & Admin',
    description: 'Supported record management and maintained structured documentation at X-Act Diagnostics Services. Participated in internal process improvements to ensure efficiency and accuracy in a high-compliance environment.',
    tags: ['Quality Assurance', 'Documentation', 'Process Improvement', 'Research'],
    image: 'https://picsum.photos/seed/labops/800/600'
  }
];

export default function Portfolio() {
  const [insights, setInsights] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState<Record<string, boolean>>({});
  const [showReport, setShowReport] = useState(false);
  const [showHRReport, setShowHRReport] = useState(false);

  const handleInsight = async (project: Project) => {
    if (insights[project.id]) return; // Already generated

    setLoading(prev => ({ ...prev, [project.id]: true }));
    const insight = await generateRecruiterInsight(project.title, project.description);
    setInsights(prev => ({ ...prev, [project.id]: insight }));
    setLoading(prev => ({ ...prev, [project.id]: false }));
  };

  return (
    <section id="portfolio" className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 font-serif">Selected Works</h2>
        <div className="h-1 w-20 bg-blue-600 rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <motion.div 
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:shadow-xl transition-all duration-300 flex flex-col"
          >
            <div className="relative h-48 overflow-hidden">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-white/90 dark:bg-slate-950/90 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                {project.category}
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col">
              <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">{project.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-3 flex-1">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map(tag => (
                  <span key={tag} className="text-xs px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-slate-600 dark:text-slate-400">
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Actions Section */}
              <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                {/* View Report Button (Only for specific project) */}
                {project.hasReport && (
                  <button
                    onClick={() => setShowReport(true)}
                    className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 transition-all text-sm font-medium shadow-sm"
                  >
                    <FileText className="w-4 h-4" />
                    View Monthly Report
                  </button>
                )}

                {/* View Presentation Button (Only for HR project) */}
                {project.hasPresentation && (
                  <button
                    onClick={() => setShowHRReport(true)}
                    className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 transition-all text-sm font-medium shadow-sm"
                  >
                    <Presentation className="w-4 h-4" />
                    View Policy Review
                  </button>
                )}

                {/* AI Insight Button */}
                {!insights[project.id] ? (
                  <button
                    onClick={() => handleInsight(project)}
                    disabled={loading[project.id]}
                    className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-800 hover:from-blue-100 hover:to-indigo-100 dark:hover:from-slate-700 dark:hover:to-slate-700 transition-all text-blue-700 dark:text-blue-300 text-sm font-medium border border-blue-100 dark:border-slate-700"
                  >
                    {loading[project.id] ? (
                      <Sparkles className="w-4 h-4 animate-spin" />
                    ) : (
                      <Sparkles className="w-4 h-4" />
                    )}
                    {loading[project.id] ? "Analyzing..." : "Recruiter Insight"}
                  </button>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="bg-blue-50/50 dark:bg-blue-900/10 rounded-lg p-3 border border-blue-100 dark:border-blue-900/30"
                  >
                    <div className="flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed italic">
                        "{insights[project.id]}"
                      </p>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <ReportModal isOpen={showReport} onClose={() => setShowReport(false)} />
      <HRPolicyModal isOpen={showHRReport} onClose={() => setShowHRReport(false)} />
    </section>
  );
}
