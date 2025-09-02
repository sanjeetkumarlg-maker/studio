
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Users } from "lucide-react";

export default function AdminPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="flex items-center justify-between p-6 bg-primary text-primary-foreground">
        <h1 className="text-2xl font-bold">Admin Panel</h1>
        <Button variant="ghost">Logout</Button>
      </header>
      <main className="flex-grow flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-lg">
          <CardHeader>
            <div className="flex items-center justify-center mb-2">
                <Users className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-center">Create New User</CardTitle>
            <CardDescription className="text-center">
              Add a new user to the system.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="new-username">Username</Label>
              <Input id="new-username" placeholder="Enter new username" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="new-password">Password</Label>
              <Input id="new-password" type="password" placeholder="Enter new password" />
            </div>
            <Button className="w-full mt-4">Create User</Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
