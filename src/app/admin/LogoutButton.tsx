
'use client';

import { Button } from "@/components/ui/button";
import { logout } from "@/ai/flows/auth-flow";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export default function LogoutButton() {
    const router = useRouter();

    const handleLogout = async () => {
        await logout();
        router.push('/login');
    };

    return (
        <Button variant="ghost" className="text-white hover:bg-primary-dark" onClick={handleLogout}>
            <LogOut className="mr-2 h-5 w-5" />
            Logout
        </Button>
    )
}
