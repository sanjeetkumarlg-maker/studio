
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Tv } from "lucide-react";
import NetworkStatus from "@/components/network-status";

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 font-body">
      <div className="w-full max-w-2xl">
        <header className="text-center mb-6">
          <p className="text-sm font-semibold text-primary/80 tracking-widest uppercase">
            SVC DATA INFO HELPING HAND
          </p>
          <h1 className="text-2xl font-bold text-foreground mt-1">
            SANJEET SINGH
          </h1>
        </header>

        <Card className="w-full shadow-2xl rounded-2xl overflow-hidden">
          <CardHeader className="text-center bg-card/50 pt-8">
            <div className="flex justify-center items-center gap-3 mb-2">
              <Tv className="h-10 w-10 text-primary" />
              <CardTitle className="text-4xl font-extrabold text-primary">RepairTV</CardTitle>
            </div>
            <CardDescription className="text-muted-foreground pt-1">
              All your service data information in one place.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-foreground">SVC Data Info</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center justify-between p-4 border rounded-lg bg-background shadow-sm">
                <Label htmlFor="panel-check" className="text-lg font-medium text-foreground">Panel Check</Label>
                <Switch id="panel-check" className="data-[state=checked]:bg-accent" />
              </div>
              <div className="flex items-center justify-between p-4 border rounded-lg bg-background shadow-sm">
                <Label htmlFor="mainboard-check" className="text-lg font-medium text-foreground">Mainboard Check</Label>
                <Switch id="mainboard-check" defaultChecked className="data-[state=checked]:bg-accent"/>
              </div>
              <div className="flex items-center justify-between p-4 border rounded-lg bg-background shadow-sm">
                <Label htmlFor="power-supply-check" className="text-lg font-medium text-foreground">Power Supply Check</Label>
                <Switch id="power-supply-check" className="data-[state=checked]:bg-accent"/>
              </div>
              <div className="flex items-center justify-between p-4 border rounded-lg bg-background shadow-sm">
                <Label htmlFor="t-con-check" className="text-lg font-medium text-foreground">T-Con Board Check</Label>
                <Switch id="t-con-check" defaultChecked className="data-[state=checked]:bg-accent"/>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-center items-center p-4 bg-muted/30 border-t">
            <NetworkStatus />
          </CardFooter>
        </Card>
      </div>
    </main>
  );
}
