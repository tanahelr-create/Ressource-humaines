import DashboardLayout from "../../components/layout/DashboardLayout";

function Documents({ menuItems, user }) {
  const documents = [
    {
      name: "Attestation de travail",
      type: "PDF",
      date: "05 août 2026",
      status: "Disponible",
    },
    {
      name: "Certificat administratif",
      type: "PDF",
      date: "20 juillet 2026",
      status: "Disponible",
    },
    {
      name: "Fiche de renseignement",
      type: "PDF",
      date: "12 juillet 2026",
      status: "Disponible",
    },
  ];

  return (
    <DashboardLayout
      menuItems={menuItems}
      pageTitle="Mes documents"
      pageDescription="Consultez vos documents administratifs"
      userName={user.name}
      userRole={user.role}
      userInitials={user.initials}
    >

      <div className="space-y-6">

        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Mes documents
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Retrouvez ici vos documents administratifs.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">

          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead className="border-b border-slate-100 bg-slate-50">
                <tr>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500">
                    Document
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold text-slate-500">
                    Type
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold text-slate-500">
                    Date
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold text-slate-500">
                    Statut
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold text-slate-500">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">

                {documents.map((document, index) => (
                  <tr key={index} className="hover:bg-slate-50">

                    <td className="px-6 py-4 text-sm font-medium text-slate-800">
                      {document.name}
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-500">
                      {document.type}
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-500">
                      {document.date}
                    </td>

                    <td className="px-6 py-4">

                      <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                        {document.status}
                      </span>

                    </td>

                    <td className="px-6 py-4">

                      <button
                        type="button"
                        className="text-sm font-semibold text-[#8E2B83] hover:text-[#351B6B]"
                      >
                        Consulter
                      </button>

                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </DashboardLayout>
  );
}

export default Documents;