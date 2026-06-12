import React from 'react';
import { Search, Calendar, RefreshCw, Filter } from 'lucide-react';
import { CATEGORIES, UI_STRINGS, DATE_LIMITS } from '../constants';

export default function FilterPanel({ 
  search, 
  setSearch, 
  category, 
  setCategory, 
  dateFrom, 
  setDateFrom, 
  dateTo, 
  setDateTo, 
  onClearFilters,
  dateRangeError
}) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-5">
      <div className="flex items-center space-x-2 text-slate-800 dark:text-white font-semibold mb-4">
        <Filter className="w-5 h-5 text-violet-500" />
        <h3>{UI_STRINGS.FILTER.TITLE}</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        {/* Title Search */}
        <div className="relative">
          <label htmlFor="search" className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
            {UI_STRINGS.FILTER.SEARCH_LABEL}
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              id="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={UI_STRINGS.FILTER.SEARCH_PLACEHOLDER}
              className="w-full pl-9 pr-4 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl text-sm focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all"
            />
          </div>
        </div>

        {/* Category Dropdown */}
        <div>
          <label htmlFor="filter-category" className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
            {UI_STRINGS.FILTER.CAT_LABEL}
          </label>
          <select
            id="filter-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl text-sm focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all cursor-pointer"
          >
            <option value="All">{UI_STRINGS.FILTER.CAT_ALL}</option>
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        {/* Date From & To */}
        <div className="grid grid-cols-2 gap-2 md:col-span-2">
          <div>
            <label htmlFor="dateFrom" className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
              {UI_STRINGS.FILTER.DATE_FROM_LABEL}
            </label>
            <div className="relative">
              <input
                type="date"
                id="dateFrom"
                max={DATE_LIMITS.max}
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className={`w-full px-3 py-2 border bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl text-sm focus:outline-none focus:ring-2 transition-all ${
                  dateRangeError 
                    ? 'border-rose-500 focus:ring-rose-500/20' 
                    : 'border-slate-200 dark:border-slate-700 focus:border-violet-500 focus:ring-violet-500/20'
                }`}
              />
            </div>
          </div>
          <div>
            <label htmlFor="dateTo" className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
              {UI_STRINGS.FILTER.DATE_TO_LABEL}
            </label>
            <div className="relative">
              <input
                type="date"
                id="dateTo"
                max={DATE_LIMITS.max}
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className={`w-full px-3 py-2 border bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl text-sm focus:outline-none focus:ring-2 transition-all ${
                  dateRangeError 
                    ? 'border-rose-500 focus:ring-rose-500/20' 
                    : 'border-slate-200 dark:border-slate-700 focus:border-violet-500 focus:ring-violet-500/20'
                }`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Date Range Error Alert */}
      {dateRangeError && (
        <div className="mt-3 p-3 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/35 rounded-xl text-xs font-medium text-rose-600 dark:text-rose-450 flex items-center">
          <span>{UI_STRINGS.FILTER.DATE_ERROR}</span>
        </div>
      )}

      {/* Clear Filters Row */}
      {(search || category !== 'All' || dateFrom || dateTo) && (
        <div className="flex justify-end mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={onClearFilters}
            className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-755 text-slate-600 dark:text-slate-350 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{UI_STRINGS.FILTER.CLEAR_FILTERS}</span>
          </button>
        </div>
      )}
    </div>
  );
}
