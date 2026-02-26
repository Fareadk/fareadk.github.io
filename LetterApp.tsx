import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, Send, Feather } from 'lucide-react';
import { generateLetterReflection } from '../services/gemini';

export default function LetterApp({ onClose }: { onClose: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [recipient, setRecipient] = useState('');
  const [topic, setTopic] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
  };

  const handleGenerate = async () => {
    if (!recipient || !topic) return;
    setLoading(true);
    const text = await generateLetterReflection(recipient, topic);
    setContent(text);
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative w-full max-w-2xl bg-[#f5f2ed] text-slate-800 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-stone-300 bg-[#e8e4dc]">
          <div className="flex items-center gap-2">
            <Feather className="w-5 h-5 text-stone-600" />
            <span className="font-serif italic text-xl font-semibold text-stone-800">The Vintage Desk</span>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-stone-300 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]">
          {!isOpen ? (
            <div className="flex flex-col items-center justify-center h-full space-y-8 py-12">
              <motion.div 
                className="w-64 h-40 bg-[#e6e1d6] shadow-lg relative cursor-pointer group flex items-center justify-center border-b-2 border-stone-300"
                onClick={handleOpen}
                whileHover={{ scale: 1.05, rotate: -2 }}
              >
                <div className="absolute inset-0 border-8 border-[#f0ebe0] m-2 border-dashed opacity-50"></div>
                <div className="w-16 h-16 rounded-full bg-red-800/80 flex items-center justify-center shadow-inner group-hover:bg-red-700 transition-colors">
                   <span className="font-serif text-white font-bold text-2xl">MF</span>
                </div>
                <div className="absolute bottom-4 text-stone-500 font-serif italic text-sm">Tap to open</div>
              </motion.div>
              <p className="font-serif text-stone-600 italic text-center max-w-md">
                "A letter is a soul's reflection, captured in ink."
              </p>
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              {!content ? (
                <div className="space-y-6 max-w-md mx-auto">
                  <div className="text-center font-serif text-2xl mb-8">Who are you writing to?</div>
                  
                  <div className="space-y-2">
                    <label className="font-serif text-stone-600 italic">Dearest...</label>
                    <input 
                      type="text" 
                      value={recipient}
                      onChange={(e) => setRecipient(e.target.value)}
                      className="w-full bg-transparent border-b-2 border-stone-300 focus:border-stone-500 outline-none px-2 py-1 font-serif text-xl"
                      placeholder="Name"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="font-serif text-stone-600 italic">Regarding...</label>
                    <input 
                      type="text" 
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full bg-transparent border-b-2 border-stone-300 focus:border-stone-500 outline-none px-2 py-1 font-serif text-xl"
                      placeholder="A memory, a feeling, a hope"
                    />
                  </div>

                  <button 
                    onClick={handleGenerate}
                    disabled={loading || !recipient || !topic}
                    className="w-full mt-8 bg-stone-800 text-[#f5f2ed] py-3 rounded-lg font-serif italic hover:bg-stone-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <Sparkles className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                    {loading ? "Composing..." : "Draft Letter"}
                  </button>
                </div>
              ) : (
                <div className="max-w-lg mx-auto bg-white p-8 shadow-sm border border-stone-100 min-h-[400px] flex flex-col">
                  <div className="font-serif text-right text-stone-400 text-sm mb-8">
                    {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </div>
                  
                  <div className="font-serif text-xl mb-6">Dearest {recipient},</div>
                  
                  <div className="font-serif leading-loose text-lg text-stone-800 flex-1 whitespace-pre-wrap">
                    {content}
                  </div>
                  
                  <div className="mt-12 font-serif text-right">
                    <div className="text-xl italic">Sincerely,</div>
                    <div className="text-2xl font-bold mt-2 font-script text-stone-900">MF</div>
                  </div>

                  <button 
                    onClick={() => setContent('')}
                    className="mt-8 text-xs text-stone-400 hover:text-stone-600 font-sans uppercase tracking-widest text-center"
                  >
                    Write Another
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
