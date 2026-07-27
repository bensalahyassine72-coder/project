import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { createReport } from "../../services/reportService";
import PriorityBadge from "../../components/PriorityBadge";
import {
    ArrowLeft,
    FilePlus2,
    FileText,
    Tag,
    Send,
    AlertCircle,
    AlignLeft,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Alert,
    AlertDescription,
} from "@/components/ui/alert";
import { Label } from "@/components/ui/label";


const initialForm = {
    title: "",
    description: "",
    category: "",
    priority: "Moyenne",
};

const categories = [
    "Matériel",
    "Logiciel",
   
];

const priorityOptions = [
    {

        value: "Faible",
        dot: "bg-green-500",
        hint: "Peut attendre, pas d'urgence.",
    },
    {

        value: "Moyenne",
        dot: "bg-yellow-500",
        hint: "À traiter dans les prochains jours.",
    },
    {
        value: "Élevée",
        dot: "bg-orange-500",
        hint: "Impacte votre travail, à traiter rapidement.",
    },
    {
        value: "Critique",
        dot: "bg-red-500",
        hint: "Bloquant, nécessite une action immédiate.",
    },
];

const DESCRIPTION_MIN = 20;

export default function CreateReport() {

    const navigate = useNavigate();

    const [form, setForm] =
        useState(initialForm);

    const [submitting, setSubmitting] =
        useState(false);

    const [error, setError] =
        useState("");

    function update(name, value) {

        setForm((current) => ({
            ...current,
            [name]: value,
        }));

    }

    async function handleSubmit(event) {

        event.preventDefault();

        setError("");
        setSubmitting(true);

        const payload = new FormData();

        Object.entries(form).forEach(
            ([key, value]) =>
                payload.append(key, value)
        );

        try {

            const response =
                await createReport(payload);

            navigate(
                `/reports/${
                    response.data.report?.data?.id ??
                    response.data.report?.id
                }`
            );

        } catch (requestError) {

            setError(

                requestError.response?.data?.message ??

                Object.values(
                    requestError.response?.data?.errors ?? {}
                )
                    .flat()
                    .join(" ") ??

                "Impossible d'envoyer le signalement."

            );

        } finally {

            setSubmitting(false);

        }

    }

    const selectedPriority = priorityOptions.find(
        (option) => option.value === form.priority
    );

    return (

        <div className="mx-auto max-w-7xl space-y-6">

            <div>

                <Button
                    asChild
                    variant="ghost"
                    className="mb-4 -ml-3 text-muted-foreground"
                >

                    <Link to="/reports">

                        <ArrowLeft className="mr-2 h-4 w-4" />

                        Retour aux signalements

                    </Link>

                </Button>

            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-600 p-8 text-white shadow-2xl">
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10"></div>
                <div className="absolute -bottom-14 left-20 h-52 w-52 rounded-full bg-white/5"></div>

                <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                    <h1 className="text-4xl font-extrabold tracking-tight">
                      Nouveau signalement

                    </h1>
                    </div>
                <div>
                    <p className="mt-3 max-w-2xl text-white/80">
                          Décrivez précisément votre problème afin de permettre
                            un traitement rapide.

                    </p>

                </div>

                </div>

            </div>

            {error && (

                <Alert variant="destructive">

                    <AlertCircle className="h-4 w-4" />

                    <AlertDescription>

                        {error}

                    </AlertDescription>

                </Alert>

            )}

            <Card className="rounded-3xl border border-slate-200 shadow-xl p-0 overflow-hidden">

                <CardHeader className="border-b bg-slate-200 rounded-t-3xl pt-2">
                    <CardTitle className="text-2xl font-bold  ">
                        Informations du signalement
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                        Complétez les informations ci-dessous.
                    </p>
                </CardHeader>
                <CardContent className="bg-gradient-to-b from-slate-50 via-blue-50/40 to-white p-8">

                <form
                    id="report-form"
                    onSubmit={handleSubmit}
                    className="space-y-8"
                >

                    {/* Informations principales */}

                    <div className="rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-blue-50 p-6 shadow-lg">

                        <div className="mb-6 flex items-center gap-4">

                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg">

                                <FileText className="h-6 w-6" />

                            </div>

                            <div>

                                <h3 className="text-lg font-bold text-slate-900">
                                    Informations principales
                                </h3>

                                <p className="text-sm text-slate-500">
                                    Donnez un titre clair à votre signalement.
                                </p>

                            </div>

                        </div>

                        <div className="space-y-2">

                            <Label>Titre</Label>

                            <div className="relative">

                                <FileText className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                                <Input
                                    className="h-11 rounded-xl border-slate-300 bg-white pl-10 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                                    placeholder="Ex : Impossible d'accéder à Outlook"
                                    value={form.title}
                                    onChange={(e) =>
                                        update("title", e.target.value)
                                    }
                                    required
                                    maxLength={120}
                                />

                            </div>

                        </div>

                    </div>

                    {/* Description */}

                    <div className="rounded-3xl border border-sky-100 bg-gradient-to-br from-sky-50 via-white to-cyan-50 p-6 shadow-lg">

                        <div className="mb-6 flex items-center gap-4">

                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-600 to-cyan-600 text-white shadow-lg">

                                <AlignLeft className="h-6 w-6" />

                            </div>

                            <div>

                                <h3 className="text-lg font-bold text-slate-900">
                                    Description
                                </h3>

                                <p className="text-sm text-slate-500">
                                    Décrivez précisément le problème rencontré.
                                </p>

                            </div>

                        </div>

                        <div className="mb-2 flex items-center justify-between">

                            <Label>Description</Label>

                            <span
                                className={`rounded-full px-3 py-1 text-xs font-medium ${
                                    form.description.length > 0 &&
                                    form.description.length < DESCRIPTION_MIN
                                        ? "bg-amber-100 text-amber-700"
                                        : "bg-slate-100 text-slate-600"
                                }`}
                            >
                                {form.description.length} caractères
                            </span>

                        </div>

                        <Textarea
                            rows={7}
                            className="rounded-xl border-slate-300 bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
                            placeholder="Décrivez le problème, les étapes pour le reproduire et les éventuels messages d'erreur..."
                            value={form.description}
                            onChange={(e) =>
                                update("description", e.target.value)
                            }
                            required
                        />

                        <p className="mt-2 text-xs text-slate-500">
                            Plus votre description est détaillée, plus la résolution sera rapide.
                        </p>

                    </div>

                    {/* Classification */}

                    <div className="rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-6 shadow-lg">

                        <div className="mb-6 flex items-center gap-4">

                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-lg">

                                <Tag className="h-6 w-6" />

                            </div>

                            <div>

                                <h3 className="text-lg font-bold text-slate-900">
                                    Classification
                                </h3>

                                <p className="text-sm text-slate-500">
                                    Choisissez la catégorie et la priorité du signalement.
                                </p>

                            </div>

                        </div>

                        <div className="grid gap-6 md:grid-cols-2">

                            <div className="space-y-2">

                                <Label>Catégorie</Label>

                                <Select
                                    value={form.category}
                                    onValueChange={(value) =>
                                        update("category", value)
                                    }
                                >

                                    <SelectTrigger className="h-11 rounded-xl border-slate-300">

                                        <Tag className="mr-2 h-4 w-4 text-slate-400" />

                                        <SelectValue placeholder="Choisir une catégorie" />

                                    </SelectTrigger>

                                    <SelectContent>

                                        {categories.map((category) => (

                                            <SelectItem
                                                key={category}
                                                value={category}
                                            >
                                                {category}
                                            </SelectItem>

                                        ))}

                                    </SelectContent>

                                </Select>

                            </div>

                            <div className="space-y-2">

                                <Label>Priorité</Label>

                                <Select
                                    value={form.priority}
                                    onValueChange={(value) =>
                                        update("priority", value)
                                    }
                                >

                                    <SelectTrigger className="h-11 rounded-xl border-slate-300">

                                        <SelectValue>
                                            <PriorityBadge priority={form.priority} />
                                        </SelectValue>

                                    </SelectTrigger>

                                    <SelectContent>

                                        {priorityOptions.map((option) => (

                                            <SelectItem
                                                key={option.value}
                                                value={option.value}
                                            >

                                                <div className="flex items-center gap-2">

                                                    <span
                                                        className={`h-2.5 w-2.5 rounded-full ${option.dot}`}
                                                    />

                                                    {option.value}

                                                </div>

                                            </SelectItem>

                                        ))}

                                    </SelectContent>

                                </Select>

                                {selectedPriority && (

                                    <div
                                        className={`rounded-xl border px-3 py-2 text-sm font-medium ${
                                            form.priority === "Faible"
                                                ? "border-green-200 bg-green-50 text-green-700"
                                                : form.priority === "Moyenne"
                                                ? "border-yellow-200 bg-yellow-50 text-yellow-700"
                                                : form.priority === "Élevée"
                                                ? "border-orange-200 bg-orange-50 text-orange-700"
                                                : "border-red-200 bg-red-50 text-red-700"
                                        }`}
                                    >
                                        {selectedPriority.hint}
                                    </div>

                                )}

                            </div>

                        </div>

                    </div>

                    {/* Footer */}

                    <div className="flex flex-col-reverse justify-between gap-3 rounded-3xl border border-slate-200 bg-gradient-to-r from-slate-100 via-white to-slate-100 p-6 sm:flex-row">

                        <Button
                            asChild
                            variant="outline"
                            className="rounded-xl border-slate-300 hover:bg-slate-100"
                        >

                            <Link to="/reports">
                                Annuler
                            </Link>

                        </Button>

                        <Button
                            type="submit"
                            disabled={submitting}
                            className="rounded-xl bg-gradient-to-r from-cyan-600 via-indigo-600 to-violet-600 px-8 shadow-lg hover:from-cyan-700 hover:via-indigo-700 hover:to-violet-700"
                        >

                            <Send className="mr-2 h-4 w-4" />

                            {submitting
                                ? "Envoi..."
                                : "Envoyer le signalement"}

                        </Button>

                    </div>

                </form>

            </CardContent>

            </Card>

        </div>

    );

}