import DashboardLayout from "../../components/layout/DashboardLayout";
import StatCard from "../../components/dashboard/StatCard";
import WelcomeCard from "../../components/dashboard/WelcomeCard";
import RecentRequests from "../../components/dashboard/RecentRequests";
import InformationCard from "../../components/dashboard/InformationCard";

import { peMenu } from "../../config/menus";
import { peUser } from "../../config/users";

function Dashboard() {
  return (
    <DashboardLayout
      menuItems={peMenu}
  pageTitle="Tableau de bord"
  pageDescription="Vue générale de votre espace personnel"
  userName={peUser.name}
  userRole={peUser.role}
  userInitials={peUser.initials}
    >

      <div className="space-y-6">

        {/* Message de bienvenue */}
        <WelcomeCard />

        {/* Statistiques */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <StatCard
            label="Congés disponibles"
            value="30"
            description="jours disponibles"
            icon="◷"
          />

          <StatCard
            label="Documents"
            value="8"
            description="documents disponibles"
            icon="▣"
          />

          <StatCard
            label="Demandes en cours"
            value="2"
            description="demandes en traitement"
            icon="◫"
          />

          <StatCard
            label="Notifications"
            value="3"
            description="notifications non lues"
            icon="🔔"
          />

        </div>

        {/* Contenu secondaire */}
        <div className="grid gap-6 xl:grid-cols-2">

          <RecentRequests />

          <InformationCard />

        </div>

      </div>

    </DashboardLayout>
  );
}

export default Dashboard;