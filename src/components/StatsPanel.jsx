import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Calendar, CreditCard, ListFilter, PiggyBank } from 'lucide-react';
import { CATEGORIES, UI_STRINGS } from '../constants';

// Build color maps dynamically from configurations
const CATEGORY_COLORS = CATEGORIES.reduce((acc, cat) => {
  acc[cat.id] = cat.color;
  return acc;
}, {});

const CATEGORY_BG_CLASSES = CATEGORIES.reduce((acc, cat) => {
  acc[cat.id] = cat.bgClass;
  return acc;
}, {});

export default function StatsPanel({ expenses, filteredExpenses, currencySymbol, onTriggerAdd }) {
  // Format currency helper
  const formatVal = (val) => {
    return `${currencySymbol}${val.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  // If there are absolutely no expenses logged, show a premium empty CTA card
  if (!expenses || expenses.length === 0) {
    return (
      <div className="bg-gradient-to-r from-violet-500/10 to-indigo-500/10 dark:from-violet-950/20 dark:to-indigo-950/20 border border-violet-100 dark:border-violet-900/30 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex p-3 bg-violet-600 rounded-2xl text-white shadow-md shadow-violet-600/25">
            <PiggyBank className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-4">
            {UI_STRINGS.STATS.EMPTY_TITLE}
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xl">
            {UI_STRINGS.STATS.EMPTY_DESC}
          </p>
        </div>
        <div className="flex-shrink-0">
          <button 
            onClick={onTriggerAdd}
            className="px-6 py-3 bg-violet-600 hover:bg-violet-750 text-white font-semibold rounded-xl shadow-lg shadow-violet-600/15 hover:shadow-xl hover:shadow-violet-605/25 transition-all cursor-pointer flex items-center gap-2 text-sm"
          >
            {UI_STRINGS.STATS.ADD_FIRST_BTN}
          </button>
        </div>
      </div>
    );
  }

  // Get current calendar month (YYYY-MM)
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonthNum = now.getMonth(); // 0-indexed
  const currentMonthStr = `${currentYear}-${String(currentMonthNum + 1).padStart(2, '0')}`;
  const monthName = now.toLocaleString('default', { month: 'long' });

  // Filter current month's expenses
  const currentMonthExpenses = expenses.filter((exp) => {
    if (!exp.date) return false;
    return exp.date.startsWith(currentMonthStr);
  });

  // Calculate current month total
  const currentMonthTotal = currentMonthExpenses.reduce((sum, exp) => sum + exp.amount, 0);

  // Group current month expenses by category for chart
  const categoryDataObj = currentMonthExpenses.reduce((acc, exp) => {
    const cat = exp.category || 'Other';
    acc[cat] = (acc[cat] || 0) + exp.amount;
    return acc;
  }, {});

  const chartData = Object.keys(categoryDataObj).map((cat) => ({
    name: cat,
    value: categoryDataObj[cat],
    color: CATEGORY_COLORS[cat] || '#6b7280',
  }));

  // Calculate percentages and build breakdown list
  const breakdownList = CATEGORIES.map((cat) => {
    const amount = categoryDataObj[cat.id] || 0;
    const percentage = currentMonthTotal > 0 ? (amount / currentMonthTotal) * 100 : 0;
    return {
      category: cat.id,
      amount,
      percentage,
    };
  }).sort((a, b) => b.amount - a.amount); // Sort by highest spend first

  // Calculate overall filtered total
  const filteredTotal = filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0);

  // Custom Tooltip for PieChart
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-slate-800 p-3 border border-slate-100 dark:border-slate-700 rounded-xl shadow-lg">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {payload[0].name}
          </p>
          <p className="text-sm font-bold text-slate-800 dark:text-white mt-0.5">
            {formatVal(payload[0].value)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* CARD 1: Monthly Total & Active Filter Info */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-6 flex flex-col justify-between space-y-6">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-violet-500" />
              {UI_STRINGS.STATS.THIS_MONTH} ({monthName})
            </span>
            <span className="px-2.5 py-0.5 text-xs font-medium bg-violet-50 dark:bg-violet-950/40 text-violet-600 dark:text-violet-400 rounded-full">
              {UI_STRINGS.STATS.CALENDAR_SCOPE}
            </span>
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-3 tracking-tight">
            {formatVal(currentMonthTotal)}
          </h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
            {UI_STRINGS.STATS.MONTH_TOTAL_DESC} {monthName} {currentYear}
          </p>
        </div>

        <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <ListFilter className="w-4 h-4 text-emerald-500" />
              {UI_STRINGS.STATS.ACTIVE_FILTER_TOTAL}
            </span>
            {expenses.length !== filteredExpenses.length && (
              <span className="px-2 py-0.5 text-[10px] font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-full animate-pulse">
                {UI_STRINGS.STATS.FILTERED_ACTIVE}
              </span>
            )}
          </div>
          <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mt-2 tracking-tight">
            {formatVal(filteredTotal)}
          </h3>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
            {UI_STRINGS.STATS.VISIBLE_MATCHES} ({filteredExpenses.length} of {expenses.length})
          </p>
        </div>
      </div>

      {/* CARD 2: Visual Chart (Pie Chart) */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-6 flex flex-col justify-between">
        <div>
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2">
            <CreditCard className="w-4.5 h-4.5 text-violet-500" />
            {UI_STRINGS.STATS.MONTHLY_SHARE}
          </h3>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
            {UI_STRINGS.STATS.VISUAL_BREAKDOWN} {monthName}
          </p>
        </div>
        
        <div className="h-[180px] w-full flex items-center justify-center my-2 relative">
          {currentMonthTotal > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-center">
              <p className="text-sm text-slate-400 dark:text-slate-500">{UI_STRINGS.STATS.NO_DATA}</p>
            </div>
          )}
          
          {currentMonthTotal > 0 && (
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider">{UI_STRINGS.STATS.TOTAL_LABEL}</span>
              <span className="text-sm font-bold text-slate-800 dark:text-white">
                {currentMonthTotal > 100000 
                  ? `${currencySymbol}${(currentMonthTotal/1000).toFixed(1)}k`
                  : formatVal(currentMonthTotal).split('.')[0]
                }
              </span>
            </div>
          )}
        </div>
      </div>

      {/* CARD 3: Category Percentage Breakdown List */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-6 flex flex-col justify-between">
        <div>
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            {UI_STRINGS.STATS.CATEGORY_DETAILS}
          </h3>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
            {UI_STRINGS.STATS.SPENDING_BY_CAT} {monthName}
          </p>
        </div>

        <div className="mt-4 space-y-3 max-h-[170px] overflow-y-auto pr-1">
          {breakdownList.map(({ category, amount, percentage }) => (
            <div key={category} className="flex flex-col space-y-1">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${CATEGORY_BG_CLASSES[category] || 'bg-slate-400'}`} />
                  <span className="font-medium text-slate-700 dark:text-slate-300">{category}</span>
                </div>
                <div className="flex items-center space-x-2 text-slate-900 dark:text-white font-semibold">
                  <span>{formatVal(amount)}</span>
                  <span className="text-[10px] text-slate-400 dark:text-slate-500 font-normal">
                    ({percentage.toFixed(0)}%)
                  </span>
                </div>
              </div>
              
              {/* Progress Bar */}
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full ${CATEGORY_BG_CLASSES[category] || 'bg-slate-400'} transition-all duration-500`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
