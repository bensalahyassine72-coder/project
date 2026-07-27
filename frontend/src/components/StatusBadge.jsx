const styles = {
  Ouvert: {
    badge:
      "bg-red-100 text-red-700 border border-red-200",
    dot: "bg-red-500",
  },

  "En cours": {
    badge:
      "bg-amber-100 text-amber-800 border border-amber-200",
    dot: "bg-amber-500",
  },

  Résolu: {
    badge:
      "bg-emerald-100 text-emerald-700 border border-emerald-200",
    dot: "bg-emerald-500",
  },

  Fermé: {
    badge:
      "bg-slate-100 text-slate-700 border border-slate-200",
    dot: "bg-slate-500",
  },
};

export default function StatusBadge({ status = "Ouvert" }) {
  const current = styles[status] || styles.Ouvert;

  return (
    <span
      className={`
        inline-flex items-center gap-2
        rounded-full
        px-3 py-1
        text-xs font-semibold
        transition-all duration-200
        hover:scale-105
        ${current.badge}
      `}
    >
      <span
        className={`h-2 w-2 rounded-full ${current.dot}`}
      />

      {status}
    </span>
  );
}