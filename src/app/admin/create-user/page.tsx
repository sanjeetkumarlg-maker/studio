'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Users, ArrowLeft } from "lucide-react";
import { createUser } from "@/ai/flows/auth-flow";
import Link from "next/link";
import { useState } from "react";

export default function CreateUserPage() {
    const [newUsername, setNewUsername] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [message, setMessage] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);

    const handleCreateUser = async () => {
        setMessage('');
        setIsSuccess(false);
        if (!newUsername || !newPassword) {
            setMessage('Please enter a username and password.');
            return;
        }
        try {
            const result = await createUser({ username: newUsername, password: newPassword });
            setMessage(result.message || (result.success ? 'User created successfully!' : 'Failed to create user.'));
            setIsSuccess(result.success);
            if (result.success) {
                setNewUsername('');
                setNewPassword('');
            }
        } catch (e) {
            setMessage('An error occurred while creating the user.');
            setIsSuccess(false);
        }
    }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="flex items-center justify-start p-6 bg-primary text-primary-foreground">
        <Button asChild variant="ghost" className="mr-4">
            <Link href="/admin">
                <ArrowLeft />
            </Link>
        </Button>
        <h1 className="text-2xl font-bold">Admin Panel</h1>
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
            {message && (
              <p className={`text-center text-sm ${isSuccess ? 'text-green-600' : 'text-red-500'}`}>
                {message}
              </p>
            )}
            <div className="grid gap-2">
              <Label htmlFor="new-username">Username</Label>
              <Input id="new-username" placeholder="Enter new username" value={newUsername} onChange={(e) => setNewUsername(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="new-password">Password</Label>
              <Input id="new-password" type="password" placeholder="Enter new password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
            </div>
            <Button className="w-full mt-4" onClick={handleCreateUser}>Create User</Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
