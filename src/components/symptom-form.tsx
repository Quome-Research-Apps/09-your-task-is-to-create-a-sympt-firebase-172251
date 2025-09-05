"use client";

import { useState } from "react";
import { Loader2, Copy, Check } from "lucide-react";

import { generateSymptomSummary } from "@/ai/flows/generate-symptom-summary";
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
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";

export function SymptomForm() {
  const [symptom, setSymptom] = useState("");
  const [severity, setSeverity] = useState([5]);
  const [summary, setSummary] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [justCopied, setJustCopied] = useState(false);

  const handleGenerate = async () => {
    if (!symptom.trim()) {
      setError("Please enter a symptom to generate a summary.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setSummary("");

    try {
      const result = await generateSymptomSummary({
        symptom,
        severity: severity[0],
      });
      setSummary(result.summary);
    } catch (e) {
      setError("An unexpected error occurred. Please try again.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (!summary || !navigator.clipboard) return;
    navigator.clipboard.writeText(summary).then(() => {
      setJustCopied(true);
      setTimeout(() => setJustCopied(false), 2000);
    });
  };

  return (
    <div className="space-y-8">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline">Log Your Symptom</CardTitle>
          <CardDescription>
            Describe your symptom and rate its severity on a scale of 1 to 10.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8 pt-2">
          <div className="space-y-2">
            <Label htmlFor="symptom">Symptom</Label>
            <Input
              id="symptom"
              placeholder="e.g., Sharp headache behind eyes"
              value={symptom}
              onChange={(e) => setSymptom(e.target.value)}
              disabled={isLoading}
              aria-required="true"
            />
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-baseline">
              <Label htmlFor="severity">Severity</Label>
              <span className="text-sm text-muted-foreground">
                Current value:{" "}
                <span className="font-bold text-lg text-primary">{severity[0]}</span>
              </span>
            </div>
            <Slider
              id="severity"
              min={1}
              max={10}
              step={1}
              value={severity}
              onValueChange={setSeverity}
              disabled={isLoading}
              aria-label={`Severity slider, current value ${severity[0]}`}
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Least Severe</span>
              <span>Most Severe</span>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex-col items-stretch gap-4">
          <Button
            className="w-full"
            onClick={handleGenerate}
            disabled={isLoading || !symptom.trim()}
          >
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isLoading ? "Generating..." : "Generate Summary"}
          </Button>
          {error && (
            <p className="text-sm text-destructive text-center">{error}</p>
          )}
        </CardFooter>
      </Card>

      {summary && (
        <Card className="animate-in fade-in-50 shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline">Your Symptom Summary</CardTitle>
            <CardDescription>
              This summary is ready to be shared with a healthcare provider.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              readOnly
              value={summary}
              rows={4}
              className="resize-none bg-muted/50"
              aria-label="Generated symptom summary"
            />
          </CardContent>
          <CardFooter className="justify-end">
            <Button
              variant="secondary"
              className="w-full sm:w-auto"
              onClick={handleCopy}
            >
              {justCopied ? (
                <Check className="mr-2 h-4 w-4" />
              ) : (
                <Copy className="mr-2 h-4 w-4" />
              )}
              {justCopied ? "Copied!" : "Copy to Clipboard"}
            </Button>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
