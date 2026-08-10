import { useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { adminRhMenu } from "../../config/menus";
import { establishments } from "../../config/establishments";

function Employees() {
  // ==============================
  // FILTRES
  // ==============================

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [establishmentFilter, setEstablishmentFilter] = useState("");

  // ==============================
  // UTILISATEUR CONNECTÉ
  // ==============================

  const user = {
    name: "Administrateur RH",
    role: "Administration des ressources humaines",
    initials: "RH",
  };

  // ==============================
  // DONNÉES TEMPORAIRES
  // ==============================

  const employees = [
    {
      matricule: "PE-001",
      name: "Jean Rakoto",
      type: "PE",
      establishmentId: 1,
      status: "Actif",
    },

    {
      matricule: "PE-002",
      name: "Paul Randriamampianina",
      type: "PE",
      establishmentId: 2,
      status: "Actif",
    },

    {
      matricule: "PAT-001",
      name: "Marie Randria",
      type: "PAT",
      establishmentId: 13,
      status: "Actif",
    },

    {
      matricule: "PAT-002",
      name: "Andry Rakoto",
      type: "PAT",
      establishmentId: 12,
      status: "Actif",
    },

    {
      matricule: "PE-003",
      name: "Sarah Razafindrakoto",
      type: "PE",
      establishmentId: 4,
      status: "En congé",
    },
  ];

  // ==============================
  // FILTRAGE DES EMPLOYÉS
  // ==============================

  const filteredEmployees = employees.filter((employee) => {
    const searchValue = search.toLowerCase().trim();

    const matchesSearch =
      employee.name.toLowerCase().includes(searchValue) ||
      employee.matricule.toLowerCase().includes(searchValue);

    const matchesType =
      typeFilter === "" ||
      employee.type === typeFilter;

    const matchesEstablishment =
      establishmentFilter === "" ||
      employee.establishmentId === Number(establishmentFilter);

    return (
      matchesSearch &&
      matchesType &&
      matchesEstablishment
    );
  });

  // ==============================
  // AFFICHAGE
  // ==============================

  return (
    <DashboardLayout
      menuItems={adminRhMenu}
      pageTitle="Gestion des employés"
      pageDescription="Gestion du personnel de l'Université de Mahajanga"
      userName={user.name}
      userRole={user.role}
      userInitials={user.initials}
    >

      <div className="space-y-6">

        {/* =====================================
            EN-TÊTE
        ===================================== */}

        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Employés
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Consultez et gérez l'ensemble du personnel
            de l'université.
          </p>
        </div>


        {/* =====================================
            RECHERCHE ET FILTRES
        ===================================== */}

        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100">

          <div className="grid gap-4 md:grid-cols-3">

            {/* RECHERCHE */}

            <div>

              <label
                htmlFor="employee-search"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Rechercher
              </label>

              <input
                id="employee-search"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Nom ou matricule..."
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#8E2B83] focus:ring-2 focus:ring-[#8E2B83]/10"
              />

            </div>


            {/* TYPE DE PERSONNEL */}

            <div>

              <label
                htmlFor="employee-type"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Type de personnel
              </label>

              <select
                id="employee-type"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#8E2B83] focus:ring-2 focus:ring-[#8E2B83]/10"
              >

                <option value="">
                  Tous
                </option>

                <option value="PE">
                  PE
                </option>

                <option value="PAT">
                  PAT
                </option>

              </select>

            </div>


            {/* ÉTABLISSEMENT */}

            <div>

              <label
                htmlFor="employee-establishment"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Établissement
              </label>

              <select
                id="employee-establishment"
                value={establishmentFilter}
                onChange={(e) =>
                  setEstablishmentFilter(e.target.value)
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#8E2B83] focus:ring-2 focus:ring-[#8E2B83]/10"
              >

                <option value="">
                  Tous les établissements
                </option>

                {establishments.map((establishment) => (
                  <option
                    key={establishment.id}
                    value={establishment.id}
                  >
                    {establishment.code} — {establishment.name}
                  </option>
                ))}

              </select>

            </div>

          </div>

        </div>


        {/* =====================================
            TABLEAU DES EMPLOYÉS
        ===================================== */}

        <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">


          {/* EN-TÊTE DU TABLEAU */}

          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">

            <div>

              <h2 className="text-base font-semibold text-slate-800">
                Liste des employés
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {filteredEmployees.length} employé
                {filteredEmployees.length > 1 ? "s" : ""}
              </p>

            </div>

          </div>


          {/* TABLE */}

          <div className="overflow-x-auto">

            <table className="w-full min-w-[1000px] text-left">

              {/* ============================
                  HEADER
              ============================ */}

              <thead className="border-b border-slate-100 bg-slate-50">

                <tr>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Matricule
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Employé
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Type
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Établissement
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Statut
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Action
                  </th>

                </tr>

              </thead>


              {/* ============================
                  CORPS
              ============================ */}

              <tbody className="divide-y divide-slate-100">

                {filteredEmployees.length === 0 ? (

                  /* ==========================
                     AUCUN RÉSULTAT
                  ========================== */

                  <tr>

                    <td
                      colSpan="6"
                      className="px-6 py-12 text-center"
                    >

                      <div className="flex flex-col items-center">

                        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">

                          <span className="text-xl">
                            🔍
                          </span>

                        </div>

                        <p className="text-sm font-semibold text-slate-700">
                          Aucun employé trouvé
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                          Essayez de modifier vos critères
                          de recherche.
                        </p>

                      </div>

                    </td>

                  </tr>

                ) : (

                  /* ==========================
                     LISTE DES EMPLOYÉS
                  ========================== */

                  filteredEmployees.map((employee) => {

                    const establishment =
                      establishments.find(
                        (item) =>
                          item.id === employee.establishmentId
                      );

                    return (

                      <tr
                        key={employee.matricule}
                        className="transition hover:bg-slate-50"
                      >

                        {/* MATRICULE */}

                        <td className="px-6 py-4">

                          <span className="text-sm font-semibold text-slate-700">
                            {employee.matricule}
                          </span>

                        </td>


                        {/* NOM */}

                        <td className="px-6 py-4">

                          <div className="flex items-center gap-3">

                            {/* INITIAL */}

                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#8E2B83]/10 text-sm font-semibold text-[#8E2B83]">

                              {employee.name
                                .split(" ")
                                .map((word) => word[0])
                                .slice(0, 2)
                                .join("")
                                .toUpperCase()}

                            </div>


                            {/* NOM */}

                            <div>

                              <p className="text-sm font-semibold text-slate-800">
                                {employee.name}
                              </p>

                              <p className="text-xs text-slate-400">
                                Personnel universitaire
                              </p>

                            </div>

                          </div>

                        </td>


                        {/* TYPE */}

                        <td className="px-6 py-4">

                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              employee.type === "PE"
                                ? "bg-purple-50 text-purple-700"
                                : "bg-blue-50 text-blue-700"
                            }`}
                          >
                            {employee.type}
                          </span>

                        </td>


                        {/* ÉTABLISSEMENT */}

                        <td className="px-6 py-4">

                          <div>

                            <p className="text-sm font-medium text-slate-700">
                              {establishment?.code || "—"}
                            </p>

                            <p className="mt-1 max-w-xs text-xs text-slate-400">
                              {establishment?.name ||
                                "Établissement inconnu"}
                            </p>

                          </div>

                        </td>


                        {/* STATUT */}

                        <td className="px-6 py-4">

                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              employee.status === "Actif"
                                ? "bg-green-50 text-green-700"
                                : "bg-orange-50 text-orange-700"
                            }`}
                          >
                            {employee.status}
                          </span>

                        </td>


                        {/* ACTION */}

                        <td className="px-6 py-4">

                          <button
                            type="button"
                            className="text-sm font-semibold text-[#8E2B83] transition hover:text-[#351B6B]"
                          >
                            Voir le dossier
                          </button>

                        </td>

                      </tr>

                    );

                  })

                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </DashboardLayout>
  );
}

export default Employees;