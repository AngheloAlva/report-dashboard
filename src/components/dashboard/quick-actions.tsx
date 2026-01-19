"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  IconFilePlus,
  IconUpload,
  IconChartBar,
  IconFileExport,
} from "@tabler/icons-react";

const actions = [
  {
    label: "Nuevo Reporte",
    icon: IconFilePlus,
    variant: "default" as const,
    description: "Crear un nuevo reporte desde cero",
  },
  {
    label: "Subir Documento",
    icon: IconUpload,
    variant: "secondary" as const,
    description: "Importar documentos existentes",
  },
  {
    label: "Generar Análisis",
    icon: IconChartBar,
    variant: "secondary" as const,
    description: "Crear análisis automatizados",
  },
  {
    label: "Exportar Datos",
    icon: IconFileExport,
    variant: "secondary" as const,
    description: "Descargar informes y datos",
  },
];

interface QuickActionsProps {
  onNewReport?: () => void;
}

export function QuickActions({ onNewReport }: QuickActionsProps) {
  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-card-foreground">
          Acciones rápidas
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3">
          {actions.map((action) => {
            const Icon = action.icon;
            return (
              <Button
                key={action.label}
                variant={action.variant}
                className={`h-auto justify-start gap-3 px-4 py-3 transition-all duration-200 ${
                  action.variant === "default"
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
                onClick={
                  action.label === "New Report" ? onNewReport : undefined
                }
              >
                <div
                  className={`rounded-lg p-2 ${
                    action.variant === "default"
                      ? "bg-primary-foreground/20"
                      : "bg-muted"
                  }`}
                >
                  <Icon size={18} />
                </div>
                <div className="flex flex-col items-start">
                  <span className="font-medium">{action.label}</span>
                  <span
                    className={`text-xs ${
                      action.variant === "default"
                        ? "text-primary-foreground/70"
                        : "text-muted-foreground"
                    }`}
                  >
                    {action.description}
                  </span>
                </div>
              </Button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
