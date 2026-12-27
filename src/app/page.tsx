import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <main className={cn("mx-auto flex min-h-dvh max-w-2xl flex-col justify-center px-6 py-16")}>
      <h1 className="text-4xl font-semibold tracking-tight text-primary">NutriApp 2.0</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        An agricultural marketplace for Filipino smallholder farmers.
      </p>
      <p className="mt-6 text-sm text-muted-foreground">
        Development preview. Marketplace features are not available yet.
      </p>
    </main>
  );
}
