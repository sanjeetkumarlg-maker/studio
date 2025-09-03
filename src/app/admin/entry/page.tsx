
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, PlusCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { addTVData } from "@/ai/flows/tv-data-flow";

export default function EntryPage() {
    const [companyName, setCompanyName] = useState('');
    const [tvModel, setTvModel] = useState('');
    const [tvSerial, setTvSerial] = useState('');
    const [pcbNo, setPcbNo] = useState('');
    const [code, setCode] = useState('');
    const [message, setMessage] = useState('');

    const handleAddEntry = async () => {
        setMessage('');
        if (!companyName || !tvModel || !tvSerial || !pcbNo || !code) {
            setMessage('Please enter all TV details.');
            return;
        }
        try {
            const result = await addTVData({ companyName, tvModel, tvSerial, pcbNo, code });
            if (result.success) {
                setMessage(result.message || 'Entry added successfully!');
                setCompanyName('');
                setTvModel('');
                setTvSerial('');
                setPcbNo('');
                setCode('');
            } else {
                setMessage(result.message || 'Failed to add entry.');
            }
        } catch (e) {
            setMessage('An error occurred while adding the entry.');
        }
    };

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
        <Card className="w-full max-w-md shadow-lg">
            <CardHeader>
                <div className="flex items-center justify-center mb-2">
                    <PlusCircle className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-center">Add TV Data</CardTitle>
            </CardHeader>
            <CardContent>
                {message && <p className="text-center text-sm mb-4">{message}</p>}
                <div className="grid gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="company-name">Company Name</Label>
                        <Input 
                            id="company-name" 
                            placeholder="Enter TV company name" 
                            value={companyName}
                            onChange={(e) => setCompanyName(e.target.value)}
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="tv-model">TV Model</Label>
                        <Input 
                            id="tv-model" 
                            placeholder="Enter TV model" 
                            value={tvModel}
                            onChange={(e) => setTvModel(e.target.value)}
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="tv-serial">TV Serial</Label>
                        <Input 
                            id="tv-serial" 
                            placeholder="Enter TV serial" 
                            value={tvSerial}
                            onChange={(e) => setTvSerial(e.target.value)}
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="pcb-no">PCB No.</Label>
                        <Input 
                            id="pcb-no" 
                            placeholder="Enter PCB number" 
                            value={pcbNo}
                            onChange={(e) => setPcbNo(e.target.value)}
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="code">Code</Label>
                        <Input 
                            id="code" 
                            placeholder="Enter code" 
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                        />
                    </div>
                    <Button className="w-full" onClick={handleAddEntry}>
                        Add Entry
                    </Button>
                </div>
            </CardContent>
        </Card>
      </main>
    </div>
  );
}
