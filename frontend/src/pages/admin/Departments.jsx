import { useEffect, useState } from "react";
import {
    getDepartments,
    addDepartment,
    deleteDepartment,
} from "../../services/adminService";

import {
    Building2,
    Plus,
    Trash2,
    Users,
    UserCog,
    Layers,
    Shield
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";

export default function Departments() {
    const [departments, setDepartments] = useState([]);
    const [newDepartment, setNewDepartment] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        fetchDepartments();
    }, []);

    async function fetchDepartments() {
        try {
            const response = await getDepartments();
            setDepartments(response.data);
        } catch (err) {
            setError("Impossible de charger les départements.");
        }
    }

    async function handleSubmit(e) {
        e.preventDefault();

        if (!newDepartment.trim()) return;

        setLoading(true);
        setError("");
        setSuccess("");

        try {
            await addDepartment({
                name: newDepartment,
            });

            setNewDepartment("");
            setSuccess("Département ajouté avec succès.");

            fetchDepartments();
        } catch (err) {
            setError(
                err.response?.data?.message ??
                    "Erreur lors de l'ajout du département."
            );
        } finally {
            setLoading(false);
        }
    }

    async function handleDelete(id) {
        if (
            !window.confirm(
                "Êtes-vous sûr de vouloir supprimer ce département ?"
            )
        )
            return;

        try {
            await deleteDepartment(id);
            setSuccess("Département supprimé.");
            fetchDepartments();
        } catch (err) {
            setError(
                err.response?.data?.message ??
                    "Impossible de supprimer ce département."
            );
        }
    }

    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500 px-8 py-8 text-white shadow-lg">

                <div className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-16 left-1/3 h-40 w-40 rounded-full bg-cyan-300/20 blur-3xl" />

                <div className="relative flex flex-wrap items-center justify-between gap-6">

                    <div>
                        <div className="mb-3 inline-flex items-center rounded-full bg-white/15 px-4 py-1 text-sm backdrop-blur">

                        <Shield className="mr-2 h-4 w-4" />

                            Administration

                            </div>
                        <h1 className="mt-2 text-3xl font-bold tracking-tight">
                            Gestion des départements
                        </h1>
                        <p className="mt-2 max-w-xl text-sm text-blue-100/90">
                            Créez de nouveaux départements, attribuez des responsables
                            et gérez l'organisation de votre entreprise.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 rounded-xl bg-white/15 px-4 py-3 backdrop-blur-md">
                        <Layers className="h-5 w-5 text-white/80" />
                        <div className="leading-tight">
                            <p className="text-lg font-bold">{departments.length}</p>
                            <p className="text-[11px] text-blue-100/80">départements</p>
                        </div>
                    </div>

                </div>

            </div>

            {error && (
                <Alert variant="destructive" className="rounded-xl">
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}

            {success && (
                <Alert className="rounded-xl border-green-200 bg-green-50 text-green-700">
                    <AlertDescription>{success}</AlertDescription>
                </Alert>
            )}

            {/* Add Department */}
            <Card className="rounded-2xl border border-slate-200 shadow-sm">
                <CardContent className="p-6">

                    <div className="mb-4 flex items-center gap-2">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-blue-600 text-white">
                            <Plus className="h-4 w-4" />
                        </div>
                        <div>
                            <h2 className="text-sm font-semibold text-slate-800">
                                Ajouter un département
                            </h2>
                            <p className="text-xs text-slate-500">
                                Créez un nouveau département pour organiser votre entreprise.
                            </p>
                        </div>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="flex flex-col gap-3 sm:flex-row"
                    >
                        <div className="relative flex-1">
                            <Building2 className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                            <Input
                                className="h-11 rounded-xl border-slate-200 pl-10 text-sm focus-visible:border-indigo-500 focus-visible:ring-indigo-500/30"
                                placeholder="Ex: Informatique, Ressources Humaines..."
                                value={newDepartment}
                                onChange={(e) => setNewDepartment(e.target.value)}
                            />
                        </div>

                        <Button
                            type="submit"
                            disabled={loading}
                            className="h-11 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-6 text-sm shadow-sm transition-colors hover:from-indigo-700 hover:to-blue-700"
                        >
                            <Plus className="mr-2 h-4 w-4" />
                            {loading ? "Ajout..." : "Ajouter"}
                        </Button>
                    </form>

                </CardContent>
            </Card>

            {/* Departments list */}
            <Card className="rounded-3xl border border-slate-200 shadow-xl p-0 overflow-hidden">

               

                <div className="flex items-center justify-between border-b bg-slate-200 rounded-t-3xl pt-2 px-6 py-4">
                    <div>
                        <h2 className="text-sm font-semibold text-slate-800">
                            Liste des départements
                        </h2>
                        <p className="text-xs text-slate-500">
                            Tous les départements enregistrés dans votre entreprise.
                        </p>
                    </div>
                    <Badge className="bg-indigo-50 text-indigo-700 hover:bg-indigo-50">
                        {departments.length} départements
                    </Badge>
                </div>

                {departments.length === 0 ? (

                    <div className="flex flex-col items-center justify-center py-16 text-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-50 text-slate-300">
                            <Building2 className="h-7 w-7" />
                        </div>
                        <h3 className="mt-4 text-base font-semibold text-slate-700">
                            Aucun département
                        </h3>
                        <p className="mt-1 text-sm text-slate-500">
                            Commencez par créer votre premier département.
                        </p>
                    </div>

                ) : (

                    <div className="divide-y divide-slate-100">
                        {departments.map((department) => (
                            <div
                                key={department.id}
                                className="group flex flex-col gap-4 px-6 py-4 transition-colors hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between"
                            >

                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 text-white shadow-sm">
                                        <Building2 className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-slate-800">
                                            {department.name}
                                        </h3>
                                        <p className="text-xs text-slate-500">
                                            Département de l'entreprise
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-3 sm:gap-6">

                                    <div className="flex items-center gap-1.5 text-sm text-slate-600">
                                        <Users className="h-4 w-4 text-blue-500" />
                                        <span className="font-medium">
                                            {department.employees_count ?? 0}
                                        </span>
                                        <span className="text-slate-400">employés</span>
                                    </div>

                                    <div className="flex items-center gap-1.5">
                                        <UserCog className="h-4 w-4 text-emerald-500" />
                                        {department.chef ? (
                                            <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50">
                                                {department.chef.name}
                                            </Badge>
                                        ) : (
                                            <Badge variant="outline" className="text-slate-500">
                                                Non attribué
                                            </Badge>
                                        )}
                                    </div>

                                    <Button
                                        size="icon"
                                        variant="ghost"
                                        className="h-9 w-9 rounded-lg text-slate-400 opacity-0 transition-all hover:bg-red-50 hover:text-red-600 group-hover:opacity-100 focus-visible:opacity-100"
                                        onClick={() => handleDelete(department.id)}
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>

                                </div>

                            </div>
                        ))}
                    </div>

                )}

            </Card>

        </div>
    );
}