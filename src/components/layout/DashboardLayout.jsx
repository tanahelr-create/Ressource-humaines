import Sidebar from "../navigation/Sidebar";
import Navbar from "../navigation/Navbar";
import Footer from "../navigation/Footer";

function DashboardLayout({
  children,
  menuItems = [],
  pageTitle = "Espace personnel",
  pageDescription = "Gestion des ressources humaines",
  userName = "Personnel",
  userRole = "Personnel",
  userInitials = "PE",
}) {
  return (
    <div className="flex min-h-screen bg-slate-50">

      {/* Sidebar */}
      <Sidebar menuItems={menuItems} />

      {/* Zone principale */}
      <div className="flex min-w-0 flex-1 flex-col">

        {/* Navbar */}
        <Navbar
            title={pageTitle}
            description={pageDescription}
            userName={userName}
            userRole={userRole}
            userInitials={userInitials}
        />

        {/* Contenu */}
        <main className="flex-1 p-6">
          {children}
        </main>

        {/* Footer */}
        <Footer />

      </div>

    </div>
  );
}

export default DashboardLayout;