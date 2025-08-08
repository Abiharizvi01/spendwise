import type { Transaction, Category, RecurringExpense } from "@/lib/types";

// This file is now used to provide initial data or as a fallback.
// The application primarily uses state management in each page component.
// In a real application, this data would be fetched from a backend API.

export const mockTransactions: Transaction[] = [];

export const mockCategories: Category[] = [];

export const mockRecurringExpenses: RecurringExpense[] = [];

export const spendingAnalyticsData = {
  weekly: [
    { name: 'Week 1', spending: 0 },
    { name: 'Week 2', spending: 0 },
    { name: 'Week 3', spending: 0 },
    { name: 'Week 4', spending: 0 },
  ],
  monthly: [
    { name: 'Jan', spending: 0 },
    { name: 'Feb', spending: 0 },
    { name: 'Mar', spending: 0 },
    { name: 'Apr', spending: 0 },
    { name: 'May', spending: 0 },
    { name: 'Jun', spending: 0 },
    { name: 'Jul', spending: 0 },
  ],
  yearly: [
    { name: '2022', spending: 0 },
    { name: '2023', spending: 0 },
    { name: '2024', spending: 0 },
  ],
};
