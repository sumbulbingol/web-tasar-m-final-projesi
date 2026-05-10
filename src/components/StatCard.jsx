/**
 * StatCard Component for displaying metric summaries
 * @param {string} title - Card title (e.g. Total GDP)
 * @param {string|number} value - Main metric value
 * @param {React.ReactNode} icon - Icon component
 * @param {string} subtitle - Subtitle or small text (e.g. 'Data from 2022')
 * @param {string} color - Tailwind color string (e.g. 'blue', 'green')
 */
const StatCard = ({ title, value, icon, subtitle, color = 'blue' }) => {
  // Dynamic color mapping for Tailwind safe usage
  const bgColors = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    purple: 'bg-purple-500',
    amber: 'bg-amber-500',
    red: 'bg-red-500',
    teal: 'bg-teal-500',
  };
  
  const textColors = {
    blue: 'text-blue-600',
    green: 'text-green-600',
    purple: 'text-purple-600',
    amber: 'text-amber-600',
    red: 'text-red-600',
    teal: 'text-teal-600',
  };

  const bgClass = bgColors[color] || bgColors.blue;
  const textClass = textColors[color] || textColors.blue;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-slate-100 transition-transform hover:-translate-y-1 duration-300">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
          <h3 className={`text-2xl lg:text-3xl font-bold ${textClass}`}>
            {value}
          </h3>
        </div>
        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white ${bgClass} shadow-lg shadow-${color}-500/30`}>
          {icon}
        </div>
      </div>
      {subtitle && (
        <div className="mt-4 flex items-center text-xs text-slate-400">
          <span className="bg-slate-100 px-2 py-1 rounded-md">{subtitle}</span>
        </div>
      )}
    </div>
  );
};

export default StatCard;
