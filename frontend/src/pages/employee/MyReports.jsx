import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import StatusBadge from "../../components/StatusBadge";
import { getReports, getResponseData } from "../../services/reportService";
import PriorityBadge from "../../components/PriorityBadge";
import { Button } from "@/components/ui/button";
import { Plus ,ClipboardList} from "lucide-react";

export default function MyReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("tout");

  useEffect(() => {
    getReports()
      .then((response) => {
        setReports(getResponseData(response));
      })
      .catch(() => {
        setError("Impossible de charger vos signalements.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const visibleReports = useMemo(
    () =>
      reports.filter(
        (report) =>
          (status === "tout" || report.status === status) &&
          `${report.title} ${report.category}`
            .toLowerCase()
            .includes(query.toLowerCase())
      ),
    [reports, query, status]
  );

  return (
    <div className="mx-auto max-w-7xl space-y-6">

      {/* En-tête */}
     <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-600 p-8 text-white shadow-2xl">

  {/* Decorative circles */}
  <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10"></div>
  <div className="absolute -bottom-14 left-20 h-52 w-52 rounded-full bg-white/5"></div>

  <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

                    <div>

                    <div  className="mb-3 inline-flex items-center rounded-full bg-white/15 px-4 py-1 text-sm backdrop-blur">

                        <ClipboardList className="mr-2 h-4 w-4" />

                        Chef de département

                    </div>

                    <h1 className="text-4xl font-extrabold tracking-tight">

                      Mes signalements

                    </h1>

                    <p className="mt-3 max-w-2xl text-white/80">
                      Recherchez et suivez l'état d'avancement de vos demandes.

                    </p>

                    </div>

                    <Button
                    asChild
                    size="lg"
                    className="bg-white text-cyan-700 shadow-lg hover:bg-slate-100"
                    >
                    <Link to="/reports/create">
                  <Plus className="mr-2 h-5 w-5" />
                  Nouveau signalement

                    </Link>
                    </Button>

                </div>

                </div>

      {/* Filtres */}
      <div className="flex flex-col gap-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200 sm:flex-row">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher un signalement..."
          className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2"
        >
          <option>tout</option>
          <option>Ouvert</option>
          <option>En cours</option>
          <option>Résolu</option>
        </select>
      </div>

      {/* Chargement */}
      {loading ? (
        <div className="p-6 text-slate-500">
          Chargement des signalements...
        </div>
      ) : error ? (

        /* Erreur */
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
          {error}
        </div>

      ) : (

        /* Tableau */

        <div className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200">

          <div className="hidden grid-cols-[minmax(0,2fr)_1fr_1fr_1fr_auto] gap-4 border-b border-slate-150 bg-slate-200 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 md:grid">
            <span>Signalement</span>
            <span>Priorité</span>
            <span>Statut</span>
            <span>Date</span>
            <span></span>
          </div>

          {visibleReports.length ? (
            <div className="divide-y divide-slate-100">

              {visibleReports.map((report) => (
                <div
                  key={report.id}
                  className="grid gap-3 px-6 py-4 md:grid-cols-[minmax(0,2fr)_1fr_1fr_1fr_auto] md:items-center md:gap-4"
                >
                  <div>
                    <p className="font-semibold text-slate-800">
                      {report.title}
                    </p>

                    <p className="text-sm text-slate-500">
                      {report.category}
                    </p>
                  </div>

                  <span className="text-sm font-medium text-slate-600">
                    <PriorityBadge
                                                                        priority={
                                                                            report.priority
                                                                        }
                                                                    />
                  </span>

                  <div>
                    <StatusBadge status={report.status} />
                  </div>

                  <span className="text-sm text-slate-500">
                    {new Date(report.created_at).toLocaleDateString("fr-FR")}
                  </span>

                  <Link
                    to={`/reports/${report.id}`}
                    className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
                  >
                    Voir →
                  </Link>
                </div>
              ))}

            </div>
          ) : (
            <div className="px-6 py-12 text-center text-slate-500">
              Aucun signalement ne correspond à votre recherche.
            </div>
          )}

        </div>
      )}
    </div>
  );
}