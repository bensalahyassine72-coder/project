import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import DashboardCard from "../../components/DashboardCard";
import StatusBadge from "../../components/StatusBadge";

import {
  getDashboard,
  getReportsAssigned,
  getResponseData,
} from "../../services/reportService";
import { Button } from "@/components/ui/button";
import {
  ClipboardList,
  FolderOpen,
  Clock3,
  CheckCircle2,
  Plus,
  Inbox,
  AlertCircle,
  RotateCw,
     PieChart as PieChartIcon,
       BarChart3,
       Activity,

} from "lucide-react";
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


const cards = [
  {
    title: "Signalements assignés",
    key: "my_reports",
    color: "bg-teal-600",
    icon: ClipboardList,
  },
  {
    title: "Ouverts",
    key: "open",
    color: "bg-sky-600",
    icon: FolderOpen,
  },
  {
    title: "En cours",
    key: "in_progress",
    color: "bg-amber-500",
    icon: Clock3,
  },
  {
    title: "Résolus",
    key: "resolved",
    color: "bg-emerald-600",
    icon: CheckCircle2,
  },
];
const COLORS = [
"#ef4444",
"#f59e0b",
"#22c55e",
"#3b82f6",
];

function StatCardSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <div className="h-9 w-9 rounded-lg bg-slate-200" />
      <div className="mt-4 h-3 w-20 rounded bg-slate-200" />
      <div className="mt-2 h-6 w-12 rounded bg-slate-200" />
    </div>
  );
}

function ReportRowSkeleton() {
  return (
    <div className="flex items-center justify-between gap-4 px-6 py-4">
      <div className="min-w-0 flex-1 space-y-2">
        <div className="h-4 w-1/3 animate-pulse rounded bg-slate-200" />
        <div className="h-3 w-1/4 animate-pulse rounded bg-slate-100" />
      </div>
      <div className="h-6 w-20 animate-pulse rounded-full bg-slate-200" />
    </div>
  );
}

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [reports, setReports] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
      const [period, setPeriod] = useState("week");
    const [chartData, setChartData] = useState([]);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setError("");
    setLoading(true);

    try {
      const [dashboardResponse, reportsResponse] =
        await Promise.all([
          getDashboard(),
          getReportsAssigned(),
        ]);

      setStats(getResponseData(dashboardResponse));

      setReports(
        getResponseData(reportsResponse).slice(0, 5)
      );
    } catch {
      setError(
        "Impossible de charger votre tableau de bord. Veuillez actualiser la page et réessayer."
      );
    } finally {
      setLoading(false);
    }
  }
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
            },{
             priority:"Critique",
                count:filteredReports.filter(r=>r.priority==="Critique").length,
            }
            ];


  return (
    <div className="mx-auto max-w-7xl space-y-8 pb-12">

      {/* En-tête */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-600 p-8 text-white shadow-2xl">

                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
                <div className="absolute -bottom-12 left-20 h-52 w-52 rounded-full bg-white/5" />

                <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm font-medium backdrop-blur">
              <ClipboardList className="h-4 w-4" />
              Employé
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight">
              Tableau de bord
            </h1>

            <p className="mt-2 text-white/80">
              Suivez vos signalements et leur évolution.
            </p>

          </div>

          <Button
            asChild
            size="lg"
            className="bg-white text-teal-700 shadow-lg hover:bg-slate-100"
          >
            <Link to="/reports/create">
              <Plus className="mr-2 h-5 w-5" />
              Nouveau signalement
            </Link>
          </Button>

        </div>

      </div>

      {/* Message d'erreur */}
      {error ? (
        <div className="flex flex-col items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-5 text-red-700 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
            <p>{error}</p>
          </div>

          <button
            onClick={load}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-red-300 bg-white px-3 py-1.5 text-sm font-semibold text-red-700 transition-colors hover:bg-red-100"
          >
            <RotateCw className="h-3.5 w-3.5" />
            Réessayer
          </button>
        </div>
      ) : (
        <>

          {/* Cartes statistiques */}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {loading || !stats
              ? cards.map((card) => (
                  <StatCardSkeleton key={card.key} />
                ))
              : cards.map((card) => (
                  <DashboardCard
                    key={card.key}
                    title={card.title}
                    value={stats[card.key] ?? 0}
                    color={card.color}
                    icon={card.icon}
                  />
                ))}
          </div>
          {}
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
                                Nombre de Signalements assignés cette semaine.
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

          {/* Signalements récents */}
          <Card className="rounded-3xl border border-slate-200 shadow-xl p-0 overflow-hidden">

                <CardHeader className="border-b bg-slate-200 rounded-t-3xl pt-2">
                    <CardTitle className="text-2xl font-bold ">

            Mes signalements
        </CardTitle>
                <CardDescription>
                  Les derniers  5 signalements
                </CardDescription>
       

    </CardHeader>

    <CardContent>

        {loading ? (

            <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, i) => (
                    <ReportRowSkeleton key={i} />
                ))}
            </div>

        ) : reports.length ? (

            <div className="space-y-5">

                {reports.map((report, index) => (

                    <Link
                        key={report.id}
                        to={`/reports/${report.id}`}
                        className="flex items-start gap-4 rounded-xl p-2 transition hover:bg-slate-50"
                    >

                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold">
                            {index + 1}
                        </div>

                        <div className="flex-1">

                            <div className="flex items-center justify-between">

                                <h4 className="font-semibold text-slate-900">
                                    {report.title}
                                </h4>

                                <StatusBadge status={report.status} />

                            </div>

                            <p className="mt-1 text-sm text-slate-500">
                                {report.category}
                            </p>

                            <p className="mt-1 text-xs text-slate-400">
                                {new Date(report.created_at).toLocaleDateString("fr-FR")}
                            </p>

                        </div>

                    </Link>

                ))}

            </div>

        ) : (

            <div className="flex flex-col items-center gap-3 py-10">

                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
                    <Inbox className="h-6 w-6 text-slate-400" />
                </div>

                <p className="font-medium text-slate-500">
                    Aucun signalement pour le moment.
                </p>

                <Button asChild>

                    <Link to="/reports/create">
                        <Plus className="mr-2 h-4 w-4" />
                        Créer un signalement
                    </Link>

                </Button>

            </div>

        )}

    </CardContent>

</Card>
        </>
      )}
    </div>
  );
}