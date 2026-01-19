"use client";

import { MetricsCards } from "./metrics-cards";
import { LatamMap } from "./latam-map";
import { RecentReports } from "./recent-reports";
import { QuickActions } from "./quick-actions";

interface DashboardViewProps {
  onNavigate: (section: string) => void;
}

export function DashboardView({ onNavigate }: DashboardViewProps) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">
          Bienvenido de nuevo! Aquí está una vista general de sus informes.
        </p>
      </div>

      <MetricsCards />

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <LatamMap />
        </div>
        <div>
          <QuickActions onNewReport={() => onNavigate("builder")} />
        </div>
      </div>

      <RecentReports />
    </div>
  );
}
