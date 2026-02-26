import { motion } from 'motion/react';
import { Briefcase, GraduationCap, Microscope, Building, Activity } from 'lucide-react';

const experiences = [
  {
    id: 1,
    role: "Property Manager",
    company: "93 Property Management Company Limited",
    period: "2024 - 2025",
    description: "Structured client discussions and sales data into performance reports. Managed client relationships and conducted market research to identify trends.",
    icon: Building,
    color: "bg-blue-500"
  },
  {
    id: 2,
    role: "Social Media Manager",
    company: "UC Hub",
    period: "2022 - 2023",
    description: "Developed strategies to increase brand visibility. Monitored performance reports and improved engagement metrics by over 35%.",
    icon: Activity,
    color: "bg-indigo-500"
  },
  {
    id: 6,
    role: "SIWES Laboratory Assistant",
    company: "Federal University of Technology Minna (STEP-B Lab)",
    period: "2023",
    description: "Assisted in experiments, sample preparation, and testing. Maintained safety standards, recorded data, and prepared reports for research activities.",
    icon: Microscope,
    color: "bg-cyan-500"
  },
  {
    id: 3,
    role: "Laboratory Assistant",
    company: "X-Act Diagnostics Services",
    period: "2021 - 2022",
    description: "Supported record management and maintained structured documentation. Assisted with research and quality assurance.",
    icon: Microscope,
    color: "bg-emerald-500"
  },
  {
    id: 4,
    role: "Administrative Assistant",
    company: "JBL Enterprise Limited",
    period: "2020 - 2021",
    description: "Managed executive correspondence, prepared meeting notes, and tracked action items. Drafted internal reports for management.",
    icon: Briefcase,
    color: "bg-slate-500"
  },
  {
    id: 5,
    role: "B.Tech in Biochemistry",
    company: "Federal University of Technology Minna",
    period: "Graduated",
    description: "Strong foundation in research, analytical thinking, and scientific methodology.",
    icon: GraduationCap,
    color: "bg-teal-500"
  }
];

export default function Timeline() {
  return (
    <section id="journey" className="py-20 px-4 md:px-8 bg-slate-50 dark:bg-slate-950/50">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-serif">Professional Journey</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            From the precision of the lab to the complexity of property operations, connected by data.
          </p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-800 transform md:-translate-x-1/2"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div 
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Icon Marker */}
                <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 w-16 h-16 flex items-center justify-center z-10">
                  <div className={`w-10 h-10 rounded-full ${exp.color} flex items-center justify-center shadow-lg border-4 border-white dark:border-slate-950`}>
                    <exp.icon className="w-5 h-5 text-white" />
                  </div>
                </div>

                {/* Content Card */}
                <div className="ml-20 md:ml-0 md:w-1/2 md:px-8">
                  <div className={`bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                    <span className="inline-block px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-500 mb-2">
                      {exp.period}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{exp.role}</h3>
                    <div className="text-blue-600 dark:text-blue-400 font-medium text-sm mb-3">{exp.company}</div>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
                
                {/* Empty space for the other side */}
                <div className="hidden md:block md:w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
