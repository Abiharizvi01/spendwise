"use client"

import { useState, useEffect, useContext } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, Edit, Trash2 } from "lucide-react";
import type { Category } from "@/lib/types";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AppContext } from "@/context/app-context";
import { Skeleton } from "@/components/ui/skeleton";


export default function CategoriesPage() {
  const { categories, addCategory, updateCategory, deleteCategory, transactions, loading } = useContext(AppContext);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const [name, setName] = useState("");
  const [budget, setBudget] = useState("");
  const [tags, setTags] = useState("");

  const openAddDialog = () => {
    setEditingCategory(null);
    setName("");
    setBudget("");
    setTags("");
    setIsFormOpen(true);
  }

  const openEditDialog = (category: Category) => {
    setEditingCategory(category);
    setName(category.name);
    setBudget(category.budget.toString());
    setTags(category.tags.join(', '));
    setIsFormOpen(true);
  }

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !budget) return;

    if (editingCategory) {
      const categoryData = {
          id: editingCategory.id,
          name,
          budget: parseFloat(budget),
          tags: tags.split(',').map(t => t.trim()).filter(t => t),
      };
      await updateCategory(categoryData);
    } else {
       const categoryData = {
          name,
          budget: parseFloat(budget),
          tags: tags.split(',').map(t => t.trim()).filter(t => t),
      };
      await addCategory(categoryData);
    }
    
    setIsFormOpen(false);
  }

  const handleDeleteCategory = async (id: string) => {
    await deleteCategory(id);
  }

  const getSpentForCategory = (categoryName: string) => {
    return transactions
      .filter(t => t.category === categoryName)
      .reduce((sum, t) => sum + t.amount, 0);
  }


  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold font-headline">Category Management</h1>
        <Button onClick={openAddDialog}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Category
        </Button>
      </div>
      
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent>
          <form onSubmit={handleFormSubmit}>
            <DialogHeader>
              <DialogTitle className="font-headline">{editingCategory ? 'Edit Category' : 'Add New Category'}</DialogTitle>
              <DialogDescription>
                {editingCategory ? 'Update the details for your category.' : 'Create a new category to track your spending.'}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Food" required />
              </div>
              <div className="space-y-2">
                  <Label htmlFor="budget">Budget ($)</Label>
                  <Input id="budget" type="number" value={budget} onChange={e => setBudget(e.target.value)} placeholder="e.g. 500" required />
              </div>
              <div className="space-y-2">
                  <Label htmlFor="tags">Tags (comma-separated)</Label>
                  <Input id="tags" value={tags} onChange={e => setTags(e.target.value)} placeholder="e.g. groceries, dining out" />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => setIsFormOpen(false)}>Cancel</Button>
              <Button type="submit">{editingCategory ? 'Save Changes' : 'Add Category'}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>


      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {loading ? (
            Array.from({ length: 3 }).map((_, i) => (
                <Card key={i}>
                    <CardHeader>
                        <Skeleton className="h-6 w-32" />
                        <Skeleton className="h-4 w-24" />
                    </CardHeader>
                    <CardContent>
                        <Skeleton className="h-4 w-full mb-2" />
                        <Skeleton className="h-8 w-full" />
                    </CardContent>
                </Card>
            ))
        ) : categories.map((category) => {
            const spent = getSpentForCategory(category.name);
            const progress = category.budget > 0 ? (spent / category.budget) * 100 : 0;
            return (
              <Card key={category.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                      <div>
                          <CardTitle className="font-headline text-xl">{category.name}</CardTitle>
                          <CardDescription>Budget: ${category.budget.toFixed(2)}</CardDescription>
                      </div>
                      <div className="flex items-center -mr-2">
                        <Button variant="ghost" size="icon" aria-label={`Edit ${category.name} category`} onClick={() => openEditDialog(category)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" aria-label={`Delete ${category.name} category`} onClick={() => handleDeleteCategory(category.id)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                      <div className="flex justify-between text-sm text-muted-foreground mb-1">
                          <span>Spent</span>
                          <span>${spent.toFixed(2)}</span>
                      </div>
                      <Progress value={progress} aria-label={`${progress.toFixed(0)}% of budget spent`} />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.tags.map((tag) => (
                      <Badge key={tag} variant="outline">{tag}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
        })}
      </div>
    </div>
  );
}
