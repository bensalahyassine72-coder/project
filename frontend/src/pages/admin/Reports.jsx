import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
	Search,
	Inbox,
	Loader2,
	ArrowUpRight,
	FileText,
	Clock,
	CheckCircle2,
	AlertTriangle,
	BarChart3,
	Shield
} from "lucide-react";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
	CardDescription,

} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";


import StatusBadge from "../../components/StatusBadge";
import PriorityBadge from "../../components/PriorityBadge";

import {
	getReports,
	getResponseData,
	updateReportStatus,
} from "../../services/reportService";
import { getDepartments } from "@/services/adminService";
import { Badge } from "lucide-react";
const statuses = [
	"Ouvert",
	"En cours",
	"Résolu",
];


export default function AdminReports() {

	const [reports, setReports] = useState([]);
	  const [departments, setDepartments] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const [query, setQuery] = useState("");
	const [status, setStatus] = useState("Tous");
	const [saving, setSaving] = useState(null);

	useEffect(() => {

		getReports()
			.then((response) => {

				setReports(
					getResponseData(response)
				);

			})
			.catch(() => {

				setError(
					"Impossible de charger les signalements."
				);

			})
			.finally(() => {

				setLoading(false);

			});
		
		setDepartments(getDepartments());

	}, []);

	const visible = useMemo(() => {

		return reports.filter((report) => {

			const matchesStatus =
				status === "Tous" ||
				report.status === status;

			const matchesQuery = `
				${report.title}
				${report.employee?.name}
				${report.department?.name}
			`
				.toLowerCase()
				.includes(query.toLowerCase());

			return matchesStatus && matchesQuery;

		});

	}, [reports, query, status]);

	const stats = useMemo(() => {

		return {
			total: reports.length,
			open: reports.filter(
				(r) => r.status === "Ouvert"
			).length,
			progress: reports.filter(
				(r) => r.status === "En cours"
			).length,
			resolved: reports.filter(
				(r) => r.status === "Résolu"
			).length,
		};

	}, [reports]);

	const pieData = [
		{
			name: "Ouvert",
			value: stats.open,
		},
		{
			name: "En cours",
			value: stats.progress,
		},
		{
			name: "Résolu",
			value: stats.resolved,
		},
	];

	async function setReportStatus(id, newStatus) {

		setSaving(id);

		try {

			await updateReportStatus(
				id,
				newStatus
			);

			setReports((current) =>
				current.map((report) =>
					report.id === id
						? {
								...report,
								status: newStatus,
						  }
						: report
				)
			);

		} catch {

			setError(
				"Le statut n'a pas pu être mis à jour."
			);

		} finally {

			setSaving(null);

		}

	}	return (
		<div className="space-y-8">

			{/* Header */}

			<div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 p-8 text-white shadow-2xl">

				<div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-3xl"></div>

				<div className="absolute -bottom-16 left-1/3 h-56 w-56 rounded-full bg-cyan-300/10 blur-3xl"></div>

				<div className="relative flex flex-wrap items-center justify-between gap-8">

					<div>

						<div className="mb-3 inline-flex items-center rounded-full bg-white/15 px-4 py-1 text-sm backdrop-blur">

        <Shield className="mr-2 h-4 w-4" />

              Administration

            </div>

						<h1 className="mt-3 text-5xl font-extrabold">
							Tous les signalements
						</h1>

						<p className="mt-4 max-w-xl text-indigo-100">
							Suivez tous les incidents de votre entreprise,
							mettez à jour leur statut et gardez une vue
							globale sur l'activité du Help Desk.
						</p>

					</div>

					<div className="rounded-3xl bg-white/10 p-6 backdrop-blur-md">

						<div className="flex items-center gap-3">

							<div className="rounded-2xl bg-white/20 p-3">

								<BarChart3 className="h-8 w-8"/>

							</div>

							<div>

								<p className="text-sm text-indigo-100">
									Total
								</p>

								<p className="text-4xl font-bold">
									{stats.total}
								</p>

							</div>

						</div>

					</div>

				</div>

			</div>

			{/* Statistics */}

			<div className="grid gap-6 xl:grid-cols-4">

				<Card className="border-0 shadow-xl rounded-3xl">

					<CardContent className="flex items-center justify-between p-6">

						<div>

							<p className="text-sm text-slate-500">
								Signalements
							</p>

							<h2 className="mt-2 text-4xl font-bold">
								{stats.total}
							</h2>

						</div>

						<div className="rounded-2xl bg-indigo-100 p-4">

							<FileText className="h-8 w-8 text-indigo-600"/>

						</div>

					</CardContent>

				</Card>

				<Card className="border-0 shadow-xl rounded-3xl">

					<CardContent className="flex items-center justify-between p-6">

						<div>

							<p className="text-sm text-slate-500">
								Ouverts
							</p>

							<h2 className="mt-2 text-4xl font-bold text-red-600">
								{stats.open}
							</h2>

						</div>

						<div className="rounded-2xl bg-red-100 p-4">

							<AlertTriangle className="h-8 w-8 text-red-600"/>

						</div>

					</CardContent>

				</Card>

				<Card className="border-0 shadow-xl rounded-3xl">

					<CardContent className="flex items-center justify-between p-6">

						<div>

							<p className="text-sm text-slate-500">
								En cours
							</p>

							<h2 className="mt-2 text-4xl font-bold text-amber-600">
								{stats.progress}
							</h2>

						</div>

						<div className="rounded-2xl bg-amber-100 p-4">

							<Clock className="h-8 w-8 text-amber-600"/>

						</div>

					</CardContent>

				</Card>

				<Card className="border-0 shadow-xl rounded-3xl">

					<CardContent className="flex items-center justify-between p-6">

						<div>

							<p className="text-sm text-slate-500">
								Résolus
							</p>

							<h2 className="mt-2 text-4xl font-bold text-green-600">
								{stats.resolved}
							</h2>

						</div>

						<div className="rounded-2xl bg-green-100 p-4">

							<CheckCircle2 className="h-8 w-8 text-green-600"/>

						</div>

					</CardContent>

				</Card>

			</div>

			{/* Chart + Filters */}

			<div className="overflow-hidden rounded-3xl border-0 shadow-2xl">

				
        	<Card className="border-0 rounded-3xl shadow-xl">

					<CardHeader>

						<CardTitle className="flex items-center gap-2">

							<Search className="h-5 w-5 text-indigo-600"/>

							Filtres

						</CardTitle>

						<CardDescription>

							Rechercher rapidement un signalement.

						</CardDescription>

					</CardHeader>

					<CardContent className="space-y-6">

	<div className="space-y-2">

		<label className="text-sm font-medium">
			Recherche
		</label>

		<div className="relative">

			<Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"/>

			<input
				value={query}
				onChange={(e)=>setQuery(e.target.value)}
				placeholder="Titre, employé ou département..."
				className="w-full rounded-xl border border-slate-300 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
			/>

		</div>

	</div>

	

</CardContent>

				</Card>

			</div>
      			{/* Message d'erreur */}

			{error && (

				<div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-red-700 shadow-sm">

					{error}

				</div>

			)}

			{/* Table */}

			<Card className="rounded-3xl border border-slate-150 shadow-xl p-0 overflow-hidden">

                <CardHeader className="border-b bg-slate-200 rounded-t-3xl pt-2">

					<div className="flex items-center justify-between">

						<div>

							<CardTitle className="text-2xl">
								Liste des signalements
							</CardTitle>

							<CardDescription>
								Consultez et gérez tous les signalements.
							</CardDescription>

						</div>

						<div className="space-y-2">
                <Select
                  value={status}
                  onValueChange={setStatus}
                >

                  <SelectTrigger className="rounded-xl">

                    <SelectValue placeholder="Tous"/>

                  </SelectTrigger>

                  <SelectContent>

                    <SelectItem value="Tous">
                      Tous
                    </SelectItem>

                    {statuses.map((item)=>(
                      <SelectItem
                        key={item}
                        value={item}
                      >
                        {item}
                      </SelectItem>
                    ))}

                  </SelectContent>

                </Select>

              </div>

					</div>

				</CardHeader>

				<CardContent className="p-0">

					{loading ? (

						<div className="flex h-80 items-center justify-center gap-3">

							<Loader2 className="h-6 w-6 animate-spin text-indigo-600"/>

							<span className="text-slate-500">
								Chargement...
							</span>

						</div>

					) : visible.length === 0 ? (

						<div className="flex flex-col items-center justify-center py-20">

							<div className="rounded-full bg-slate-100 p-6">

								<Inbox className="h-10 w-10 text-slate-400"/>

							</div>

							<h3 className="mt-6 text-xl font-semibold">
								Aucun signalement
							</h3>

							<p className="mt-2 text-slate-500">
								Aucun résultat ne correspond aux filtres.
							</p>

						</div>

					) : (

						<div className="overflow-x-auto">

							<table className="w-full">

								<thead>

									<tr className="border-b bg-slate-50 text-left text-xs uppercase tracking-wider text-slate-500">

										<th className="px-6 py-4">
											Signalement
										</th>

										<th className="px-6 py-4">
											Employé
										</th>

										<th className="px-6 py-4">
											Département
										</th>

										<th className="px-6 py-4">
											Priorité
										</th>

										<th className="px-6 py-4">
											Statut
										</th>

										<th className="px-6 py-4 text-right">
											Action
										</th>

									</tr>

								</thead>

								<tbody>

									{visible.map((report) => (

										<tr
											key={report.id}
											className="border-b transition-all hover:bg-indigo-50/40"
										>

											<td className="px-6 py-5">

												<div>

													<p className="font-semibold text-slate-800">

														{report.title}

													</p>

													<p className="mt-1 text-sm text-slate-500">

														{report.category}

													</p>

												</div>

											</td>

											<td className="px-6 py-5">

												<div>

													<p className="font-medium">

													{report.employee?.name ?? "—"}

													</p>

													<p className="text-sm text-slate-500">

														{report.employee?.email}

													</p>

												</div>

											</td>

											<td className="px-6 py-5">

												<p className="font-medium">

													{report.department?.name || "—"}

												</p>

											</td>

											<td className="px-6 py-5">

												<PriorityBadge priority={report.priority}/>

											</td>

											<td className="px-6 py-5">

												<div className="flex items-center gap-3">

													<StatusBadge status={report.status}/>

													

													{saving===report.id&&(

														<Loader2 className="h-4 w-4 animate-spin text-indigo-600"/>

													)}

												</div>

											</td>

											<td className="px-6 py-5 text-right">

												<Button
													asChild
													size="sm"
													className="rounded-xl"
												>

													<Link to={`/reports/${report.id}`}>

														Voir

														<ArrowUpRight className="ml-2 h-4 w-4"/>

													</Link>

												</Button>

											</td>

										</tr>

									))}

								</tbody>

							</table>

						</div>

					)}

				</CardContent>

			</Card>

		</div>

	);

}