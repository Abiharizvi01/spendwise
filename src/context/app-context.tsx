
"use client";

import React, { createContext, useState, useEffect, ReactNode, useCallback, useContext } from 'react';
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc, onSnapshot, query, where, orderBy, WriteBatch, writeBatch } from "firebase/firestore";
import { db } from '@/lib/firebase';
import type { Transaction, Category, RecurringExpense } from "@/lib/types";
import { useToast } from '@/hooks/use-toast';
import { AuthContext } from './auth-context';

// Define the shape of the context state
interface AppContextState {
  transactions: Transaction[];
  categories: Category[];
  recurringExpenses: RecurringExpense[];
  loading: boolean;
  addTransaction: (transaction: Omit<Transaction, 'id' | 'userId'>) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;
  addCategory: (category: Omit<Category, 'id' | 'userId'>) => Promise<void>;
  updateCategory: (category: Omit<Category, 'id' | 'userId'> & { id: string }) => Promise<void>;
  deleteCategory: (id: string) => Promise<void>;
  addRecurringExpense: (expense: Omit<RecurringExpense, 'id' | 'userId'>) => Promise<void>;
  deleteRecurringExpense: (id: string) => Promise<void>;
}

// Create the context with a default value
export const AppContext = createContext<AppContextState>({
  transactions: [],
  categories: [],
  recurringExpenses: [],
  loading: true,
  addTransaction: async () => {},
  deleteTransaction: async () => {},
  addCategory: async () => {},
  updateCategory: async () => {},
  deleteCategory: async () => {},
  addRecurringExpense: async () => {},
  deleteRecurringExpense: async () => {},
});

// Create a provider component
export const AppProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useContext(AuthContext);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [recurringExpenses, setRecurringExpenses] = useState<RecurringExpense[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const handleError = useCallback((error: any, message: string) => {
    console.error(message, error);
    toast({
      title: "Error",
      description: `${message}. Please check the console for details. Ensure you have created a Firestore database in your Firebase project and configured security rules.`,
      variant: "destructive",
      duration: 10000,
    });
  }, [toast]);

  useEffect(() => {
    if (!user) {
      setTransactions([]);
      setCategories([]);
      setRecurringExpenses([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    
    // Removed orderBy to avoid needing a composite index. Sorting will be done on the client.
    const transactionsQuery = query(collection(db, "transactions"), where("userId", "==", user.uid));
    const unsubTransactions = onSnapshot(transactionsQuery,
      (snapshot) => {
        const transactionsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Transaction));
        // Sort transactions by date on the client side (newest first)
        transactionsData.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        setTransactions(transactionsData);
        setLoading(false);
      },
      (error) => {
        handleError(error, "Failed to fetch transactions");
        setLoading(false);
      }
    );

    const categoriesQuery = query(collection(db, "categories"), where("userId", "==", user.uid));
    const unsubCategories = onSnapshot(categoriesQuery, 
      (snapshot) => {
        const categoriesData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Category));
        setCategories(categoriesData);
      },
      (error) => handleError(error, "Failed to fetch categories")
    );
    
    const recurringQuery = query(collection(db, "recurringExpenses"), where("userId", "==", user.uid));
    const unsubRecurring = onSnapshot(recurringQuery, 
      (snapshot) => {
        const recurringData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as RecurringExpense));
        setRecurringExpenses(recurringData);
      },
      (error) => handleError(error, "Failed to fetch recurring expenses")
    );

    return () => {
      unsubTransactions();
      unsubCategories();
      unsubRecurring();
    };
  }, [user, handleError]);

  // --- Transactions ---
  const addTransaction = async (transaction: Omit<Transaction, 'id' | 'userId'>) => {
    if (!user) return;
    try {
      await addDoc(collection(db, "transactions"), { ...transaction, userId: user.uid });
      toast({ title: "Transaction Added" });
    } catch (error) {
      handleError(error, "Could not add transaction");
    }
  };

  const deleteTransaction = async (id: string) => {
    try {
      await deleteDoc(doc(db, "transactions", id));
      toast({ title: "Transaction Deleted" });
    } catch (error) {
      handleError(error, "Could not delete transaction");
    }
  };

  // --- Categories ---
  const addCategory = async (category: Omit<Category, 'id'| 'userId'>) => {
    if (!user) return;
    try {
      await addDoc(collection(db, "categories"), { ...category, userId: user.uid });
      toast({ title: "Category Added" });
    } catch (error)
    {
      handleError(error, "Could not add category");
    }
  };

  const updateCategory = async (updatedCategory: Omit<Category, 'id' | 'userId'> & { id: string }) => {
    if (!user) return;
    try {
      const { id, ...data } = updatedCategory;
      await updateDoc(doc(db, "categories", id), data);
      toast({ title: "Category Updated" });
    } catch (error) {
      handleError(error, "Could not update category");
    }
  };

  const deleteCategory = async (id: string) => {
    try {
      await deleteDoc(doc(db, "categories", id));
      toast({ title: "Category Deleted" });
    } catch (error) {
      handleError(error, "Could not delete category");
    }
  };

  // --- Recurring Expenses ---
  const addRecurringExpense = async (expense: Omit<RecurringExpense, 'id' | 'userId'>) => {
    if (!user) return;
    try {
      await addDoc(collection(db, "recurringExpenses"), { ...expense, userId: user.uid });
      toast({ title: "Recurring Expense Added" });
    } catch (error) {
      handleError(error, "Could not add recurring expense");
    }
  };

  const deleteRecurringExpense = async (id: string) => {
    try {
      await deleteDoc(doc(db, "recurringExpenses", id));
      toast({ title: "Recurring Expense Deleted" });
    } catch (error) {
      handleError(error, "Could not delete recurring expense");
    }
  };

  const contextValue = {
    transactions,
    categories,
    recurringExpenses,
    loading,
    addTransaction,
    deleteTransaction,
    addCategory,
    updateCategory,
    deleteCategory,
    addRecurringExpense,
    deleteRecurringExpense,
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};
