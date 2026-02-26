import { motion } from 'motion/react';
import { X, TrendingUp, TrendingDown, FileText, Calendar, User, DollarSign, Zap, AlertCircle } from 'lucide-react';

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ReportModal({ isOpen, onClose }: ReportModalProps) {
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
              <span className="text-xs font-bold uppercase tracking-wider">Monthly Performance Report</span>
            </div>
            <h2 className="text-2xl font-bold font-serif text-slate-900 dark:text-white">Z98 Residence</h2>
            <div className="flex items-center gap-4 mt-2 text-sm text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1">
                <Calendar className="w-3 h-3" /> August 2025
              </div>
              <div className="flex items-center gap-1">
                <User className="w-3 h-3" /> Prepared by: Mustapha Farid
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
        <div className="p-6 md:p-8 overflow-y-auto max-h-[80vh] space-y-8">
          
          {/* 1. Executive Summary */}
          <section>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800 dark:text-slate-200">
              <span className="w-6 h-6 rounded bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center text-xs">1</span>
              Executive Summary
            </h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              August 2025 marked a significant operational period for Z98 Residence. While gross revenue saw a slight dip compared to the previous month, <strong className="text-slate-900 dark:text-white">Net Profit increased significantly</strong> due to a drastic reduction in Cost of Goods Sold (COGS) and optimized expense management.
            </p>
            
            {/* Key Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Gross Revenue</div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">₦4,895,000</div>
                <div className="flex items-center gap-1 text-xs font-medium text-red-500 mt-2">
                  <TrendingDown className="w-3 h-3" /> -14.0% vs July
                </div>
              </div>
              <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Gross Margin</div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">₦3,581,000</div>
                <div className="flex items-center gap-1 text-xs font-medium text-green-500 mt-2">
                  <TrendingUp className="w-3 h-3" /> +28.2% vs July
                </div>
              </div>
              <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800">
                <div className="text-xs text-blue-600 dark:text-blue-300 uppercase tracking-wider mb-1">Net Profit</div>
                <div className="text-2xl font-bold text-blue-700 dark:text-blue-200">₦2,936,680</div>
                <div className="flex items-center gap-1 text-xs font-medium text-green-600 dark:text-green-400 mt-2">
                  <TrendingUp className="w-3 h-3" /> +24.1% vs July
                </div>
              </div>
            </div>
          </section>

          {/* 2. Revenue & Booking Analysis */}
          <section>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800 dark:text-slate-200">
              <span className="w-6 h-6 rounded bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center text-xs">2</span>
              Revenue & Booking Analysis
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
                <h4 className="font-semibold mb-3 text-sm uppercase text-slate-500">Channel Performance</h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
                  The "Referral" and "Instagram" channels remain the strongest drivers of occupancy, highlighting the success of our social media engagement strategy.
                </p>
                <div className="flex justify-between items-center py-2 border-t border-slate-100 dark:border-slate-700">
                  <span className="text-sm font-medium">Total Bookings</span>
                  <span className="font-mono font-bold">52</span>
                </div>
                <div className="flex justify-between items-center py-2 border-t border-slate-100 dark:border-slate-700">
                  <span className="text-sm font-medium">Top Units</span>
                  <span className="font-mono text-xs bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 px-2 py-0.5 rounded">Spring & Forest</span>
                </div>
              </div>
              
              <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
                <h4 className="font-semibold mb-3 text-sm uppercase text-slate-500">Monthly Trend</h4>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  August revenue of <span className="font-semibold">₦4.89M</span> is below the annual peak seen in March (₦7.7M), but remains healthy compared to the ₦4.4M start in January.
                </p>
                <div className="mt-4 h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden flex">
                  <div className="w-[63%] bg-blue-500 h-full" title="Current vs Peak"></div>
                </div>
                <div className="flex justify-between text-xs text-slate-400 mt-1">
                  <span>Jan (4.4M)</span>
                  <span>Aug (4.89M)</span>
                  <span>Mar (7.7M)</span>
                </div>
              </div>
            </div>
          </section>

          {/* 3. Financial Breakdown */}
          <section>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800 dark:text-slate-200">
              <span className="w-6 h-6 rounded bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center text-xs">3</span>
              Financial Breakdown
            </h3>
            
            <div className="mb-6 bg-green-50 dark:bg-green-900/10 border border-green-100 dark:border-green-900/30 p-4 rounded-lg flex items-start gap-3">
              <Zap className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="font-bold text-green-800 dark:text-green-300 text-sm">Efficiency Win</h4>
                <p className="text-sm text-green-700 dark:text-green-400">
                  54% reduction in COGS (from ₦2.9M in July to ₦1.3M in August) achieved through better oversight of electricity and generator usage.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-slate-800">
                  <tr>
                    <th className="px-4 py-3 rounded-l-lg">Expense Category</th>
                    <th className="px-4 py-3 text-right rounded-r-lg">Amount (₦)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  <tr>
                    <td className="px-4 py-3 font-medium">COGS (Direct Costs)</td>
                    <td className="px-4 py-3 text-right font-mono">1,314,000</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 pl-8 text-slate-500">Electricity (Largest Cost)</td>
                    <td className="px-4 py-3 text-right font-mono text-slate-500">800,000</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 pl-8 text-slate-500">Generator/Diesel</td>
                    <td className="px-4 py-3 text-right font-mono text-slate-500">100,000</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">Operating Expenses (OPEX)</td>
                    <td className="px-4 py-3 text-right font-mono">606,820</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">Professional Fees</td>
                    <td className="px-4 py-3 text-right font-mono">161,250</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">Other Admin</td>
                    <td className="px-4 py-3 text-right font-mono">416,400</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-6 p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg">
              <h4 className="text-sm font-bold uppercase text-slate-500 mb-3">Cashflow Position</h4>
              <div className="flex flex-col md:flex-row justify-between gap-4">
                <div>
                  <div className="text-xs text-slate-500">Opening Balance</div>
                  <div className="font-mono font-medium">₦2,028,004</div>
                </div>
                <div className="hidden md:block w-px bg-slate-200 dark:bg-slate-700"></div>
                <div>
                  <div className="text-xs text-slate-500">Net Increase</div>
                  <div className="font-mono font-medium text-green-600">₦2,749,180</div>
                </div>
                <div className="hidden md:block w-px bg-slate-200 dark:bg-slate-700"></div>
                <div>
                  <div className="text-xs text-slate-500">Closing Balance</div>
                  <div className="font-mono font-bold text-lg">₦3,725,310</div>
                </div>
              </div>
            </div>
          </section>

          {/* 4. Budget Preparation */}
          <section>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800 dark:text-slate-200">
              <span className="w-6 h-6 rounded bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center text-xs">4</span>
              Budget Preparation (Sept 2025)
            </h3>
            <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-slate-800">
                  <tr>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3 text-right">Budget (₦)</th>
                    <th className="px-4 py-3">Justification</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  <tr>
                    <td className="px-4 py-3 font-medium">Revenue Target</td>
                    <td className="px-4 py-3 text-right font-mono font-bold text-blue-600">5,500,000</td>
                    <td className="px-4 py-3 text-slate-500">Increase via Booking.com ads</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">Direct Costs (COGS)</td>
                    <td className="px-4 py-3 text-right font-mono">1,500,000</td>
                    <td className="px-4 py-3 text-slate-500">Buffer for electricity/fuel spikes</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">Marketing</td>
                    <td className="px-4 py-3 text-right font-mono">50,000</td>
                    <td className="px-4 py-3 text-slate-500">Paid Instagram reach (holiday)</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">Maintenance Fund</td>
                    <td className="px-4 py-3 text-right font-mono">150,000</td>
                    <td className="px-4 py-3 text-slate-500">AC servicing & plumbing</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">Admin & Misc</td>
                    <td className="px-4 py-3 text-right font-mono">200,000</td>
                    <td className="px-4 py-3 text-slate-500">Stationary, internet, airtime</td>
                  </tr>
                  <tr className="bg-slate-50 dark:bg-slate-900 font-bold">
                    <td className="px-4 py-3">Total Budgeted Expense</td>
                    <td className="px-4 py-3 text-right font-mono">1,900,000</td>
                    <td className="px-4 py-3 text-green-600">Target Margin: ~65%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 5. Strategic Recommendations */}
          <section>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800 dark:text-slate-200">
              <span className="w-6 h-6 rounded bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center text-xs">5</span>
              Strategic Recommendations
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-100 dark:border-yellow-900/30 rounded-lg">
                <div className="flex items-center gap-2 mb-2 text-yellow-700 dark:text-yellow-400 font-bold text-sm">
                  <Zap className="w-4 h-4" /> Electricity Conservation
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  Strict monitoring of AC usage in vacant units to keep electricity under the ₦800k threshold.
                </p>
              </div>
              <div className="p-4 bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 rounded-lg">
                <div className="flex items-center gap-2 mb-2 text-blue-700 dark:text-blue-400 font-bold text-sm">
                  <TrendingUp className="w-4 h-4" /> Platform Diversification
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  Optimize "Booking.com" profile to capture international travelers and hit the ₦5.5M target.
                </p>
              </div>
              <div className="p-4 bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 rounded-lg">
                <div className="flex items-center gap-2 mb-2 text-red-700 dark:text-red-400 font-bold text-sm">
                  <AlertCircle className="w-4 h-4" /> Facility Maintenance
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  Prioritize "Roof Leak Repair" (₦41,400 spent mid-Aug) to prevent structural damage.
                </p>
              </div>
            </div>
          </section>

        </div>
      </motion.div>
    </div>
  );
}
