import { motion } from 'motion/react';

const skills = [
  { category: "Admin & Virtual Assistance", items: ["Google Workspace", "Microsoft 365", "Zoom", "Slack", "Calendar Mgmt", "Executive Support"] },
  { category: "Data Analytics", items: ["Excel (Advanced)", "PowerBI", "SQL", "Python", "Tableau", "Data Visualization"] },
  { category: "Project Management", items: ["Trello", "Notion", "Asana", "Jira", "ClickUp", "Workflow Optimization"] },
  { category: "Digital & Creative", items: ["Canva", "Buffer", "Meta Business Suite", "Content Strategy", "AI Tools"] },
  { category: "Laboratory & Research", items: ["Lab Procedures", "Sample Handling", "Safety Compliance", "Scientific Reporting", "Documentation"] },
  { category: "Soft Skills", items: ["Communication", "Organization", "Team Player", "Attention to Detail", "Proactive"] }
];

export default function TechStack() {
  return (
    <section id="stack" className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 font-serif">Technical Arsenal</h2>
        <div className="h-1 w-20 bg-blue-600 rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((skillGroup, idx) => (
          <motion.div
            key={skillGroup.category}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
          >
            <h3 className="text-lg font-bold mb-4 text-slate-800 dark:text-slate-200 border-b border-slate-100 dark:border-slate-800 pb-2">
              {skillGroup.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {skillGroup.items.map((item) => (
                <span 
                  key={item} 
                  className="px-3 py-1.5 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg text-sm font-medium border border-slate-100 dark:border-slate-700"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
