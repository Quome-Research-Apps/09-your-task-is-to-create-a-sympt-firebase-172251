import { SymptomForm } from '@/components/symptom-form';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground font-headline tracking-tight sm:text-5xl">
            Symptom Snapshot
          </h1>
          <p className="mt-3 text-lg text-muted-foreground max-w-xl mx-auto">
            Quickly log a symptom and its severity to get a concise, AI-generated summary for your healthcare provider.
          </p>
        </header>
        <SymptomForm />
      </div>
    </main>
  );
}
