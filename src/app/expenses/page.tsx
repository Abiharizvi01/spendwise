"use client";

import { useState, useContext } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { Transaction } from "@/lib/types";
import { Trash2 } from "lucide-react";
import { AppContext } from "@/context/app-context";
import { Skeleton } from "@/components/ui/skeleton";


export default function ExpensesPage() {
  const { transactions, addTransaction, deleteTransaction, loading } = useContext(AppContext);
  
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState("");

  const handleAddExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !amount || !category) return;
    
    const newTransaction: Omit<Transaction, 'id'> = {
      date: new Date().toISOString(),
      description,
      amount: parseFloat(amount),
      category,
      tags: tags.split(',').map(tag => tag.trim()).filter(tag => tag),
    };
    
    await addTransaction(newTransaction);
    
    // Reset form
    setDescription("");
    setAmount("");
    setCategory("");
    setTags("");
  };

  const handleDeleteExpense = async (id: string) => {
    await deleteTransaction(id);
  }

  return (
    <div className="grid gap-8 md:grid-cols-3 lg:grid-cols-5">
      <div className="md:col-span-1 lg:col-span-2">
        <Card>
          <form onSubmit={handleAddExpense}>
            <CardHeader>
              <CardTitle className="font-headline">Log Expense</CardTitle>
              <CardDescription>Add a new transaction to your records.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Input id="description" placeholder="e.g. Coffee" value={description} onChange={(e) => setDescription(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="amount">Amount ($)</Label>
                <Input id="amount" type="number" step="0.01" placeholder="e.g. 5.50" value={amount} onChange={(e) => setAmount(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Input id="category" placeholder="e.g. Food" value={category} onChange={(e) => setCategory(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tags">Tags</Label>
                <Input id="tags" placeholder="e.g. coffee, social (comma separated)" value={tags} onChange={(e) => setTags(e.target.value)} />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full">Add Expense</Button>
            </CardFooter>
          </form>
        </Card>
      </div>
      <div className="md:col-span-2 lg:col-span-3">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Transaction History</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Description</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <TableRow key={i}>
                      <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-16" /></TableCell>
                      <TableCell className="text-right"><Skeleton className="h-5 w-12 ml-auto" /></TableCell>
                      <TableCell className="text-right"><Skeleton className="h-8 w-8 ml-auto" /></TableCell>
                    </TableRow>
                  ))
                ) : transactions.map((t) => (
                  <TableRow key={t.id}>
                    <TableCell>
                      <div className="font-medium">{t.description}</div>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {t.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                      </div>
                    </TableCell>
                    <TableCell>{t.category}</TableCell>
                    <TableCell className="text-right">${t.amount.toFixed(2)}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" onClick={() => handleDeleteExpense(t.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
