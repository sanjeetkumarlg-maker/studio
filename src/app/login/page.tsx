
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tv, Wrench, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { login } from "@/ai/flows/auth-flow";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = async () => {
    setError('');
    try {
      const result = await login({ username, password });
      if (result.success) {
        router.push('/admin');
      } else {
        setError(result.message || 'Invalid username or password.');
      }
    } catch (e) {
      setError('An error occurred. Please try again.');
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="flex flex-col min-h-screen" style={{ backgroundColor: 'hsl(215, 79%, 51%)' }}>
      <header className="flex items-center justify-start p-6">
        <div className="flex items-center justify-center bg-white rounded-full h-20 w-20">
            <div className="relative">
                <Wrench className="h-8 w-8 text-red-500 absolute -top-3 -left-1 transform -rotate-45" />
                <Tv className="h-10 w-10 text-gray-800" />
            </div>
        </div>
        <div className="ml-4">
          <h1 className="text-5xl font-bold text-white">
            SVC DATA INFO
          </h1>
          <p className="text-xl font-semibold text-white mt-1">
            HELPING HAND SANJEET SINGH
          </p>
        </div>
      </header>
      <main className="flex-grow flex items-center justify-center">
        <Card className="w-full max-w-md shadow-2xl">
          <CardHeader className="bg-primary text-primary-foreground p-6 rounded-t-lg text-center">
            <div className="flex justify-center items-center mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8 text-white"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 0 2l-.15.08a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l-.22-.38a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1 0-2l.15.08a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path><circle cx="12" cy="12" r="3"></circle></svg>
            </div>
            <p className="text-lg">Welcome! Please sign in.</p>
          </CardHeader>
          <CardContent className="p-6 grid gap-4">
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            <div className="grid gap-2">
              <Label htmlFor="username">Username</Label>
              <Input id="username" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
            </div>
            <div className="grid gap-2 relative">
              <Label htmlFor="password">Password</Label>
              <Input 
                id="password" 
                type={showPassword ? 'text' : 'password'} 
                placeholder="Password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
              />
              <Button 
                variant="ghost" 
                size="icon" 
                className="absolute right-2 top-2/3 -translate-y-1/2 h-7 w-7 text-muted-foreground"
                onClick={togglePasswordVisibility}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="remember" />
              <Label htmlFor="remember">Remember me on this computer</Label>
            </div>
          </CardContent>
          <CardFooter className="p-6 pt-0">
            <Button className="w-full" style={{backgroundColor: 'hsl(142, 63%, 49%)', color: 'white'}} onClick={handleLogin}>
              SIGN IN
            </Button>
          </CardFooter>
        </Card>
      </main>
    </div>
  );
}
