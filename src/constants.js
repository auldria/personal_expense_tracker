// Centralized Configurations for SpendWise

export const CATEGORIES = [
  {
    id: 'Food',
    label: 'Food',
    color: '#f59e0b',
    bgClass: 'bg-amber-500',
    badgeClass: 'text-amber-700 bg-amber-50 dark:bg-amber-950/30 dark:text-amber-450 border border-amber-200/40 dark:border-amber-900/30'
  },
  {
    id: 'Transport',
    label: 'Transport',
    color: '#3b82f6',
    bgClass: 'bg-blue-500',
    badgeClass: 'text-blue-700 bg-blue-50 dark:bg-blue-950/30 dark:text-blue-450 border border-blue-200/40 dark:border-blue-900/30'
  },
  {
    id: 'Shopping',
    label: 'Shopping',
    color: '#a855f7',
    bgClass: 'bg-purple-500',
    badgeClass: 'text-purple-700 bg-purple-50 dark:bg-purple-950/30 dark:text-purple-450 border border-purple-200/40 dark:border-purple-900/30'
  },
  {
    id: 'Bills',
    label: 'Bills',
    color: '#ef4444',
    bgClass: 'bg-rose-500',
    badgeClass: 'text-rose-700 bg-rose-50 dark:bg-rose-950/30 dark:text-rose-450 border border-rose-200/40 dark:border-rose-900/30'
  },
  {
    id: 'Entertainment',
    label: 'Entertainment',
    color: '#ec4899',
    bgClass: 'bg-pink-500',
    badgeClass: 'text-pink-700 bg-pink-50 dark:bg-pink-950/30 dark:text-pink-450 border border-pink-200/40 dark:border-pink-900/30'
  },
  {
    id: 'Other',
    label: 'Other',
    color: '#6b7280',
    bgClass: 'bg-slate-500',
    badgeClass: 'text-slate-700 bg-slate-50 dark:bg-slate-850 dark:text-slate-300 border border-slate-200/40 dark:border-slate-800/40'
  }
];

export const DEFAULT_CURRENCY = '₹';

const today = new Date().toISOString().split('T')[0];

export const DATE_LIMITS = {
  min: '2000-01-01',
  max: today
};

export const AMOUNT_LIMITS = {
  max: 100000000,
  maxDisplay: '100,000,000'
};

export const UI_STRINGS = {
  APP: {
    TITLE: 'SpendWise',
    SUBTITLE: 'Expense Companion',
    FOOTER_TEXT: '© 2026 SpendWise. Persisted locally in browser storage.',
    CURRENCY_ARIA: 'Select Currency',
    THEME_ARIA: 'Toggle Theme',
    ADD_EXPENSE_BTN: 'Add Expense',
    EXPENSE_LEDGER: 'Expense Ledger',
    QUICK_ADD: 'Quick Add',
  },
  STATS: {
    EMPTY_TITLE: 'Welcome to SpendWise Expense Tracker!',
    EMPTY_DESC: "You don't have any expenses logged yet. Start tracking your budget, bills, transport, shopping, and entertainment by adding your first transaction now.",
    ADD_FIRST_BTN: 'Add First Expense',
    THIS_MONTH: 'This Month',
    CALENDAR_SCOPE: 'Calendar Scope',
    MONTH_TOTAL_DESC: 'Total expenses tracked in',
    ACTIVE_FILTER_TOTAL: 'Active Filter Total',
    FILTERED_ACTIVE: 'Filtered Active',
    VISIBLE_MATCHES: 'Sum of all matches currently visible',
    MONTHLY_SHARE: 'Monthly Share Breakdown',
    VISUAL_BREAKDOWN: 'Visual breakdown of expenses for',
    NO_DATA: 'No data for this month',
    TOTAL_LABEL: 'Total',
    CATEGORY_DETAILS: 'Category Details',
    SPENDING_BY_CAT: 'Spending by category in',
  },
  LIST: {
    NO_NOTES: 'No notes',
    SHOW_MORE: 'Show More',
    SHOW_LESS: 'Show Less',
    SHOWING_EXPENSES: 'Showing',
    EXPENSE_SINGULAR: 'Expense',
    EXPENSE_PLURAL: 'Expenses',
    NO_EXPENSES_TITLE: 'No Expenses Found',
    NO_EXPENSES_DESC: 'Get started by adding your first expense or adjust your filters above.',
    TH_DATE: 'Date',
    TH_DETAILS: 'Expense Details',
    TH_CATEGORY: 'Category',
    TH_AMOUNT: 'Amount',
    TH_ACTIONS: 'Actions',
    ARIA_EDIT: 'Edit',
    ARIA_DELETE: 'Delete',
    ADD_EXPENSE: 'Add Expense'
  },
  FILTER: {
    TITLE: 'Filter & Search Expenses',
    SEARCH_LABEL: 'Search Description',
    SEARCH_PLACEHOLDER: 'Search by title...',
    CAT_LABEL: 'Category',
    CAT_ALL: 'All Categories',
    DATE_FROM_LABEL: 'From Date',
    DATE_TO_LABEL: 'To Date',
    DATE_ERROR: '⚠️ "From Date" cannot be later than "To Date". Current filters will show zero results.',
    CLEAR_FILTERS: 'Clear Filters',
  },
  FORM: {
    TITLE_EDIT: 'Edit Expense',
    TITLE_ADD: 'Add New Expense',
    LABEL_TITLE: 'Title',
    PLACEHOLDER_TITLE: 'e.g., Grocery Shopping',
    LABEL_AMOUNT: 'Amount',
    LABEL_DATE: 'Date',
    LABEL_CATEGORY: 'Category',
    LABEL_NOTES: 'Notes',
    PLACEHOLDER_NOTES: 'Add some details...',
    BTN_CANCEL: 'Cancel',
    BTN_SAVE: 'Save Changes',
    BTN_ADD: 'Add Expense',
    ERR_TITLE_REQ: 'Title is required.',
    ERR_TITLE_LEN: 'Title must be less than 100 characters.',
    ERR_AMOUNT_REQ: 'Amount is required.',
    ERR_AMOUNT_POS: 'Amount must be a positive number.',
    ERR_AMOUNT_MAX: 'Amount must be less than',
    ERR_DATE_REQ: 'Date is required.',
    ERR_DATE_RANGE: 'Date must be between'
  },
  DELETE: {
    TITLE: 'Delete Expense',
    DESC_PREFIX: 'Are you sure you want to delete',
    DESC_SUFFIX: '? This action cannot be undone.',
    BTN_CANCEL: 'Cancel',
    BTN_DELETE: 'Delete'
  }
};
