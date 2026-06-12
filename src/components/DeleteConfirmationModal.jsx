import React from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { UI_STRINGS } from '../constants';

export default function DeleteConfirmationModal({ 
  isOpen, 
  onClose, 
  onConfirm, 
  expenseTitle 
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden transform transition-all scale-100 duration-300 z-10 p-6">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-1 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content */}
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="p-3 bg-rose-50 dark:bg-rose-950/30 text-rose-500 dark:text-rose-400 rounded-2xl">
            <AlertTriangle className="w-8 h-8" />
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
              {UI_STRINGS.DELETE.TITLE}
            </h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {UI_STRINGS.DELETE.DESC_PREFIX} <span className="font-semibold text-slate-700 dark:text-slate-200">"{expenseTitle}"</span>{UI_STRINGS.DELETE.DESC_SUFFIX}
            </p>
          </div>
          
          {/* Action Buttons */}
          <div className="flex items-center justify-center w-full space-x-3 pt-2">
            <button
              onClick={onClose}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium transition-colors"
            >
              {UI_STRINGS.DELETE.BTN_CANCEL}
            </button>
            <button
              onClick={onConfirm}
              className="w-full px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-medium shadow-md shadow-rose-600/10 hover:shadow-lg hover:shadow-rose-600/20 transition-all"
            >
              {UI_STRINGS.DELETE.BTN_DELETE}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
