"use client";

import { useState, useContext } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Loader2, Sparkles } from "lucide-react";
import { spendingRecommendations } from "@/ai/flows/spending-recommendations";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { AppContext } from "@/context/app-context";


export default function RecommendationsPage() {
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();
  const { transactions } = useContext(AppContext);

  const getRecommendations = async () => {
    setLoading(true);
    setError(null);
    setRecommendations(null);

    if (transactions.length === 0) {
        setError("You don't have any spending data yet. Add some expenses to get recommendations.");
        setLoading(false);
        return;
    }

    const spendingDataForAI = JSON.stringify(
      transactions.map(({ description, category, amount, tags }) => ({
        description,
        category,
        amount,
        tags,
      }))
    );
    
    try {
      const result = await spendingRecommendations({ spendingData: spendingDataForAI });
      setRecommendations(result.recommendations);
      toast({
        title: "Success!",
        description: "Your personalized recommendations are ready."
      })
    } catch (e) {
      console.error(e);
      setError("Failed to get recommendations. The AI model might be busy. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center text-center space-y-8 mt-8">
      <Sparkles className="h-16 w-16 text-primary" />
      <h1 className="text-4xl font-bold font-headline">Smart Recommendations</h1>
      <p className="max-w-2xl text-muted-foreground">
        Let our AI analyze your spending habits and provide personalized tips to help you save money. We'll look at your transaction history and tags to find opportunities for you to cut back.
      </p>
      
      <div>
        <Button onClick={getRecommendations} disabled={loading} size="lg">
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Get My Recommendations
            </>
          )}
        </Button>
      </div>

      {error && (
        <Alert variant="destructive" className="max-w-2xl text-left">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {recommendations && (
        <Card className="max-w-4xl w-full text-left animate-in fade-in-50 duration-500">
          <CardHeader>
            <CardTitle className="font-headline">Your Personalized Plan</CardTitle>
            <CardDescription>Here are some suggestions based on your recent spending.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap font-body leading-relaxed">
              {recommendations}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
