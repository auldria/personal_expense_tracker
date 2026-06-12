import React, { useState } from 'react';
import { Edit2, Trash2, Calendar, Inbox } from 'lucide-react';
import { CATEGORIES, UI_STRINGS } from '../constants';

// Dynamically construct badge layout settings from global categories configuration
const CATEGORY_BADGES = CATEGORIES.reduce((acc, cat) => {
  acc[cat.id] = cat.badgeClass;
  return acc;
}, {});

// Default fallback class if category not configured
const FALLBACK_BADGE_CLASS = 'text-slate-700 bg-slate-50 dark:bg-slate-800 dark:text-slate-350 border border-slate-200/40 dark:border-slate-800/40';

// Sub-component for note truncation
function NotesDisplay({ notes }) {
  const [expanded, setExpanded] = useState(false);

  if (!notes) return <span className="text-slate-400 dark:text-slate-600 italic text-xs">{UI_STRINGS.LIST.NO_NOTES}</span>;
  if (notes.length <= 45) return <span className="text-slate-500 dark:text-slate-400 text-xs">{notes}</span>;

  return (
    <div className="text-xs">
      <span className="text-slate-500 dark:text-slate-400">
        {expanded ? notes : `${notes.slice(0, 42)}...`}
      </span>
      <button
        onClick={() => setExpanded(!expanded)}
        className="ml-1 text-violet-600 hover:text-violet-750 dark:text-violet-400 font-semibold cursor-pointer focus:outline-none hover:underline"
      >
        {expanded ? UI_STRINGS.LIST.SHOW_LESS : UI_STRINGS.LIST.SHOW_MORE}
      </button>
    </div>
  );
}

export default function ExpenseList({ 
  expenses, 
  onEdit, 
  onDelete, 
  currencySymbol, 
  onTriggerAddExpense 
}) {
  const formatVal = (val) => {
    return `${currencySymbol}${val.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  // Sort expenses by date, most recent first
  const sortedExpenses = [...expenses].sort((a, b) => {
    return new Date(b.date) - new Date(a.date);
  });

  if (sortedExpenses.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-12 flex flex-col items-center justify-center text-center shadow-sm">
        <div className="p-4 bg-slate-50 dark:bg-slate-800 text-slate-400 dark:text-slate-500 rounded-2xl mb-4">
          <Inbox className="w-10 h-10" />
        </div>
        <h4 className="text-base font-semibold text-slate-800 dark:text-white">
          {UI_STRINGS.LIST.NO_EXPENSES_TITLE}
        </h4>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-sm">
          {UI_STRINGS.LIST.NO_EXPENSES_DESC}
        </p>
        <button
          onClick={onTriggerAddExpense}
          className="mt-5 px-5 py-2 rounded-xl bg-violet-600 hover:bg-violet-750 text-white font-medium text-sm transition-colors shadow-md shadow-violet-600/10 hover:shadow-lg"
        >
          {UI_STRINGS.LIST.ADD_EXPENSE}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Table Title / Info */}
      <div className="flex items-center justify-between px-1">
        <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400">
          {UI_STRINGS.LIST.SHOWING_EXPENSES} {sortedExpenses.length} {sortedExpenses.length === 1 ? UI_STRINGS.LIST.EXPENSE_SINGULAR : UI_STRINGS.LIST.EXPENSE_PLURAL}
        </h3>
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-hidden bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850/50 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              <th className="px-6 py-4">{UI_STRINGS.LIST.TH_DATE}</th>
              <th className="px-6 py-4">{UI_STRINGS.LIST.TH_DETAILS}</th>
              <th className="px-6 py-4">{UI_STRINGS.LIST.TH_CATEGORY}</th>
              <th className="px-6 py-4 text-right">{UI_STRINGS.LIST.TH_AMOUNT}</th>
              <th className="px-6 py-4 text-center">{UI_STRINGS.LIST.TH_ACTIONS}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {sortedExpenses.map((exp) => (
              <tr 
                key={exp.id} 
                className="group hover:bg-slate-50/40 dark:hover:bg-slate-850/30 transition-colors"
              >
                {/* Date */}
                <td className="px-6 py-4 text-sm font-medium text-slate-600 dark:text-slate-400 whitespace-nowrap">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    <span>{formatDate(exp.date)}</span>
                  </div>
                </td>
                
                {/* Details */}
                <td className="px-6 py-4 max-w-xs">
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-slate-800 dark:text-white group-hover:text-violet-650 dark:group-hover:text-violet-400 transition-colors">
                      {exp.title}
                    </span>
                    <NotesDisplay notes={exp.notes} />
                  </div>
                </td>

                {/* Category Badge */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${CATEGORY_BADGES[exp.category] || FALLBACK_BADGE_CLASS}`}>
                    {exp.category}
                  </span>
                </td>

                {/* Amount */}
                <td className="px-6 py-4 text-sm font-bold text-slate-900 dark:text-white text-right whitespace-nowrap">
                  {formatVal(exp.amount)}
                </td>

                {/* Actions */}
                <td className="px-6 py-4 text-center whitespace-nowrap">
                  <div className="flex items-center justify-center space-x-2">
                    <button
                      onClick={() => onEdit(exp)}
                      aria-label={`${UI_STRINGS.LIST.ARIA_EDIT} ${exp.title}`}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-violet-600 hover:bg-violet-50 dark:hover:bg-violet-950/30 dark:hover:text-violet-400 transition-all cursor-pointer"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDelete(exp)}
                      aria-label={`${UI_STRINGS.LIST.ARIA_DELETE} ${exp.title}`}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 dark:hover:text-rose-450 transition-all cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card Grid View */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {sortedExpenses.map((exp) => (
          <div 
            key={exp.id}
            className="bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col justify-between space-y-4"
          >
            {/* Top row: Title and Amount */}
            <div className="flex items-start justify-between">
              <div className="max-w-[70%]">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                  {exp.title}
                </h4>
                <div className="flex items-center space-x-1.5 text-xs text-slate-400 dark:text-slate-500 mt-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{formatDate(exp.date)}</span>
                </div>
              </div>
              <span className="text-base font-extrabold text-slate-900 dark:text-white text-right">
                {formatVal(exp.amount)}
              </span>
            </div>

            {/* Note Display */}
            {exp.notes && (
              <div className="bg-slate-50 dark:bg-slate-850 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800/40">
                <NotesDisplay notes={exp.notes} />
              </div>
            )}

            {/* Bottom Row: Category Badge and Actions */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${CATEGORY_BADGES[exp.category] || FALLBACK_BADGE_CLASS}`}>
                {exp.category}
              </span>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => onEdit(exp)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-violet-600 hover:bg-violet-50 dark:hover:bg-violet-950/30 dark:hover:text-violet-400 transition-all cursor-pointer"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onDelete(exp)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 dark:hover:text-rose-450 transition-all cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
