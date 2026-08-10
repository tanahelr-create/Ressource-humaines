import DashboardLayout from "../../components/layout/DashboardLayout";

function Profile({ menuItems, user }) {
  return (
    <DashboardLayout
      menuItems={menuItems}
      pageTitle="Mon profil"
      pageDescription="Consultez et gérez vos informations personnelles"
      userName={user.name}
      userRole={user.role}
      userInitials={user.initials}
    >

      <div className="space-y-6">

        {/* En-tête */}
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Mon profil
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Consultez les informations associées à votre dossier.
          </p>
        </div>

        {/* Informations personnelles */}
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">

          <h2 className="text-lg font-semibold text-slate-900">
            Informations personnelles
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-2">

            <div>
              <p className="text-xs font-medium text-slate-400">
                Nom complet
              </p>

              <p className="mt-1 text-sm font-semibold text-slate-800">
                {user.name}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-slate-400">
                Fonction
              </p>

              <p className="mt-1 text-sm font-semibold text-slate-800">
                {user.role}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-slate-400">
                Matricule
              </p>

              <p className="mt-1 text-sm font-semibold text-slate-800">
                {user.matricule}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-slate-400">
                Email
              </p>

              <p className="mt-1 text-sm font-semibold text-slate-800">
                {user.email}
              </p>
            </div>

          </div>

        </div>

      </div>

    </DashboardLayout>
  );
}

export default Profile;