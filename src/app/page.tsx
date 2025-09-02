
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 md:p-8 font-body">
      <div className="w-full max-w-6xl mx-auto">
        <header className="text-center mb-8 md:mb-12">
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
                  Available SVC Data
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4 text-lg">
                  <li className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                    <CheckCircle2 className="h-6 w-6 text-accent" />
                    <span>Panel Data</span>
                  </li>
                  <li className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                    <CheckCircle2 className="h-6 w-6 text-accent" />
                    <span>Mainboard Schematics</span>
                  </li>
                  <li className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                    <CheckCircle2 className="h-6 w-6 text-accent" />
                    <span>Power Supply Specs</span>
                  </li>
                  <li className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                    <CheckCircle2 className="h-6 w-6 text-accent" />
                    <span>T-Con Board Information</span>
                  </li>
                   <li className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                    <CheckCircle2 className="h-6 w-6 text-accent" />
                    <span>Backlight Information</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="flex items-center justify-center">
            <Image
              src="https://picsum.photos/seed/repair/800/600"
              alt="Technician repairing a TV"
              width={800}
              height={600}
              data-ai-hint="tv repair"
              className="rounded-xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
