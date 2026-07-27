import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    getReportsAssigned,
    getResponseData,
} from "../../services/reportService";

import StatusBadge from "../../components/StatusBadge";
import PriorityBadge from "../../components/PriorityBadge";

import {
    Card,
    CardContent,
    CardDescription,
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
import { Badge } from "@/components/ui/badge";

import {
    ClipboardCheck,
    Eye,
    Inbox,
} from "lucide-react";


function RowSkeleton() {
    return (
        <TableRow>
            <TableCell>
                <div className="h-4 w-40 animate-pulse rounded bg-slate-200" />
                <div className="mt-2 h-3 w-24 animate-pulse rounded bg-slate-100" />
            </TableCell>
            <TableCell>
                <div className="h-4 w-24 animate-pulse rounded bg-slate-200" />
            </TableCell>
            <TableCell>
                <div className="h-5 w-16 animate-pulse rounded-full bg-slate-200" />
            </TableCell>
            <TableCell>
                <div className="h-5 w-16 animate-pulse rounded-full bg-slate-200" />
            </TableCell>
            <TableCell className="text-center">
                <div className="mx-auto h-8 w-16 animate-pulse rounded-md bg-slate-200" />
            </TableCell>
        </TableRow>
    );
}


export default function EmployeeAssignedReports() {

    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        loadReports();
    }, []);


    async function loadReports() {

        try {

            const response = await getReportsAssigned();

            setReports(
                getResponseData(response)
            );

        } finally {

            setLoading(false);

        }

    }



    return (

        <div className="mx-auto max-w-7xl space-y-6 pb-12">


            {/* Header */}

            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-600 p-8 text-white shadow-2xl">

                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
                <div className="absolute -bottom-12 left-20 h-52 w-52 rounded-full bg-white/5" />

                <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

                    <div>

                        <div className="mb-3 inline-flex items-center rounded-full bg-white/15 px-4 py-1 text-sm font-medium backdrop-blur">

                            <ClipboardCheck className="mr-2 h-4 w-4" />

                            Mes tâches

                        </div>

                        <h1 className="text-4xl font-extrabold tracking-tight">
                            Signalements assignés
                        </h1>

                        <p className="mt-2 text-indigo-100">
                            Consultez les demandes qui vous ont été confiées et accédez rapidement à leurs détails.
                        </p>

                    </div>

                    {!loading && (

                        <Badge className="bg-white text-indigo-700 px-4 py-2 text-sm font-semibold">

                            {reports.length} {reports.length > 1 ? "signalements" : "signalement"}

                        </Badge>

                    )}

                </div>

            </div>


            <Card className="rounded-3xl border border-slate-200 shadow-xl p-0 overflow-hidden">

                <CardHeader className="border-b bg-slate-200 rounded-t-3xl pt-2">
                    <CardTitle className="text-2xl font-bold  ">
                            Mes signalements
                        </CardTitle>

                        <CardDescription className="text-sm text-muted-foreground mt-1">
                            Tous les signalements actuellement assignés.
                        </CardDescription>


                </CardHeader>



                <CardContent>


                    <Table>


                       <TableHeader className="bg-slate-200">

                            <TableRow>

                                <TableHead>
                                    Signalement
                                </TableHead>


                                <TableHead>
                                    Employé
                                </TableHead>


                                <TableHead>
                                    Priorité
                                </TableHead>


                                <TableHead>
                                    Statut
                                </TableHead>


                                <TableHead className="text-center">
                                    Action
                                </TableHead>


                            </TableRow>

                        </TableHeader>




                        <TableBody>


                            {
                                loading ? (

                                    Array.from({ length: 4 }).map((_, i) => (
                                        <RowSkeleton key={i} />
                                    ))

                                ) : reports.length === 0 ? (

                                    <TableRow>

                                        <TableCell colSpan="5">

                                            <div className="flex flex-col items-center gap-3 py-10 text-center">

                                                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-indigo-100 to-violet-100">
                                                    <Inbox className="h-6 w-6 text-slate-400" />
                                                </div>

                                                <div>

                                                    <p className="font-semibold text-slate-700">
                                                        Aucun signalement assigné
                                                    </p>

                                                    <p className="text-sm text-slate-500 mt-1">
                                                        Les nouveaux signalements apparaîtront ici lorsqu'ils vous seront attribués.
                                                    </p>

                                                </div>

                                            </div>

                                        </TableCell>

                                    </TableRow>


                                ) : (


                                    reports.map((report)=>(


                                        <TableRow
                                            key={report.id}
                                            className="hover:bg-slate-50"
                                        >



                                            <TableCell>


                                                <div className="font-semibold text-slate-800">

                                                    {report.title}

                                                </div>


                                                <div className="mt-1 text-sm text-slate-500">

                                                    {report.category}

                                                </div>


                                            </TableCell>





                                            <TableCell>

                                                <Badge
                                                    variant="secondary"
                                                    className="font-normal"
                                                >
                                                    {report.employee?.name || "-"}
                                                </Badge>

                                            </TableCell>





                                            <TableCell>


                                                <PriorityBadge
                                                    priority={
                                                        report.priority
                                                    }
                                                />


                                            </TableCell>





                                            <TableCell>


                                                <StatusBadge
                                                    status={
                                                        report.status
                                                    }
                                                />


                                            </TableCell>





                                            <TableCell
                                                className="text-center"
                                            >


                                                <Button
                                                    asChild
                                                    variant="outline"
                                                    size="sm"
                                                >

                                                    <Link
                                                        to={`/reports/${report.id}`}
                                                    >

                                                        <Eye className="mr-2 h-4 w-4"/>

                                                        Voir

                                                    </Link>


                                                </Button>


                                            </TableCell>




                                        </TableRow>


                                    ))


                                )

                            }


                        </TableBody>


                    </Table>


                </CardContent>


            </Card>



        </div>

    );

}