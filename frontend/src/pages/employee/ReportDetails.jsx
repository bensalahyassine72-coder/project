import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    Save,
    Tag,
    Building2,
    CalendarClock,
    UserRound,
    Users,
    Paperclip,
    CheckCircle2,
    AlertCircle,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext.jsx";

import StatusBadge from "../../components/StatusBadge";
import PriorityBadge from "../../components/PriorityBadge";

import {
    getReport,
    getResponseData,
    updateReportStatus,
} from "../../services/reportService";


const statuses = [
    {
        value: "Ouvert",
        label: "Ouvert",
    },
    {
        value: "En cours",
        label: "En cours",
    },
    {
        value: "Résolu",
        label: "Résolu",
    },
];


function DetailSkeleton() {
    return (
        <div className="mx-auto max-w-5xl space-y-6">
            <div className="h-4 w-24 animate-pulse rounded bg-slate-200" />

            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <div className="h-3 w-28 animate-pulse rounded bg-slate-200" />
                <div className="mt-3 h-8 w-2/3 animate-pulse rounded bg-slate-200" />

                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="space-y-2">
                            <div className="h-3 w-16 animate-pulse rounded bg-slate-200" />
                            <div className="h-4 w-24 animate-pulse rounded bg-slate-200" />
                        </div>
                    ))}
                </div>

                <div className="mt-8 space-y-2">
                    <div className="h-3 w-24 animate-pulse rounded bg-slate-200" />
                    <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
                    <div className="h-4 w-5/6 animate-pulse rounded bg-slate-100" />
                </div>
            </div>
        </div>
    );
}


export default function ReportDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const { user } = useAuth();


    const [report, setReport] = useState(null);
    const [status, setStatus] = useState("");
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState("");
    const [saveSuccess, setSaveSuccess] = useState(false);



    async function loadReport() {

        try {

            const response = await getReport(id);

            const data = getResponseData(response);

            setReport(data);
            setStatus(data.status);


        } catch {

            setError(
                "Impossible de charger ce signalement."
            );

        }

    }



    useEffect(() => {

        loadReport();

    }, [id]);




    async function saveStatus() {

        try {

            setSaving(true);
            setSaveError("");
            setSaveSuccess(false);


            await updateReportStatus(
                id,
                status
            );


            setReport((current) => ({
                ...current,
                status,
            }));

            setSaveSuccess(true);


        } catch {

            setSaveError(
                "Impossible de mettre à jour le statut."
            );


        } finally {

            setSaving(false);

        }

    }




    if (!report && !error) {

        return <DetailSkeleton />;

    }




    if (error) {

        return (
            <div className="mx-auto max-w-5xl">
                <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
                    <AlertCircle className="h-5 w-5 shrink-0" />
                    {error}
                </div>
            </div>
        );

    }




    const canUpdateStatus =

        user?.id === report.assigned_to_id;

    const statusChanged = status !== report.status;






      return (

    <div className="mx-auto max-w-6xl space-y-8 pb-12">

        {/* Retour */}

        <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 transition hover:text-indigo-700"
        >
            <ArrowLeft className="h-4 w-4" />
            Retour
        </button>

        {/* Header */}

        <div className="flex flex-col gap-6 border-b border-slate-200 pb-6 lg:flex-row lg:items-start lg:justify-between">

            <div>

                <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
                    Signalement #{report.id}
                </p>

                <h1 className="mt-2 text-3xl font-bold text-slate-900">
                    {report.title}
                </h1>

                <p className="mt-2 text-slate-500">
                    Consultez toutes les informations concernant ce signalement.
                </p>

            </div>

            <div className="flex flex-wrap items-center gap-3">

                <PriorityBadge priority={report.priority} />

                <StatusBadge status={report.status} />

            </div>

        </div>

        {/* Informations */}

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">

            <InfoCard
                icon={Tag}
                title="Catégorie"
                value={report.category}
            />

            <InfoCard
                icon={Building2}
                title="Département"
                value={report.department?.name}
            />

            <InfoCard
                icon={CalendarClock}
                title="Créé le"
                value={new Date(report.created_at).toLocaleString("fr-FR")}
            />

            <InfoCard
                icon={UserRound}
                title="Créé par"
                value={report.employee?.name}
            />

            <InfoCard
                icon={Users}
                title="Chef"
                value={report.chef?.name}
            />

            <InfoCard
                icon={UserRound}
                title="Assigné à"
                value={report.assigned_to?.name || "Non attribué"}
            />

        </div>

        {/* Description */}

        <div className="rounded-2xl border border-slate-200 bg-white shadow-lg">

            <div className="border-b bg-slate-200 rounded-t-3xl pt-3 p-3">

                <h2 className="text-lg font-semibold text-slate-900">
                    Description
                </h2>

            </div>

            <div className="p-6">

                <p className="whitespace-pre-wrap leading-7 text-slate-600">
                    {report.description}
                </p>

            </div>

        </div>

        {/* Modifier le statut */}

        {canUpdateStatus && (


            <div className="rounded-3xl border border-slate-200 shadow-xl p-0 overflow-hidden">

                <div className="border-b bg-slate-200 rounded-t-3xl p-2 pl-3 pt-2">

                    <h2 className="text-lg font-semibold text-slate-900">
                        Modifier le statut
                    </h2>

                </div>

                <div className="space-y-5 p-6">
                                        <div className="flex flex-wrap items-center gap-3">

                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                        >
                            {statuses.map((item) => (
                                <option
                                    key={item.value}
                                    value={item.value}
                                >
                                    {item.label}
                                </option>
                            ))}
                        </select>

                        <button
                            onClick={saveStatus}
                            disabled={saving || !statusChanged}
                            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2 font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <Save className="h-4 w-4" />

                            {saving
                                ? "Sauvegarde..."
                                : "Enregistrer"}
                        </button>

                    </div>

                    {saveSuccess && !statusChanged && (

                        <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-emerald-700">

                            <CheckCircle2 className="h-5 w-5" />

                            <span>
                                Le statut a été mis à jour avec succès.
                            </span>

                        </div>

                    )}

                    {saveError && (

                        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-red-700">

                            <AlertCircle className="h-5 w-5" />

                            <span>{saveError}</span>

                        </div>

                    )}

                </div>

            </div>

        )}

    </div>

);
}

function InfoCard({
    icon: Icon,
    title,
    value,
}) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-lg transition hover:shadow-xl">

            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100">

                <Icon className="h-6 w-6 text-indigo-600" />

            </div>

            <p className="text-sm font-medium text-slate-500">
                {title}
            </p>

            <p className="mt-2 text-lg font-semibold text-slate-900">
                {value || "—"}
            </p>

        </div>
    );


}


