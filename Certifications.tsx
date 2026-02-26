import { motion } from 'motion/react';
import { Award, CheckCircle, ExternalLink } from 'lucide-react';

const certifications = [
  {
    id: 'nysc',
    title: "Certificate of National Service",
    issuer: "National Youth Service Corps (NYSC)",
    year: "2023",
    description: "Completed the mandatory one-year national service program, contributing to community development and professional growth.",
    color: "bg-green-500"
  },
  {
    id: 'alx-va',
    title: "Virtual Assistant Certification",
    issuer: "ALX Africa",
    year: "2024",
    description: "Comprehensive training in remote office administration, project coordination, and digital tools for executive support.",
    color: "bg-red-500"
  },
  {
    id: 'product-hub',
    title: "Data Entry & Data Analytics",
    issuer: "Product Hub Africa",
    year: "2024",
    description: "Practical training in data management, cleaning, and visualization techniques for business intelligence.",
    color: "bg-blue-500"
  },
  {
    id: 'axia',
    title: "Data Analytics",
    issuer: "Axia Africa",
    year: "2024",
    description: "Advanced data analysis curriculum covering SQL, Python, and PowerBI for actionable business insights.",
    color: "bg-purple-500"
  }
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 px-4 md:px-8 max-w-7xl mx-auto bg-white dark:bg-slate-900/50 rounded-3xl my-10">
      <div className="mb-12 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 font-serif">Certifications & Badges</h2>
        <div className="h-1 w-20 bg-blue-600 rounded-full mx-auto"></div>
        <p className="text-slate-600 dark:text-slate-400 mt-4 max-w-2xl mx-auto">
          Validated expertise through recognized institutions and continuous professional development.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {certifications.map((cert, idx) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="flex items-start gap-4 p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:shadow-md transition-shadow"
          >
            <div className={`w-12 h-12 rounded-xl ${cert.color} flex items-center justify-center flex-shrink-0 shadow-lg`}>
              <Award className="w-6 h-6 text-white" />
            </div>
            
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-tight mb-1">
                    {cert.title}
                  </h3>
                  <div className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-2">
                    {cert.issuer}
                  </div>
                </div>
                <span className="text-xs font-bold px-2 py-1 bg-white dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700 text-slate-500">
                  {cert.year}
                </span>
              </div>
              
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {cert.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
