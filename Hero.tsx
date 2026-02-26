import { motion } from 'motion/react';
import { ArrowRight, Database, Activity } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-4 py-20">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl mix-blend-multiply dark:mix-blend-screen animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-3xl mix-blend-multiply dark:mix-blend-screen"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Text Content */}
          <motion.div
            className="order-2 lg:order-1 text-center lg:text-left"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 mb-8 mx-auto lg:mx-0">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-300">
                Open to Opportunities
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8 font-serif leading-tight">
              Bridging <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">Admin Excellence</span> <br className="hidden md:block" />
              with Data-Driven Insights.
            </h1>

            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed">
              I'm Mustapha Farid. A tech-savvy professional leveraging <span className="font-semibold text-slate-900 dark:text-white">Biochemistry</span> discipline, <span className="font-semibold text-slate-900 dark:text-white">Data Analytics</span>, and <span className="font-semibold text-slate-900 dark:text-white">Administrative</span> expertise to support executive decision-making.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a 
                href="#portfolio"
                className="px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full font-semibold hover:bg-slate-800 dark:hover:bg-slate-100 transition-all flex items-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                View Work <ArrowRight className="w-4 h-4" />
              </a>
              <a 
                href="#journey"
                className="px-8 py-4 bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-full font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
              >
                My Journey
              </a>
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div 
            className="order-1 lg:order-2 flex justify-center relative"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-2xl z-10 group">
              <img 
                src="https://media.licdn.com/dms/image/v2/D4D03AQHxNON0YPTrAg/profile-displayphoto-scale_400_400/B4DZyJryOZIwAk-/0/1771836494118?e=1773878400&v=beta&t=rZjsSp_bDk3gIGsRhSwuhVZ1jlUELYiwyFwHYDnpd60" 
                alt="Mustapha Farid" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-full"></div>
            </div>
            
            {/* Decorative elements behind image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-blue-500/20 to-indigo-500/20 rounded-full blur-3xl -z-10 animate-pulse"></div>
            
            {/* Floating Cards */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-4 -left-4 md:bottom-8 md:-left-8 bg-white dark:bg-slate-800 p-3 md:p-4 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 flex items-center gap-3 z-20"
            >
              <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                <Database className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <div className="text-xs md:text-sm font-bold">Data Analysis</div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-0 right-0 md:top-8 md:-right-8 bg-white dark:bg-slate-800 p-3 md:p-4 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 flex items-center gap-3 z-20"
            >
              <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                <Activity className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="text-xs md:text-sm font-bold">Optimization</div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
