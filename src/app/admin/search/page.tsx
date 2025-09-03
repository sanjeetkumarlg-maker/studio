
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeft, Search } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { searchTVData } from "@/ai/flows/tv-data-flow";
import type { TVData } from "@/ai/schemas/tv-data";

export default function SearchPage() {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<TVData[]>([]);
    const [searched, setSearched] = useState(false);

    const handleSearch = async () => {
        const response = await searchTVData({ query });
        setResults(response.results);
        setSearched(true);
    };

    useEffect(() => {
        // Fetch all data on initial load
        handleSearch();
    }, []);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="flex items-center justify-start p-6 bg-primary text-primary-foreground">
        <Button asChild variant="ghost" className="mr-4">
            <Link href="/admin">
                <ArrowLeft />
            </Link>
        </Button>
        <h1 className="text-2xl font-bold">Search Data</h1>
      </header>
      <main className="flex-grow flex flex-col items-center p-4">
        <Card className="w-full max-w-4xl shadow-lg">
            <CardHeader>
                <CardTitle>Search TV Data</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex w-full items-center space-x-2 mb-4">
                    <Input 
                        type="text" 
                        placeholder="Search by Company, Model, Serial, PCB No., or Code"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    />
                    <Button onClick={handleSearch}>
                        <Search className="mr-2 h-4 w-4" /> Search
                    </Button>
                </div>
                <div className="mt-4">
                    {searched && results.length === 0 ? (
                        <p>No results found.</p>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Company Name</TableHead>
                                    <TableHead>TV Model</TableHead>
                                    <TableHead>TV Serial</TableHead>
                                    <TableHead>PCB No.</TableHead>
                                    <TableHead>Code</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {results.map((item) => (
                                    <TableRow key={item.id}>
                                        <TableCell>{item.companyName}</TableCell>
                                        <TableCell>{item.tvModel}</TableCell>
                                        <TableCell>{item.tvSerial}</TableCell>
                                        <TableCell>{item.pcbNo}</TableCell>
                                        <TableCell>{item.code}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </div>
            </CardContent>
        </Card>
      </main>
    </div>
  );
}
