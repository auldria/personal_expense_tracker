import React, { useState, useEffect, useMemo } from 'react';
import { Plus, Wallet, Sun, Moon, PiggyBank } from 'lucide-react';
import ExpenseFormModal from './components/ExpenseFormModal';
import DeleteConfirmationModal from './components/DeleteConfirmationModal';
import FilterPanel from './components/FilterPanel';
import StatsPanel from './components/StatsPanel';
import ExpenseList from './components/ExpenseList';
import { UI_STRINGS, DEFAULT_CURRENCY } from './constants';

const API_URL = 'http://localhost:5000/api/expenses';

export default function App() {
  // Global States
  const [expenses, setExpenses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');

  // Filter States
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  // Modal Control States
  const [formModal, setFormModal] = useState({ isOpen: false, expense: null });
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, expense: null });

  // Fetch expenses from Backend
  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        if (data.expenses) {
          setExpenses(data.expenses);
        }
      } catch (error) {
        console.error('Failed to fetch expenses', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchExpenses();
  }, []);

  // Theme synchronization
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Toggle Dark / Light Theme
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Clear filters callback
  const handleClearFilters = () => {
    setSearch('');
    setFilterCategory('All');
    setDateFrom('');
    setDateTo('');
  };

  // Derive filtered expenses list and check for range errors
  const dateRangeError = !!(dateFrom && dateTo && dateFrom > dateTo);

  const filteredExpenses = useMemo(() => {
    if (dateRangeError) return [];
    return expenses.filter((exp) => {
      const matchesSearch = exp.title.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = filterCategory === 'All' || exp.category === filterCategory;
      const matchesDateFrom = !dateFrom || exp.date >= dateFrom;
      const matchesDateTo = !dateTo || exp.date <= dateTo;
      return matchesSearch && matchesCategory && matchesDateFrom && matchesDateTo;
    });
  }, [expenses, search, filterCategory, dateFrom, dateTo, dateRangeError]);

  // Save Expense Handler (handles both Add and Edit)
  const handleSaveExpense = async (savedExpense) => {
    const isEdit = expenses.some((exp) => exp.id === savedExpense.id);
    
    try {
      const url = isEdit ? `${API_URL}/${savedExpense.id}` : API_URL;
      const method = isEdit ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(savedExpense)
      });
      
      const data = await response.json();
      
      if (response.ok && data.expense) {
        setExpenses((prevExpenses) => {
          if (isEdit) {
            return prevExpenses.map((exp) => (exp.id === data.expense.id ? data.expense : exp));
          } else {
            return [data.expense, ...prevExpenses];
          }
        });
      }
    } catch (error) {
      console.error('Failed to save expense', error);
    }
  };

  // Delete Expense Handler
  const handleConfirmDelete = async () => {
    if (deleteModal.expense) {
      try {
        const response = await fetch(`${API_URL}/${deleteModal.expense.id}`, {
          method: 'DELETE'
        });
        
        if (response.ok) {
          setExpenses((prevExpenses) => 
            prevExpenses.filter((exp) => exp.id !== deleteModal.expense.id)
          );
        }
      } catch (error) {
        console.error('Failed to delete expense', error);
      } finally {
        setDeleteModal({ isOpen: false, expense: null });
      }
    }
  };

  return (
    <div className="min-h-screen transition-colors duration-300 pb-12 text-slate-800 dark:text-slate-100">
      
      {isLoading && (
        <div className="fixed inset-0 z-50 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-violet-500 border-t-transparent"></div>
        </div>
      )}
      
      {/* HEADER SECTION */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          {/* Logo / Brand */}
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-violet-600 rounded-xl text-white shadow-md shadow-violet-600/20">
              <Wallet className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
                {UI_STRINGS.APP.TITLE}
              </h1>
              <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold tracking-wider uppercase">
                {UI_STRINGS.APP.SUBTITLE}
              </span>
            </div>
          </div>

          {/* Right Action Bar */}
          <div className="flex items-center space-x-3">
            {/* Dark Mode Switcher */}
            <button
              onClick={toggleTheme}
              aria-label={UI_STRINGS.APP.THEME_ARIA}
              className="p-2 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-350 rounded-xl hover:text-violet-600 dark:hover:text-violet-400 transition-colors cursor-pointer"
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5" />
              ) : (
                <Sun className="w-5 h-5" />
              )}
            </button>

            {/* Add Expense Header Button */}
            <button
              onClick={() => setFormModal({ isOpen: true, expense: null })}
              className="flex items-center space-x-1 px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-medium text-sm shadow-md shadow-violet-600/10 hover:shadow-lg hover:shadow-violet-600/20 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">{UI_STRINGS.APP.ADD_EXPENSE_BTN}</span>
            </button>

          </div>
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        
        {/* STATS SECTION */}
        <section>
          <StatsPanel 
            expenses={expenses} 
            filteredExpenses={filteredExpenses} 
            currencySymbol={DEFAULT_CURRENCY} 
            onTriggerAdd={() => setFormModal({ isOpen: true, expense: null })}
          />
        </section>

        {/* FILTERS SECTION */}
        <section>
          <FilterPanel
            search={search}
            setSearch={setSearch}
            category={filterCategory}
            setCategory={setFilterCategory}
            dateFrom={dateFrom}
            setDateFrom={setDateFrom}
            dateTo={dateTo}
            setDateTo={setDateTo}
            onClearFilters={handleClearFilters}
            dateRangeError={dateRangeError}
          />
        </section>

        {/* EXPENSE LOGS SECTION */}
        <section>
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center space-x-2">
                <div className="p-1.5 bg-violet-50 dark:bg-violet-950/40 text-violet-500 rounded-lg">
                  <PiggyBank className="w-5 h-5" />
                </div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  {UI_STRINGS.APP.EXPENSE_LEDGER}
                </h2>
              </div>
              <button
                onClick={() => setFormModal({ isOpen: true, expense: null })}
                className="text-xs font-semibold text-violet-600 dark:text-violet-400 hover:underline flex items-center space-x-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{UI_STRINGS.APP.QUICK_ADD}</span>
              </button>
            </div>

            <ExpenseList
              expenses={filteredExpenses}
              currencySymbol={DEFAULT_CURRENCY}
              onEdit={(expense) => setFormModal({ isOpen: true, expense })}
              onDelete={(expense) => setDeleteModal({ isOpen: true, expense })}
              onTriggerAddExpense={() => setFormModal({ isOpen: true, expense: null })}
            />
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="text-center text-xs text-slate-400 dark:text-slate-500 mt-12">
        <p>SpendWise Fullstack &copy; 2026. Data persisted in SQLite Backend.</p>
      </footer>

      {/* MODALS */}
      <ExpenseFormModal
        isOpen={formModal.isOpen}
        onClose={() => setFormModal({ isOpen: false, expense: null })}
        onSave={handleSaveExpense}
        expenseToEdit={formModal.expense}
        currencySymbol={DEFAULT_CURRENCY}
      />

      <DeleteConfirmationModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, expense: null })}
        onConfirm={handleConfirmDelete}
        expenseTitle={deleteModal.expense ? deleteModal.expense.title : ''}
      />

    </div>
  );
}
