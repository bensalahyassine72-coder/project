import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import {
    LogOut,
    User,
    Shield,
    ChevronDown,
    LifeBuoy,
    Bell,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
    Avatar,
    AvatarFallback,
} from "@/components/ui/avatar";

import { Badge } from "@/components/ui/badge";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const roleLabels = {
    admin: "Administrateur",
    chef: "Chef de département",
    employee: "Employé",
};

const roleStyles = {
    admin: "bg-red-100 text-red-700 border-red-200",
    chef: "bg-sky-100 text-sky-700 border-sky-200",
    employee: "bg-emerald-100 text-emerald-700 border-emerald-200",
};

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    async function handleLogout() {
        await logout();
        navigate("/login");
    }

    const roleStyle =
        roleStyles[user?.role] ?? roleStyles.employee;

    return (
<header className="sticky top-0 z-50 flex h-20 items-center justify-between border-b border-white/20 bg-white/60 px-8 shadow-lg backdrop-blur-2xl supports-[backdrop-filter]:bg-white/50">
            {/* Left */}

            <div className="flex items-center gap-4">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-blue-600 text-white shadow-lg">

                    <LifeBuoy className="h-7 w-7" />

                </div>

                <div>

                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                        Service d'Assistance Informatique
                    </h1>

                    <p className="text-sm text-slate-500">
                        Plateforme de gestion des demandes de support
                    </p>

                </div>

            </div>

            {/* Right */}

            <div className="flex items-center gap-4">

                

                <DropdownMenu>

                    <DropdownMenuTrigger asChild>

                        <Button
                            variant="ghost"
                            className="h-auto rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm hover:bg-slate-50"
                        >

                            <div className="flex items-center gap-3">

                                <Avatar className="h-11 w-11">

                                    <AvatarFallback className="bg-gradient-to-br from-indigo-600 via-violet-600 to-blue-600 text-base font-bold text-white">

                                        {user?.name?.charAt(0).toUpperCase()}

                                    </AvatarFallback>

                                </Avatar>

                                <div className="hidden text-left lg:block">

                                    <p className="font-semibold text-slate-900">
                                        {user?.name}
                                    </p>

                                    <Badge
                                        variant="outline"
                                        className={`mt-1 gap-1 ${roleStyle}`}
                                    >

                                        <Shield className="h-3 w-3" />

                                        {roleLabels[user?.role]}

                                    </Badge>

                                </div>

                                <ChevronDown className="h-4 w-4 text-slate-500" />

                            </div>

                        </Button>

                    </DropdownMenuTrigger>

                    <DropdownMenuContent
                        align="end"
                        className="w-72 rounded-2xl border border-slate-200 shadow-xl"
                    >

                        <DropdownMenuLabel>

                            <div className="flex items-center gap-3 py-2">

                                <Avatar className="h-12 w-12">

                                    <AvatarFallback className="bg-gradient-to-br from-indigo-600 via-violet-600 to-blue-600 font-bold text-white">

                                        {user?.name?.charAt(0).toUpperCase()}

                                    </AvatarFallback>

                                </Avatar>

                                <div>

                                    <p className="font-semibold text-slate-900">
                                        {user?.name}
                                    </p>

                                    <p className="text-sm text-slate-500">
                                        {user?.email}
                                    </p>

                                    <Badge
                                        variant="outline"
                                        className={`mt-2 ${roleStyle}`}
                                    >
                                        {roleLabels[user?.role]}
                                    </Badge>

                                </div>

                            </div>

                        </DropdownMenuLabel>

                        <DropdownMenuSeparator />

                        <DropdownMenuItem
                            onClick={() => navigate("/profile")}
                            className="cursor-pointer rounded-lg py-3 focus:bg-indigo-50"
                        >

                            <User className="mr-2 h-4 w-4 text-indigo-600" />

                            Mon profil

                        </DropdownMenuItem>

                        <DropdownMenuSeparator />

                        <DropdownMenuItem
                            onClick={handleLogout}
                            className="cursor-pointer rounded-lg py-3 text-red-600 focus:bg-red-50 focus:text-red-600"
                        >

                            <LogOut className="mr-2 h-4 w-4" />

                            Déconnexion

                        </DropdownMenuItem>

                    </DropdownMenuContent>

                </DropdownMenu>

            </div>

        </header>
    );
}