import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import DashboardCard from "../../components/DashboardCard";
import StatusBadge from "../../components/StatusBadge";

import {
    getAssignedReports,
    getResponseData,
} from "../../services/reportService";

import {
    ClipboardList,
    FolderOpen,
    Settings,
    CheckCircle,
      PieChart as PieChartIcon,
       BarChart3,
       Activity,

} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  AreaChart,
  Area,
} from "recharts";
const COLORS = [
"#ef4444",
"#f59e0b",
"#22c55e",
"#3b82f6",
];

export default function ChefDashboard() {
    const [reports, setReports] = useState([]);
    const [period, setPeriod] = useState("week");
    const [chartData, setChartData] = useState([]);

    useEffect(() => {
        loadReports();
    }, []);

    async function loadReports() {
        try {
            const response = await getAssignedReports();
            setReports(getResponseData(response));
        } catch (error) {
            console.error(error);
        }
    }

    const stats = {
        total: reports.length,
        open: reports.filter((r) => r.status === "Open").length,
        progress: reports.filter((r) => r.status === "In Progress").length,
        resolved: reports.filter((r) => r.status === "Resolved").length,
    };
    useEffect(() => {
    buildChart(period);
}, [period, reports]);

    const filteredReports = reports.filter((report) => {
        const created = new Date(report.created_at);
        const today = new Date();

        let days = 7;

        switch (period) {
            case "month":
            days = 30;
            break;
            case "3months":
            days = 90;
            break;
            case "year":
            days = 365;
            break;
            default:
            days = 7;
        }

        const limit = new Date();
        limit.setDate(today.getDate() - days);

        return created >= limit;
        });

        function buildChart(period) {
            const today = new Date();

            let days = 7;

            switch (period) {
                case "month":
                    days = 30;
                    break;
                case "3months":
                    days = 90;
                    break;
                case "year":
                    days = 365;
                    break;
                default:
                    days = 7;
            }

            const result = [];

            for (let i = days - 1; i >= 0; i--) {
                const date = new Date(today);
                date.setDate(today.getDate() - i);

                const label =
                    period === "year"
                        ? date.toLocaleDateString("fr-FR", {
                            month: "short",
                        })
                        : date.toLocaleDateString("fr-FR", {
                            day: "2-digit",
                            month: "short",
                        });

                const data = reports.filter((report) => {
                    const created = new Date(report.created_at);

                    return (
                        created.getFullYear() === date.getFullYear() &&
                        created.getMonth() === date.getMonth() &&
                        created.getDate() === date.getDate()
                    );
                });

                result.push({
                    day: label,
                    reports: data.length,
                });
            }
        
            setChartData(result);
        }
        const statusData=[
            {
                name:"Ouvert",
                value:filteredReports.filter(r=>r.status==="Ouvert").length,
            },
            {
                name:"En cours",
                value:filteredReports.filter(r=>r.status==="En cours").length,
            },
            {
                name:"Résolu",
                value:filteredReports.filter(r=>r.status==="Résolu").length,
            },
            ];

            const priorityData=[
            {
                priority:"Faible",
                count:filteredReports.filter(r=>r.priority==="Faible").length,
            },
            {
                priority:"Moyenne",
                count:filteredReports.filter(r=>r.priority==="Moyenne").length,
            },
            {
                priority:"Élevée",
                count:filteredReports.filter(r=>r.priority==="Élevée").length,
            },
            {
                priority:"Critique",
                count:filteredReports.filter(r=>r.priority==="Critique").length,
            },
            ];

    return (
        <div className="mx-auto max-w-7xl space-y-8">

            {/* En-tête */}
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

                        <h1 className="text-4xl font-extrabold">

                            Tableau de bord

                        </h1>

                        <p className="mt-3 max-w-xl text-white/80">

                            Gérez les signalements de votre département, assignez les tâches
                            et suivez leur progression.

                        </p>

                    </div>

                    <Button
                        asChild
                        size="lg"
                        className="bg-white text-cyan-700 hover:bg-slate-100"
                    >
                        <Link to="/chef/AssignedReports">
                            Voir les signalements
                        </Link>
                    </Button>

                </div>

            </div>

            {/* Cartes statistiques */}
            <div className="grid gap-4 md:grid-cols-4">

                <DashboardCard
                    title="Attribués"
                    value={stats.total}
                    color="bg-indigo-600"
                    icon={ClipboardList}
                />

                <DashboardCard
                    title="Ouverts"
                    value={stats.open}
                    color="bg-sky-600"
                    icon={FolderOpen}
                />

                <DashboardCard
                    title="En cours"
                    value={stats.progress}
                    color="bg-amber-500"
                    icon={Settings}
                />

                <DashboardCard
                    title="Résolus"
                    value={stats.resolved}
                    color="bg-green-600"
                    icon={CheckCircle}
                />
            </div>

            <div>
                <Card className="shadow-lg">
                        <CardHeader>
                            <CardTitle
                            >Période</CardTitle>
                            <CardDescription>
                                Choisissez la période à afficher.
                            </CardDescription>
                        </CardHeader>

                        <CardContent>

                            <Select
                                value={period}
                                onValueChange={setPeriod}
                            >
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>

                                <SelectContent>
                                    <SelectItem value="week">
                                        📅 Dernière semaine
                                    </SelectItem>

                                    <SelectItem value="month">
                                        📅 Dernier mois
                                    </SelectItem>

                                    <SelectItem value="3months">
                                        📅 3 derniers mois
                                    </SelectItem>

                                    <SelectItem value="year">
                                        📅 Cette année
                                    </SelectItem>
                                </SelectContent>
                            </Select>

                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    
                        <Card className="shadow-lg rounded-3xl border border-slate-200 shadow-xl p-0 overflow-hidden">
                        <CardHeader className="border-b bg-slate-200 rounded-t-3xl pt-2 flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>Signalements par statut</CardTitle>
                            <CardDescription>
                            Répartition actuelle des signalements.
                            </CardDescription>
                        </div>
                        <PieChartIcon className="h-6 w-6 text-slate-500" />
                        </CardHeader>

                        <CardContent>
                        <ResponsiveContainer
                            width="100%"
                            height={320}
                        >
                            <PieChart>
                            <Pie
                                data={statusData}
                                dataKey="value"
                                nameKey="name"
                                outerRadius={110}
                                innerRadius={60}
                                paddingAngle={5}
                                label
                            >
                                {statusData.map((entry, index) => (
                                <Cell
                                    key={index}
                                    fill={COLORS[index % COLORS.length]}
                                />
                                ))}
                            </Pie>

                            <Tooltip />
                            <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                        </CardContent>
                    </Card>

                    <Card className="shadow-lg rounded-3xl border border-slate-200 shadow-xl p-0 overflow-hidden">
                        <CardHeader className="border-b bg-slate-200 rounded-t-3xl pt-2 flex flex-row items-center justify-between">
                    
                        <div>
                            <CardTitle>Priorité des signalements</CardTitle>
                            <CardDescription>
                            Répartition par niveau de priorité.
                            </CardDescription>
                        </div>

                        <BarChart3 className="h-6 w-6 text-slate-500" />
                        </CardHeader>

                        <CardContent>
                        <ResponsiveContainer
                            width="100%"
                            height={320}
                        >
                            <BarChart data={priorityData}>
                            <CartesianGrid strokeDasharray="3 3" />

                            <XAxis dataKey="priority" />

                            <YAxis />

                            <Tooltip />

                            <Bar
                                dataKey="count"
                                radius={[8, 8, 0, 0]}
                            >
                                <Cell fill="#22c55e" />
                                <Cell fill="#eca60f" />
                                <Cell fill="#f5420b" />
                                <Cell fill="#e71212"/>
                            </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                        </CardContent>
                    </Card>

                    </div>
                    <div >

                        <Card className="shadow-lg rounded-3xl border border-slate-200 shadow-xl p-0 overflow-hidden">
                        <CardHeader className="border-b bg-slate-200 rounded-t-3xl pt-2 flex flex-row items-center justify-between">
                        
                            <div>
                            <CardTitle>Activité des signalements</CardTitle>
                            <CardDescription>
                                Nombre de signalements créés cette semaine.
                            </CardDescription>
                            </div>

                            <Activity className="h-6 w-6 text-slate-500" />
                        </CardHeader>

                        <CardContent>
                            <ResponsiveContainer
                            width="100%"
                            height={320}
                            >
                            <AreaChart data={chartData}>
                                <defs>
                                <linearGradient
                                    id="reportsGradient"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                    offset="5%"
                                    stopColor="#4f46e5"
                                    stopOpacity={0.8}
                                    />
                                    <stop
                                    offset="95%"
                                    stopColor="#4f46e5"
                                    stopOpacity={0.05}
                                    />
                                </linearGradient>
                                </defs>

                                <CartesianGrid strokeDasharray="3 3" />

                                <XAxis dataKey="day" />

                                <YAxis />

                                <Tooltip />

                                <Area
                                type="monotone"
                                dataKey="reports"
                                stroke="#4f46e5"
                                strokeWidth={3}
                                fill="url(#reportsGradient)"
                                />
                            </AreaChart>
                            </ResponsiveContainer>
                        </CardContent>
                        </Card>


                    
                    </div>

            {/* Derniers signalements */}
            <Card className="shadow-lg rounded-3xl border border-slate-200 shadow-xl p-0 overflow-hidden">
                        <CardHeader className="border-b bg-slate-200 rounded-t-3xl pt-2   items-center justify-between">
        <CardTitle>Activité récente</CardTitle>
        <CardDescription>
            Derniers signalements attribués.
        </CardDescription>
    </CardHeader>

    <CardContent>

        <div className="space-y-5">

            {reports.slice(0,5).map((report,index)=>(

                <Link
                    key={report.id}
                    to={`/reports/${report.id}`}
                    className="flex gap-4"
                >

                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold">

                        {index+1}

                    </div>

                    <div className="flex-1">

                        <div className="flex justify-between">

                            <h4 className="font-semibold">

                                {report.title}

                            </h4>

                            <StatusBadge status={report.status}/>

                        </div>

                        <p className="text-sm text-slate-500">

                            {report.employee?.name}

                        </p>

                    </div>

                </Link>

            ))}

        </div>

    </CardContent>
</Card>

        </div>
    );
}