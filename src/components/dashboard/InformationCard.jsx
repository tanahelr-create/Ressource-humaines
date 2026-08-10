function InformationCard() {
  const information = [
    {
      title: "Mise à jour administrative",
      description:
        "Une nouvelle information concernant les dossiers du personnel est disponible.",
      date: "Aujourd'hui",
    },
    {
      title: "Réunion du personnel",
      description:
        "Une réunion du personnel est prévue prochainement.",
      date: "10 août 2026",
    },
    {
      title: "Documents RH",
      description:
        "Pensez à vérifier régulièrement vos documents administratifs.",
      date: "08 août 2026",
    },
  ];

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">

      <div className="mb-5">

        <h2 className="font-bold text-slate-900">
          Informations importantes
        </h2>

        <p className="mt-1 text-xs text-slate-500">
          Actualités et informations RH
        </p>

      </div>

      <div className="space-y-4">

        {information.map((item, index) => (
          <div
            key={index}
            className="rounded-xl bg-slate-50 p-4"
          >

            <div className="flex items-start gap-3">

              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#8E2B83]/10 text-sm">
                📢
              </div>

              <div className="min-w-0">

                <div className="flex flex-wrap items-center justify-between gap-2">

                  <h3 className="text-sm font-semibold text-slate-800">
                    {item.title}
                  </h3>

                  <span className="text-[11px] text-slate-400">
                    {item.date}
                  </span>

                </div>

                <p className="mt-1 text-xs leading-5 text-slate-500">
                  {item.description}
                </p>

              </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default InformationCard;