import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { CATEGORIES, DATE_LIMITS, AMOUNT_LIMITS, UI_STRINGS } from '../constants';

export default function ExpenseFormModal({ 
  isOpen, 
  onClose, 
  onSave, 
  expenseToEdit, 
  currencySymbol 
}) {
  const defaultCategory = CATEGORIES[0]?.id || 'Food';
  
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(defaultCategory);
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');
  
  // Validation errors
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (expenseToEdit) {
      setTitle(expenseToEdit.title || '');
      setAmount(expenseToEdit.amount || '');
      setCategory(expenseToEdit.category || defaultCategory);
      setDate(expenseToEdit.date || new Date().toISOString().split('T')[0]);
      setNotes(expenseToEdit.notes || '');
      setErrors({});
    } else {
      setTitle('');
      setAmount('');
      setCategory(defaultCategory);
      setDate(new Date().toISOString().split('T')[0]);
      setNotes('');
      setErrors({});
    }
  }, [expenseToEdit, isOpen, defaultCategory]);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};
    
    // Title Validation
    if (!title.trim()) {
      newErrors.title = UI_STRINGS.FORM.ERR_TITLE_REQ;
    } else if (title.trim().length > 100) {
      newErrors.title = UI_STRINGS.FORM.ERR_TITLE_LEN;
    }

    // Amount Validation
    if (!amount) {
      newErrors.amount = UI_STRINGS.FORM.ERR_AMOUNT_REQ;
    } else {
      const parsedAmount = parseFloat(amount);
      if (isNaN(parsedAmount) || parsedAmount <= 0) {
        newErrors.amount = UI_STRINGS.FORM.ERR_AMOUNT_POS;
      } else if (parsedAmount > AMOUNT_LIMITS.max) {
        newErrors.amount = `${UI_STRINGS.FORM.ERR_AMOUNT_MAX} ${AMOUNT_LIMITS.maxDisplay}.`;
      }
    }

    // Date Validation
    if (!date) {
      newErrors.date = UI_STRINGS.FORM.ERR_DATE_REQ;
    } else {
      if (date < DATE_LIMITS.min || date > DATE_LIMITS.max) {
        newErrors.date = `${UI_STRINGS.FORM.ERR_DATE_RANGE} ${DATE_LIMITS.min} and ${DATE_LIMITS.max}.`;
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Auto round amount to 2 decimal places to handle float precision issues
    const roundedAmount = Math.round(parseFloat(amount) * 100) / 100;

    onSave({
      id: expenseToEdit ? expenseToEdit.id : Date.now().toString(),
      title: title.trim(),
      amount: roundedAmount,
      category,
      date,
      notes: notes.trim(),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden transform transition-all scale-100 duration-300 z-10">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
          <h2 className="text-xl font-semibold text-slate-800 dark:text-white">
            {expenseToEdit ? UI_STRINGS.FORM.TITLE_EDIT : UI_STRINGS.FORM.TITLE_ADD}
          </h2>
          <button 
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {/* Title */}
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              {UI_STRINGS.FORM.LABEL_TITLE} <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={UI_STRINGS.FORM.PLACEHOLDER_TITLE}
              className={`w-full px-4 py-2.5 rounded-xl border bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 transition-all ${
                errors.title 
                  ? 'border-rose-500 focus:ring-rose-500/20' 
                  : 'border-slate-200 dark:border-slate-700 focus:border-violet-500 focus:ring-violet-500/20'
              }`}
            />
            {errors.title && (
              <p className="mt-1 text-xs text-rose-500">{errors.title}</p>
            )}
          </div>

          {/* Amount & Date Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Amount */}
            <div>
              <label htmlFor="amount" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                {UI_STRINGS.FORM.LABEL_AMOUNT} ({currencySymbol}) <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium select-none">
                  {currencySymbol}
                </span>
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  max={AMOUNT_LIMITS.max}
                  id="amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className={`w-full pl-9 pr-4 py-2.5 rounded-xl border bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 transition-all ${
                    errors.amount 
                      ? 'border-rose-500 focus:ring-rose-500/20' 
                      : 'border-slate-200 dark:border-slate-700 focus:border-violet-500 focus:ring-violet-500/20'
                  }`}
                />
              </div>
              {errors.amount && (
                <p className="mt-1 text-xs text-rose-500">{errors.amount}</p>
              )}
            </div>

            {/* Date */}
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                {UI_STRINGS.FORM.LABEL_DATE} <span className="text-rose-500">*</span>
              </label>
              <input
                type="date"
                min={DATE_LIMITS.min}
                max={DATE_LIMITS.max}
                id="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={`w-full px-4 py-2.5 rounded-xl border bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 transition-all ${
                  errors.date 
                    ? 'border-rose-500 focus:ring-rose-500/20' 
                    : 'border-slate-200 dark:border-slate-700 focus:border-violet-500 focus:ring-violet-500/20'
                }`}
              />
              {errors.date && (
                <p className="mt-1 text-xs text-rose-500">{errors.date}</p>
              )}
            </div>

          </div>

          {/* Category */}
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              {UI_STRINGS.FORM.LABEL_CATEGORY} <span className="text-rose-500">*</span>
            </label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all cursor-pointer"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          {/* Notes */}
          <div>
            <label htmlFor="notes" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              {UI_STRINGS.FORM.LABEL_NOTES}
            </label>
            <textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={UI_STRINGS.FORM.PLACEHOLDER_NOTES}
              rows={3}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all resize-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl text-slate-600 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium transition-colors cursor-pointer"
            >
              {UI_STRINGS.FORM.BTN_CANCEL}
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-750 text-white font-medium shadow-md shadow-violet-600/10 hover:shadow-lg hover:shadow-violet-600/20 transition-all cursor-pointer"
            >
              {expenseToEdit ? UI_STRINGS.FORM.BTN_SAVE : UI_STRINGS.FORM.BTN_ADD}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
