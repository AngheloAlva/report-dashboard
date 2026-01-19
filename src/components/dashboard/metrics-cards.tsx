"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  IconFileText,
  IconUsers,
  IconCalendarStats,
  IconMapPin,
  IconTrendingUp,
  IconTrendingDown,
} from "@tabler/icons-react";

const metrics = [
  {
    title: "Total de Reportes",
    value: "245",
    change: "+12%",
    trend: "up",
    icon: IconFileText,
    color: "text-chart-1",
    bgColor: "bg-chart-1/10",
  },
  {
    title: "Usuarios Activos",
    value: "89",
    change: "+5%",
    trend: "up",
    icon: IconUsers,
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
  },
  {
    title: "Reportes este Mes",
    value: "+23",
    change: "+18%",
    trend: "up",
    icon: IconCalendarStats,
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
  },
  {
    title: "Regiones Cubiertas",
    value: "12",
    change: "+2",
    trend: "up",
    icon: IconMapPin,
    color: "text-chart-4",
    bgColor: "bg-chart-4/10",
  },
];

export function MetricsCards() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => {
        const Icon = metric.icon;
        const TrendIcon =
          metric.trend === "up" ? IconTrendingUp : IconTrendingDown;
        return (
          <Card
            key={metric.title}
            className="group cursor-pointer border-border bg-card transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    {metric.title}
                  </p>
                  <p className="text-3xl font-bold text-card-foreground">
                    {metric.value}
                  </p>
                  <div className="flex items-center gap-1">
                    <TrendIcon
                      size={14}
                      className={
                        metric.trend === "up"
                          ? "text-primary"
                          : "text-destructive"
                      }
                    />
                    <span
                      className={`text-xs font-medium ${
                        metric.trend === "up"
                          ? "text-primary"
                          : "text-destructive"
                      }`}
                    >
                      {metric.change}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      vs Mes Anterior
                    </span>
                  </div>
                </div>
                <div
                  className={`p-3 ${metric.bgColor} transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon size={24} className={metric.color} />
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
