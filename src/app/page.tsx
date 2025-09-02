
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 md:p-8 font-body">
      <div className="w-full max-w-6xl mx-auto">
        <header className="text-center mb-8 md:mb-12">
          <div className="flex justify-center mb-4">
            <svg width="100" height="100" viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M136.25 75C136.25 108.579 108.579 136.25 75 136.25C41.4213 136.25 13.75 108.579 13.75 75C13.75 41.4213 41.4213 13.75 75 13.75C108.579 13.75 13.75 41.4213 13.75 75" stroke="#483D8B" strokeWidth="12"/> <path d="M75 13.75C41.4213 13.75 13.75 41.4213 13.75 75C13.75 108.579 41.4213 136.25 75 136.25C108.579 136.25 136.25 108.579 136.25 75C136.25 41.4213 108.579 13.75 75 13.75" stroke="#483D8B" strokeWidth="12"/> <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" fontFamily="Arial" fontSize="40" fill="#483D8B" fontWeight="bold">FAST</text> </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-primary">
            SVC DATA INFO
          </h1>
          <p className="text-xl font-semibold text-muted-foreground mt-2">
            HELPING HAND SANJEET SINGH
          </p>
          <p className="text-muted-foreground mt-2 text-lg">
            Your one-stop solution for TV repair information.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <div className="flex flex-col justify-center">
            <Card className="shadow-lg rounded-xl">
              <CardHeader>
                <CardTitle className="text-2xl text-center font-semibold text-foreground">
                  Our Goal
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg text-muted-foreground text-center">
                  Our goal is to provide comprehensive and accessible information for TV repair, and other essential specifications to empower technicians and enthusiasts alike.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="flex items-center justify-center">
            <Image
              src="https://picsum.photos/seed/technician/800/600"
              alt="Technician repairing a TV"
              width={800}
              height={600}
              data-ai-hint="tv repair"
              className="rounded-xl shadow-2xl"
            />
          </div>
        </div>

        <div className="flex justify-center mt-8 md:mt-12">
          <Button size="lg">
            Next
            <ArrowRight className="ml-2" />
          </Button>
        </div>
      </div>
    </main>
  );
}
