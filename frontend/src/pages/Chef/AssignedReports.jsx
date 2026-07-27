import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    reportAssign,
    assignReport,
    getResponseData,
} from "../../services/reportService";

import {
    getAssignableUsers,
} from "../../services/adminService";

import StatusBadge from "../../components/StatusBadge";
import PriorityBadge from "../../components/PriorityBadge";

import {
    ClipboardList,
    UserPlus,
    Eye,
    User,
    CheckCircle2,
    AlertCircle,
    Inbox,
} from "lucide-react";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";

import {
    Alert,
    AlertDescription,
} from "@/components/ui/alert";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import { Badge } from "@/components/ui/badge";


function RowSkeleton() {
    return (
        <TableRow>
            <TableCell>
                <div className="h-4 w-40 animate-pulse rounded bg-slate-200" />
                <div className="mt-2 h-3 w-24 animate-pulse rounded bg-slate-100" />
            </TableCell>
            <TableCell>
                <div className="h-5 w-24 animate-pulse rounded-full bg-slate-200" />
            </TableCell>
            <TableCell>
                <div className="h-5 w-16 animate-pulse rounded-full bg-slate-200" />
            </TableCell>
            <TableCell>
                <div className="h-5 w-16 animate-pulse rounded-full bg-slate-200" />
            </TableCell>
            <TableCell>
                <div className="h-9 w-full animate-pulse rounded-md bg-slate-200" />
            </TableCell>
            <TableCell>
                <div className="mx-auto h-8 w-40 animate-pulse rounded-md bg-slate-200" />
            </TableCell>
        </TableRow>
    );
}


export default function AssignedReports() {

    const [reports, setReports] = useState([]);
    const [users, setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState({});

    const [loading, setLoading] = useState(true);
    const [assigningId, setAssigningId] = useState(null);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        loadData();
    }, []);

    async function loadData() {

        setLoading(true);

        try {

            const reportsResponse = await reportAssign();
            const usersResponse = await getAssignableUsers();

            setReports(getResponseData(reportsResponse));
            setUsers(getResponseData(usersResponse));

        } catch (err) {

            setError(
                "Impossible de charger les signalements."
            );

        } finally {

            setLoading(false);

        }

    }

    async function handleAssign(reportId) {

        if (!selectedUser[reportId]) {

            setError(
                "Veuillez sélectionner un utilisateur."
            );

            return;

        }

        setError("");
        setSuccess("");
        setAssigningId(reportId);

        try {

            await assignReport(
                reportId,
                selectedUser[reportId]
            );

            setSuccess(
                "Le signalement a été attribué avec succès."
            );

            loadData();

        } catch (err) {

            setError(
                "Impossible d'attribuer le signalement."
            );

        } finally {

            setAssigningId(null);

        }

    }

    return (

        <div className="mx-auto max-w-7xl space-y-6 pb-12">

            {/* Header */}

            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-600 p-8 text-white shadow-2xl">

  {/* Decorative circles */}
  <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10"></div>
  <div className="absolute -bottom-14 left-20 h-52 w-52 rounded-full bg-white/5"></div>

  <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

                    <div>

                    <div className="mb-3 inline-flex items-center rounded-full bg-white/15 px-4 py-1 text-sm backdrop-blur">

                        <ClipboardList className="mr-2 h-4 w-4" />

                        Chef de département

                    </div>

                    <h1 className="text-4xl font-extrabold tracking-tight">

                        Attribution des signalements

                    </h1>

                    <p className="mt-3 max-w-2xl text-white/80">

                        Attribuez rapidement les nouveaux signalements aux membres de votre
                        équipe afin d'assurer un traitement efficace.

                    </p>

                    </div>

                    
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

            <Card className="rounded-3xl border border-slate-150 shadow-xl p-0 overflow-hidden">

                <CardHeader className="border-b bg-slate-200 rounded-t-3xl pt-2">
                    


                    <div className=" flex items-center justify-between">

                        <div>

                           <CardTitle className="text-2xl font-bold  ">

                                Signalements à attribuer

                            </CardTitle>

                            <p className="text-sm text-slate-500 mt-1">

                                Attribuez chaque signalement à un collaborateur.

                            </p>

                        </div>

                        <Badge className="bg-cyan-600 text-white">

                        {reports.length} signalements

                        </Badge>

                    </div>

                    </CardHeader>

                <CardContent>

                    <Table>

                        <TableHeader className="bg-slate-10">

                            <TableRow>

                                <TableHead>
                                    Signalement
                                </TableHead>

                                <TableHead>
                                    Créé par
                                </TableHead>

                                <TableHead>
                                    Priorité
                                </TableHead>

                                <TableHead>
                                    Statut
                                </TableHead>

                                <TableHead className="w-72">
                                    Attribuer à
                                </TableHead>

                                <TableHead className="text-center">
                                    Actions
                                </TableHead>

                            </TableRow>

                        </TableHeader>

                        <TableBody>

                            {loading ? (

                                Array.from({ length: 4 }).map((_, i) => (
                                    <RowSkeleton key={i} />
                                ))

                            ) : reports.length === 0 ? (

                                <TableRow>

                                    <TableCell colSpan={6}>

                                        <div className="flex flex-col items-center gap-3 py-10 text-center">

                                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
                                                <Inbox className="h-6 w-6 text-slate-400" />
                                            </div>

                                            <p className="font-medium text-muted-foreground">
                                                Aucun signalement à attribuer pour le moment.
                                            </p>

                                        </div>

                                    </TableCell>

                                </TableRow>

                            ) : (

                                reports.map((report) => (

                                    <TableRow key={report.id} className="hover:bg-slate-50">

                                        <TableCell>

                                            <div className="space-y-1">

                                                <div className="font-medium text-slate-800">
                                                    {report.title}
                                                </div>

                                                <div className="text-sm text-muted-foreground">
                                                    {report.category}
                                                </div>

                                            </div>

                                        </TableCell>

                                        <TableCell>

                                            <Badge
                                                variant="secondary"
                                                className="gap-1 font-normal"
                                            >

                                                <User className="h-3 w-3" />

                                                {report.employee?.name}

                                            </Badge>

                                        </TableCell>

                                        <TableCell>

                                            <PriorityBadge priority={report.priority} />

                                        </TableCell>

                                        <TableCell>

                                            <StatusBadge
                                                status={report.status}
                                            />

                                        </TableCell>

                                        <TableCell>

                                            <Select
                                                value={
                                                    selectedUser[report.id] || ""
                                                }
                                                onValueChange={(value) =>
                                                    setSelectedUser({
                                                        ...selectedUser,
                                                        [report.id]: value,
                                                    })
                                                }
                                            >

                                                <SelectTrigger className="w-full">

                                                    <SelectValue placeholder="Choisir un utilisateur" />

                                                </SelectTrigger>

                                                <SelectContent>

                                                    {users.map((user) => (

                                                        <SelectItem
                                                            key={user.id}
                                                            value={String(user.id)}
                                                        >
                                                            {user.name} ({user.role})
                                                        </SelectItem>

                                                    ))}

                                                </SelectContent>

                                            </Select>

                                        </TableCell>

                                        <TableCell>

                                            <div className="flex justify-center gap-2">

                                                <Button
                                                className="bg-cyan-600 hover:bg-cyan-700"
                                                    size="sm"
                                                    disabled={
                                                        !selectedUser[report.id] ||
                                                        assigningId === report.id
                                                    }
                                                    onClick={() =>
                                                        handleAssign(report.id)
                                                    }
                                                >
                                                    <UserPlus className="mr-2 h-4 w-4" />
                                                    {assigningId === report.id
                                                        ? "Attribution..."
                                                        : "Attribuer"}
                                                </Button>

                                                <Button
                                                    asChild
                                                    variant="outline"
                                                    className="border-cyan-200 hover:bg-cyan-50"

                                                    size="sm"
                                                >
                                                    <Link
                                                        to={`/reports/${report.id}`}
                                                    >
                                                        <Eye className="mr-2 h-4 w-4" />
                                                        Voir
                                                    </Link>
                                                </Button>

                                            </div>

                                        </TableCell>

                                    </TableRow>

                                ))

                            )}

                        </TableBody>

                    </Table>

                </CardContent>

            </Card>

        </div>

    );

}