"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  IconEye,
  IconDownload,
  IconShare,
  IconDots,
} from "@tabler/icons-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const reports = [
  {
    id: "1",
    name: "Resumen Financiero Q4",
    country: "Brazil",
    countryCode: "BR",
    category: "Finanzas",
    date: "2026-01-15",
    status: "Publicado",
  },
  {
    id: "2",
    name: "Informe de Operaciones",
    country: "Mexico",
    countryCode: "MX",
    category: "Operaciones",
    date: "2026-01-14",
    status: "Borrador",
  },
  {
    id: "3",
    name: "Análisis de Ventas 2025",
    country: "Argentina",
    countryCode: "AR",
    category: "Ventas",
    date: "2026-01-13",
    status: "Publicado",
  },
  {
    id: "4",
    name: "Auditoria de Cumplimiento",
    country: "Chile",
    countryCode: "CL",
    category: "Cumplimiento",
    date: "2026-01-12",
    status: "En Revisión",
  },
  {
    id: "5",
    name: "Informe de Expansión de Mercado",
    country: "Colombia",
    countryCode: "CO",
    category: "Ventas",
    date: "2026-01-11",
    status: "Publicado",
  },
];

const countryFlags: Record<string, string> = {
  BR: "🇧🇷",
  MX: "🇲🇽",
  AR: "🇦🇷",
  CL: "🇨🇱",
  CO: "🇨🇴",
  PE: "🇵🇪",
};

const statusColors: Record<string, string> = {
  Publicado: "bg-emerald-500/20 text-emerald-500 border-emerald-500/30",
  Borrador: "bg-muted text-muted-foreground border-muted-foreground/30",
  "En Revisión": "bg-blue-500/20 text-blue-500 border-blue-500/30",
};

const categoryColors: Record<string, string> = {
  Finanzas: "bg-purple-500/20 text-purple-500",
  Operaciones: "bg-violet-400/20 text-violet-400",
  Ventas: "bg-pink-500/20 text-pink-500",
  Cumplimiento: "bg-indigo-500/20 text-indigo-500",
};

export function RecentReports() {
  return (
    <Card className="border-border bg-card">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold text-card-foreground">
          Reportes Recientes
        </CardTitle>
        <Button
          variant="ghost"
          size="sm"
          className="text-primary hover:text-primary/80"
        >
          Ver Todo
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="text-muted-foreground">
                Nombre del Reporte
              </TableHead>
              <TableHead className="text-muted-foreground">País</TableHead>
              <TableHead className="text-muted-foreground">Categoría</TableHead>
              <TableHead className="text-muted-foreground">Fecha</TableHead>
              <TableHead className="text-muted-foreground">Estado</TableHead>
              <TableHead className="text-right text-muted-foreground">
                Acciones
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {reports.map((report) => (
              <TableRow
                key={report.id}
                className="border-border transition-colors hover:bg-secondary/50"
              >
                <TableCell className="font-medium text-card-foreground">
                  {report.name}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span className="text-lg">
                      {countryFlags[report.countryCode]}
                    </span>
                    <span className="text-muted-foreground">
                      {report.country}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="secondary"
                    className={categoryColors[report.category]}
                  >
                    {report.category}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {new Date(report.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={statusColors[report.status]}
                  >
                    {report.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <IconEye size={16} className="text-muted-foreground" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <IconDownload
                        size={16}
                        className="text-muted-foreground"
                      />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <IconShare size={16} className="text-muted-foreground" />
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <IconDots
                            size={16}
                            className="text-muted-foreground"
                          />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>Editar</DropdownMenuItem>
                        <DropdownMenuItem>Duplicar</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          Eliminar
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
