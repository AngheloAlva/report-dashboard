"use client";

import { useState } from "react";
import { Sidebar } from "@/components/dashboard/sidebar";
import { Header } from "@/components/dashboard/header";
import { DashboardView } from "@/components/dashboard/dashboard-view";
import { ReportLibrary } from "@/components/dashboard/report-library";
import { ReportBuilder } from "@/components/dashboard/report-builder";
import { AnalyticsDashboard } from "@/components/dashboard/analytics-dashboard";
import { SettingsPage } from "@/components/dashboard/settings-page";

export default function Home() {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const renderContent = () => {
    switch (activeSection) {
      case "dashboard":
        return <DashboardView onNavigate={setActiveSection} />;
      case "library":
        return <ReportLibrary />;
      case "builder":
        return <ReportBuilder />;
      case "analytics":
        return <AnalyticsDashboard />;
      case "settings":
        return <SettingsPage />;
      default:
        return <DashboardView onNavigate={setActiveSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <Header sidebarCollapsed={sidebarCollapsed} />
      <main
        className="pt-16 transition-all duration-300"
        style={{ marginLeft: sidebarCollapsed ? "4rem" : "16rem" }}
      >
        <div className="p-6">{renderContent()}</div>
      </main>
    </div>
  );
}
