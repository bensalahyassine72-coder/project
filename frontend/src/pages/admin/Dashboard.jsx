import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  UserCog,
  ClipboardList,
  AlertCircle,
  Activity,
  PieChart as PieChartIcon,
  BarChart3,
  Plus,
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
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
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
import {
  getDashboard,
  getReports,
  getResponseData,
} from "../../services/reportService";
import { Shield } from "lucide-react";

const COLORS = [
"#ef4444",
"#f59e0b",
"#22c55e",
"#3b82f6",
];

const cards = [
  {
    title: "Employés",
    key: "employees",
    icon: Users,
    color: "text-blue-600",
    bg: "bg-blue-100",
  },
  {
    title: "Chefs",
    key: "chefs",
    icon: UserCog,
    color: "text-violet-600",
    bg: "bg-violet-100",
  },
  {
    title: "Signalements",
    key: "reports",
    icon: ClipboardList,
    color: "text-cyan-600",
    bg: "bg-cyan-100",
  },
  {
    title: "Départements",
    key: "departments",
    icon: AlertCircle,
    color: "text-orange-600",
    bg: "bg-orange-100",
  },
];

export default function AdminDashboard() {
const [stats,setStats]=useState(null);
const [reports,setReports]=useState([]);
const [loading,setLoading]=useState(true);
const [period, setPeriod] = useState("week");
const [chartData, setChartData] = useState([]);

useEffect(()=>{
  Promise.all([
  getDashboard(),
  getReports(),
  ]).then(([dashboard,reports])=>{
  setStats(getResponseData(dashboard));
  setReports(getResponseData(reports));
  }).finally(()=>{
  setLoading(false);
  });
},[]);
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

if(loading){
return(
  <div className="space-y-6 p-6">
    <Skeleton className="h-10 w-72"/>
    <div className="grid gap-6 lg:grid-cols-4">
      {[1,2,3,4].map((i)=>(
      <Skeleton key={i} className="h-40 rounded-xl"/>
      ))}
    </div>
    <Skeleton className="h-[350px] rounded-xl"/>
    <Skeleton className="h-[350px] rounded-xl"/>
  </div>
);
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



return(
  <div className="space-y-8 p-6">

    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-600 p-8 text-white shadow-2xl">

  {/* Decorative circles */}
  <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10"></div>
  <div className="absolute -bottom-14 left-20 h-52 w-52 rounded-full bg-white/5"></div>

  <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

    <div>

         <div className="mb-3 inline-flex items-center rounded-full bg-white/15 px-4 py-1 text-sm backdrop-blur">

        <Shield className="mr-2 h-4 w-4" />

              Administration

            </div>

      <h1 className="text-4xl font-extrabold tracking-tight">
        Tableau de bord
      </h1>

    
    </div>

    <Button
      asChild
      size="lg"
      className="bg-white text-indigo-600 shadow-lg hover:bg-slate-100"
    >
      <Link to="/admin/users">
        <Plus className="mr-2 h-5 w-5" />
        Ajouter un employé
      </Link>
    </Button>

  </div>

</div>

<div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
  {cards.map((card) => {
    const Icon = card.icon;

    return (
      <Card
        key={card.key}
        className="rounded-2xl border border-slate-200 bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
      >
        <CardContent className="p-6">
          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm font-medium text-slate-500">
                {card.title}
              </p>

              <h2 className="mt-3 text-4xl font-bold text-slate-900">
                {stats?.[card.key] ?? 0}
              </h2>
            </div>

            <div
              className={`flex h-14 w-14 items-center justify-center rounded-2xl ${card.bg}`}
            >
              <Icon className={`h-7 w-7 ${card.color}`} />
            </div>

          </div>
        </CardContent>
      </Card>
    );
  })}
</div>
<div>
  <Card className="shadow-lg">
          <CardHeader>
              <CardTitle>Période</CardTitle>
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
        <Card className="rounded-3xl border border-slate-150 shadow-xl p-0 overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between border-b bg-slate-200 rounded-t-3xl pt-2">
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

       <Card className="rounded-3xl border border-slate-150 shadow-xl p-0 overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between border-b bg-slate-200 rounded-t-3xl pt-2">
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

         <Card className="rounded-3xl border border-slate-150 shadow-xl p-0 overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between border-b bg-slate-200 rounded-t-3xl pt-2">
        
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
           
      <div >

         <Card className="rounded-3xl border border-slate-150 shadow-xl p-0 overflow-hidden">
        <CardHeader className="border-b bg-slate-200 rounded-t-3xl pt-2">
            <CardTitle>Activité récente</CardTitle>
            <CardDescription>
              Dernières actions sur la plateforme.
            </CardDescription>
          </CardHeader>

          <CardContent>

            <div className="space-y-5">

              {reports.slice(0, 5).map((report, index) => (

                <div
                  key={report.id}
                  className="flex items-start gap-4"
                >

                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-bold">
                    {index + 1}
                  </div>

                  <div className="flex-1">

                    <div className="flex items-center justify-between">

                      <h4 className="font-semibold text-slate-900">
                        {report.title}
                      </h4>

                      <span className="text-xs text-slate-400">
                        #{report.id}
                      </span>

                    </div>

                    <p className="mt-1 text-sm text-slate-500">
                      {report.employee?.name} a créé un nouveau signalement dans le département{" "}
                      <span className="font-medium">
                        {report.department?.name}
                      </span>.
                    </p>

                  </div>

                </div>

              ))}

            </div>

          </CardContent>
        </Card>
      </div>

    </div>
  );
}