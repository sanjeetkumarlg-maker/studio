
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Tv, Wrench, FilePlus, Search } from "lucide-react";
import LogoutButton from "./LogoutButton";

export default function AdminDashboardPage() {

  return (
    <div className="flex flex-col min-h-screen" style={{ backgroundColor: 'hsl(215, 79%, 51%)' }}>
      <header className="flex items-center justify-between p-6 bg-primary text-primary-foreground">
        <div className="flex items-center">
            <div className="flex items-center justify-center bg-white rounded-full h-16 w-16 mr-4">
                <div className="relative">
                    <Wrench className="h-6 w-6 text-red-500 absolute -top-2.5 -left-1 transform -rotate-45" />
                    <Tv className="h-8 w-8 text-gray-800" />
                </div>
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white">
                SVC DATA INFO
              </h1>
              <p className="text-lg font-semibold text-white">
                HELPING HAND SANJEET SINGH
              </p>
            </div>
        </div>
        <div className="flex items-center gap-4">
            <LogoutButton />
        </div>
      </header>
      <main className="flex-grow flex flex-col items-center justify-center p-4 relative">
        <div className="absolute inset-0 z-0">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full opacity-10 blur-3xl"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-400 rounded-full opacity-10 blur-3xl"></div>
        </div>
        <div className="relative z-10 flex gap-8">
             <Link href="/admin/entry" passHref>
                <Button className="h-16 px-12 text-2xl font-bold border-2 border-pink-400 rounded-full text-white bg-transparent hover:bg-pink-400 hover:text-white transition-all duration-300">
                    <FilePlus className="mr-3 h-8 w-8"/>
                    ENTRY
                </Button>
            </Link>
            <Link href="/admin/search" passHref>
                <Button className="h-16 px-12 text-2xl font-bold border-2 border-pink-400 rounded-full text-white bg-transparent hover:bg-pink-400 hover:text-white transition-all duration-300">
                    <Search className="mr-3 h-8 w-8"/>
                    SEARCH
                </Button>
            </Link>
        </div>
      </main>
    </div>
  );
}
