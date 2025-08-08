
"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Repeat, PlusCircle, Trash2 } from "lucide-react";
import { useState, useContext, useRef } from "react";
import type { RecurringExpense } from "@/lib/types";
import { AppContext } from "@/context/app-context";
import { Skeleton } from "@/components/ui/skeleton";


export default function RecurringPage() {
  const { recurringExpenses, addRecurringExpense, deleteRecurringExpense, loading } = useContext(AppContext);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleAddExpense = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name') as string;
    const amount = parseFloat(formData.get('amount') as string);
    const frequency = formData.get('frequency') as RecurringExpense['frequency'];
    const startDate = formData.get('start-date') as string;
    const category = 'Recurring'; // Example category

    if (name && amount && frequency && startDate) {
        const newExpense: Omit<RecurringExpense, 'id' | 'userId'> = {
          name,
          amount,
          frequency,
          startDate,
          category,
        }
        await addRecurringExpense(newExpense);
        setIsDialogOpen(false);
        formRef.current?.reset();
    }
  }

  const handleDelete = async (id: string) => {
    await deleteRecurringExpense(id);
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold font-headline">Recurring Expenses</h1>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Recurring Expense
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <form ref={formRef} onSubmit={handleAddExpense}>
                <DialogHeader>
                <DialogTitle className="font-headline">New Recurring Expense</DialogTitle>
                <DialogDescription>
                    Set up an expense that occurs on a regular basis.
                </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="name" className="text-right">Name</Label>
                    <Input id="name" name="name" placeholder="e.g. Netflix" className="col-span-3" required />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="amount" className="text-right">Amount</Label>
                    <Input id="amount" name="amount" type="number" placeholder="15.99" className="col-span-3" required />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="frequency" className="text-right">Frequency</Label>
                    <Select name="frequency" required>
                    <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="monthly">Monthly</SelectItem>
                        <SelectItem value="yearly">Yearly</SelectItem>
                    </SelectContent>
                    </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="start-date" className="text-right">Start Date</Label>
                    <Input id="start-date" name="start-date" type="date" className="col-span-3" defaultValue={new Date().toISOString().substring(0, 10)} required />
                </div>
                </div>
                <DialogFooter>
                  <Button type="button" variant="ghost" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                  <Button type="submit">Save Expense</Button>
                </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {loading ? (
           Array.from({ length: 3 }).map((_, i) => (
                <Card key={i}>
                    <CardHeader>
                        <Skeleton className="h-6 w-32" />
                    </CardHeader>
                    <CardContent>
                        <Skeleton className="h-8 w-24 mb-2" />
                        <Skeleton className="h-4 w-20" />
                    </CardContent>
                </Card>
            ))
        ) : recurringExpenses.map((expense) => (
          <Card key={expense.id} className="group">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-medium">{expense.name}</CardTitle>
              <div className="flex items-center">
                <Repeat className="h-5 w-5 text-muted-foreground" />
                <Button variant="ghost" size="icon" className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => handleDelete(expense.id)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">${expense.amount.toFixed(2)}</div>
              <p className="text-sm text-muted-foreground capitalize">
                Billed {expense.frequency}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
