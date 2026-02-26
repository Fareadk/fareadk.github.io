import { useState } from 'react';
import { motion } from 'motion/react';
import { X, Mail, Linkedin, Copy, Check, MessageCircle, ExternalLink, Phone } from 'lucide-react';

export default function ContactHub({ onClose }: { onClose: () => void }) {
  const [copied, setCopied] = useState('');

  const contactInfo = {
    email: "faridmustapha.fm@gmail.com",
    phone: "+2348133729941",
    whatsapp: "https://wa.me/2348133729941",
    linkedin: "https://www.linkedin.com/" // Placeholder
  };

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(''), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-700"
      >
        {/* Header / Banner */}
        <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-600 relative overflow-hidden">
            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
            <button 
                onClick={onClose}
                className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors backdrop-blur-sm"
            >
                <X className="w-5 h-5" />
            </button>
        </div>

        {/* Profile Section */}
        <div className="px-6 pb-8">
            <div className="relative -mt-12 mb-6 flex justify-between items-end">
                <div className="w-24 h-24 rounded-2xl bg-white dark:bg-slate-800 p-1 shadow-lg">
                    <img 
                        src="https://media.licdn.com/dms/image/v2/D4D03AQHxNON0YPTrAg/profile-displayphoto-scale_400_400/B4DZyJryOZIwAk-/0/1771836494118?e=1773878400&v=beta&t=rZjsSp_bDk3gIGsRhSwuhVZ1jlUELYiwyFwHYDnpd60" 
                        alt="Mustapha Farid" 
                        className="w-full h-full object-cover rounded-xl" 
                    />
                </div>
                <div className="mb-1">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold uppercase tracking-wider">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        Available for Work
                    </span>
                </div>
            </div>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white font-serif">Mustapha Farid</h2>
                <p className="text-slate-500 dark:text-slate-400 text-sm">Technical Assistant & Data Ops Pro</p>
            </div>

            {/* Contact Actions */}
            <div className="space-y-3">
                {/* Email */}
                <div className="group flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 hover:border-blue-200 dark:hover:border-blue-800 transition-all">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-lg group-hover:scale-110 transition-transform">
                            <Mail className="w-5 h-5" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xs text-slate-400 uppercase font-semibold">Email</span>
                            <span className="text-sm font-medium text-slate-900 dark:text-slate-200 truncate max-w-[180px]">
                                faridmustapha.fm@gmail.com
                            </span>
                        </div>
                    </div>
                    <div className="flex items-center gap-1">
                        <button 
                            onClick={() => copyToClipboard(contactInfo.email, 'email')}
                            className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                            title="Copy Email"
                        >
                            {copied === 'email' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </button>
                        <a 
                            href={`mailto:${contactInfo.email}`}
                            className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                            title="Send Email"
                        >
                            <ExternalLink className="w-4 h-4" />
                        </a>
                    </div>
                </div>

                {/* WhatsApp */}
                <div className="group flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 hover:border-green-200 dark:hover:border-green-800 transition-all">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-lg group-hover:scale-110 transition-transform">
                            <MessageCircle className="w-5 h-5" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xs text-slate-400 uppercase font-semibold">WhatsApp</span>
                            <span className="text-sm font-medium text-slate-900 dark:text-slate-200">
                                +234 813 372 9941
                            </span>
                        </div>
                    </div>
                    <a 
                        href={contactInfo.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                    >
                        Chat <ExternalLink className="w-3 h-3" />
                    </a>
                </div>

                {/* Phone */}
                <div className="group flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 hover:border-purple-200 dark:hover:border-purple-800 transition-all">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-purple-100 dark:bg-purple-900/30 text-purple-600 rounded-lg group-hover:scale-110 transition-transform">
                            <Phone className="w-5 h-5" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xs text-slate-400 uppercase font-semibold">Phone</span>
                            <span className="text-sm font-medium text-slate-900 dark:text-slate-200">
                                +234 813 372 9941
                            </span>
                        </div>
                    </div>
                    <div className="flex items-center gap-1">
                        <button 
                            onClick={() => copyToClipboard(contactInfo.phone, 'phone')}
                            className="p-2 text-slate-400 hover:text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-lg transition-colors"
                            title="Copy Phone"
                        >
                            {copied === 'phone' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </button>
                    </div>
                </div>

                {/* LinkedIn */}
                <div className="group flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 hover:border-blue-200 dark:hover:border-blue-800 transition-all">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 rounded-lg group-hover:scale-110 transition-transform">
                            <Linkedin className="w-5 h-5" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xs text-slate-400 uppercase font-semibold">LinkedIn</span>
                            <span className="text-sm font-medium text-slate-900 dark:text-slate-200">
                                Connect Professionally
                            </span>
                        </div>
                    </div>
                    <a 
                        href={contactInfo.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                    >
                        View <ExternalLink className="w-3 h-3" />
                    </a>
                </div>
            </div>
        </div>
      </motion.div>
    </div>
  );
}
