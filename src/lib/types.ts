export type Transaction = {
  id: string;
  userId: string;
  date: string;
  description: string;
  amount: number;
  category: string;
  tags: string[];
};

export type Category = {
  id: string;
  userId: string;
  name: string;
  tags: string[];
  budget: number;
};

export type RecurringExpense = {
  id:string;
  userId: string;
  name: string;
  amount: number;
  frequency: "daily" | "weekly" | "monthly" | "yearly";
  startDate: string;
  category: string;
};
