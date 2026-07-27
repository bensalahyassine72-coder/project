import { useEffect, useState } from "react";
import {
    updateInfo,
    getDepartment,
    updatePassword,
} from "../../services/employeeService";

import { useAuth } from "../../context/AuthContext";

import {
    User,
    Mail,
    Phone,
    Shield,
    Building2,
    Pencil,
    Save,
    X,
    Lock,
    CheckCircle2,
    AlertCircle,
    KeyRound,
} from "lucide-react";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

import {
    Alert,
    AlertDescription,
} from "@/components/ui/alert";

// Role -> badge color mapping, kept subtle and semantic rather than decorative
const ROLE_STYLES = {
    admin: "bg-violet-100 text-violet-700 border-violet-200",
    manager: "bg-blue-100 text-blue-700 border-blue-200",
    employee: "bg-slate-100 text-slate-700 border-slate-200",
};

function getInitials(name = "") {
    return name
        .trim()
        .split(/\s+/)
        .map((part) => part[0])
        .filter(Boolean)
        .slice(0, 2)
        .join("")
        .toUpperCase();
}

function InfoRow({ icon: Icon, label, value, accent }) {
    return (
        <div className="flex items-start gap-4 rounded-xl border border-slate-100 bg-slate-50/60 p-4 transition-colors hover:bg-slate-50">
            <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${accent}`}
            >
                <Icon className="h-5 w-5" />
            </div>

            <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    {label}
                </p>

                <p className="truncate font-medium text-slate-800">
                    {value || "—"}
                </p>
            </div>
        </div>
    );
}

export default function Profile() {
    const { user, updateUser } = useAuth();

    const [departmentName, setDepartmentName] = useState("");

    const [editing, setEditing] = useState(false);

    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    const [form, setForm] = useState({
        name: "",
        email: "",
        number: "",
        password: "",
        password_confirmation: "",
    });

    useEffect(() => {
        loadProfile();
        loadDepartment();
    }, []);

    function loadProfile() {
        setForm({
            name: user.name,
            email: user.email,
            number: user.number ?? "",
            password: "",
            password_confirmation: "",
        });
    }

    async function loadDepartment() {
        if (!user?.department_id) return;

        try {
            const response = await getDepartment(user.department_id);
            setDepartmentName(response.data.name);
        } catch (err) {}
    }

    async function handleSubmit(e) {
        e.preventDefault();

        setSuccess("");
        setError("");

        try {
            if (
                form.password.length > 0 &&
                form.password.length < 8
            ) {
                setError(
                    "Le mot de passe doit contenir au moins 8 caractères."
                );
                return;
            }

            if (
                form.password !==
                form.password_confirmation
            ) {
                setError(
                    "Les mots de passe ne correspondent pas."
                );
                return;
            }

            if (form.password.length > 0) {
                await updatePassword(user.id, {
                    password: form.password,
                    password_confirmation:form.password_confirmation,
                });
            }

            const response = await updateInfo(user.id, form);

            updateUser(response.data);

            setSuccess("Profil mis à jour avec succès.");

            setEditing(false);
        } catch (err) {
            setError(
                "Impossible de mettre à jour votre profil."
            );
        }
    }

    const roleStyle =
        ROLE_STYLES[user?.role] ?? ROLE_STYLES.employee;

    return (
        <div className="mx-auto  space-y-6 pb-12">

            {/* Hero header */}

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                <div className="h-24 bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500" />

                <div className="flex flex-col gap-4 px-6 pb-6 sm:flex-row sm:items-end sm:justify-between">

                    <div className="-mt-10 flex items-end gap-4">

                        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border-4 border-white bg-slate-900 text-xl font-semibold text-white shadow-md">
                            {getInitials(form.name) || (
                                <User className="h-8 w-8" />
                            )}
                        </div>

                        <div className="pb-1">

                            <h1 className="text-2xl font-bold text-slate-900">
                                {form.name || "Mon Profil"}
                            </h1>

                            

                        </div>

                    </div>

                    {!editing && (

                        <Button
                            onClick={() => setEditing(true)}
                            className="shrink-0"
                        >
                            <Pencil className="mr-2 h-4 w-4" />
                            Modifier
                        </Button>

                    )}

                </div>

            </div>

            {success && (

                <Alert className="border-emerald-200 bg-emerald-50 text-emerald-800">

                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />

                    <AlertDescription>
                        {success}
                    </AlertDescription>

                </Alert>

            )}

            {error && (

                <Alert variant="destructive">

                    <AlertCircle className="h-4 w-4" />

                    <AlertDescription>
                        {error}
                    </AlertDescription>

                </Alert>

            )}

            {!editing ? (

                <Card className="border-slate-200 shadow-sm">

                    <CardHeader className="flex flex-row items-center justify-between">

                        <CardTitle className="flex items-center gap-2 text-lg">

                            <User className="h-5 w-5 text-slate-400" />

                            Informations personnelles

                        </CardTitle>

                        <Badge
                            className={`capitalize ${roleStyle}`}
                            variant="outline"
                        >
                            <Shield className="mr-1 h-3 w-3" />
                            {user.role}
                        </Badge>

                    </CardHeader>

                    <CardContent>

                        <div className="grid gap-4 sm:grid-cols-2">

                            <InfoRow
                                icon={User}
                                label="Nom complet"
                                value={form.name}
                                accent="bg-indigo-100 text-indigo-600"
                            />

                            <InfoRow
                                icon={Mail}
                                label="Email"
                                value={form.email}
                                accent="bg-blue-100 text-blue-600"
                            />

                            <InfoRow
                                icon={Phone}
                                label="Téléphone"
                                value={form.number}
                                accent="bg-emerald-100 text-emerald-600"
                            />

                            {user.role !== "admin" && (

                                <InfoRow
                                    icon={Building2}
                                    label="Département"
                                    value={departmentName}
                                    accent="bg-amber-100 text-amber-600"
                                />

                            )}

                        </div>

                    </CardContent>

                </Card>

            ) : (

                <Card className="border-slate-200 shadow-sm">

                    <CardHeader>

                        <CardTitle className="flex items-center gap-2 text-lg">

                            <Pencil className="h-5 w-5 text-slate-400" />

                            Modifier le profil

                        </CardTitle>

                    </CardHeader>

                    <CardContent>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-8"
                        >

                            <div className="grid gap-5 md:grid-cols-2">

                                <div className="space-y-1.5">

                                    <Label className="text-slate-600">
                                        Nom complet
                                    </Label>

                                    <Input
                                        value={form.name}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                name: e.target.value,
                                            })
                                        }
                                    />

                                </div>

                                <div className="space-y-1.5">

                                    <Label className="text-slate-600">
                                        Adresse email
                                    </Label>

                                    <Input
                                        type="email"
                                        value={form.email}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                email: e.target.value,
                                            })
                                        }
                                    />

                                </div>

                                <div className="space-y-1.5 md:col-span-2">

                                    <Label className="text-slate-600">
                                        Téléphone
                                    </Label>

                                    <Input
                                        value={form.number}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                number: e.target.value,
                                            })
                                        }
                                        className="md:max-w-xs"
                                    />

                                </div>

                            </div>

                            <Separator />

                            <div>

                                <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-slate-800">

                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-100 text-rose-600">
                                        <Lock className="h-4 w-4" />
                                    </div>

                                    Modifier le mot de passe

                                </h3>

                                <p className="mb-4 text-sm text-muted-foreground">
                                    Laissez ces champs vides si vous ne
                                    souhaitez pas changer votre mot de passe.
                                </p>

                                <div className="grid gap-5 md:grid-cols-2">

                                    <div className="space-y-1.5">

                                        <Label className="text-slate-600">
                                            Nouveau mot de passe
                                        </Label>

                                        <div className="relative">

                                            <KeyRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                                            <Input
                                                type="password"
                                                placeholder="Laisser vide si inchangé"
                                                value={form.password}
                                                onChange={(e) =>
                                                    setForm({
                                                        ...form,
                                                        password:
                                                            e.target.value,
                                                    })
                                                }
                                                className="pl-9"
                                            />

                                        </div>

                                    </div>

                                    <div className="space-y-1.5">

                                        <Label className="text-slate-600">
                                            Confirmer le mot de passe
                                        </Label>

                                        <div className="relative">

                                            <KeyRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                                            <Input
                                                type="password"
                                                value={
                                                    form.password_confirmation
                                                }
                                                onChange={(e) =>
                                                    setForm({
                                                        ...form,
                                                        password_confirmation:
                                                            e.target.value,
                                                    })
                                                }
                                                className="pl-9"
                                            />

                                        </div>

                                    </div>

                                </div>

                            </div>

                            <Separator />

                            <div className="flex justify-end gap-3">

                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => {
                                        loadProfile();
                                        setEditing(false);
                                        setError("");
                                    }}
                                >
                                    <X className="mr-2 h-4 w-4" />
                                    Annuler
                                </Button>

                                <Button type="submit">

                                    <Save className="mr-2 h-4 w-4" />

                                    Enregistrer

                                </Button>

                            </div>

                        </form>

                    </CardContent>

                </Card>

            )}

        </div>
    );
}