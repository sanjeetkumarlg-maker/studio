
'use client';

import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function EntryPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="flex items-center justify-start p-6 bg-primary text-primary-foreground">
        <Button asChild variant="ghost" className="mr-4">
            <Link href="/admin">
                <ArrowLeft />
            </Link>
        </Button>
        <h1 className="text-2xl font-bold">Data Entry</h1>
      </header>
      <main className="flex-grow flex items-center justify-center p-4">
        <h2 className="text-3xl font-bold">Entry Page</h2>
      </main>
    </div>
  );
}
