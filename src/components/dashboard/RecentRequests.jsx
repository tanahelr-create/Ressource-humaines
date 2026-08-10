function RecentRequests() {
  const requests = [
    {
      title: "Demande de congé annuel",
      date: "12 août 2026",
      status: "En attente",
    },
    {
      title: "Demande de document administratif",
      date: "08 août 2026",
      status: "Validée",
    },
    {
      title: "Mise à jour du dossier personnel",
      date: "02 août 2026",
      status: "Traitée",
    },
  ];

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">

      <div className="mb-5 flex items-center justify-between">

        <div>
          <h2 className="font-bold text-slate-900">
            Mes dernières demandes
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Suivi de vos dernières démarches
          </p>
        </div>

        <button
          type="button"
          className="text-xs font-semibold text-[#8E2B83] transition hover:text-[#351B6B]"
        >
          Voir tout
        </button>

      </div>

      <div className="divide-y divide-slate-100">

        {requests.map((request, index) => (
          <div
            key={index}
            className="flex items-center justify-between gap-4 py-4"
          >

            <div className="min-w-0">

              <p className="truncate text-sm font-semibold text-slate-800">
                {request.title}
              </p>

              <p className="mt-1 text-xs text-slate-400">
                {request.date}
              </p>

            </div>

            <span
              className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                request.status === "Validée"
                  ? "bg-green-50 text-green-700"
                  : request.status === "Traitée"
                    ? "bg-blue-50 text-blue-700"
                    : "bg-amber-50 text-amber-700"
              }`}
            >
              {request.status}
            </span>

          </div>
        ))}

      </div>

    </div>
  );
}

export default RecentRequests;