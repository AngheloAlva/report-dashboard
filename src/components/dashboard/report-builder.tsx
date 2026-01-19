"use client";

import { useState, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import {
  IconChartBar,
  IconChartLine,
  IconChartPie,
  IconTable,
  IconNumber,
  IconDeviceFloppy,
  IconFileTypePdf,
  IconFileTypeXls,
  IconShare,
  IconClock,
  IconGripVertical,
  IconPlus,
  IconTrash,
  IconEdit,
  IconCheck,
  IconX,
} from "@tabler/icons-react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  AreaChart,
  Area,
} from "recharts";

const chartTypes = [
  { id: "bar", label: "Gráfico de Barras", icon: IconChartBar },
  { id: "line", label: "Gráfico de Lineas", icon: IconChartLine },
  { id: "area", label: "Gráfico de Areas", icon: IconChartLine },
  { id: "pie", label: "Gráfico de Pie", icon: IconChartPie },
  { id: "table", label: "Tabla", icon: IconTable },
  { id: "kpi", label: "Tarjeta KPI", icon: IconNumber },
];

const dataSources = [
  {
    id: "sales",
    label: "Datos de Ventas",
    description: "Ganancias y métricas de ventas",
  },
  {
    id: "financial",
    label: "Informes Financieros",
    description: "P&L, Balances generales",
  },
  {
    id: "operations",
    label: "Métricas de Operaciones",
    description: "KPIs de eficiencia",
  },
  {
    id: "compliance",
    label: "Datos de Cumplimiento",
    description: "Auditoria y regulación",
  },
];

const countries = [
  { id: "all", label: "Todos los países" },
  { id: "br", label: "Brasil" },
  { id: "mx", label: "México" },
  { id: "ar", label: "Argentina" },
  { id: "cl", label: "Chile" },
  { id: "co", label: "Colombia" },
  { id: "pe", label: "Perú" },
];

const dateRanges = [
  { id: "ytd", label: "Año hasta la fecha" },
  { id: "q4", label: "Q4 2025" },
  { id: "q3", label: "Q3 2025" },
  { id: "q2", label: "Q2 2025" },
  { id: "custom", label: "Rango personalizado" },
];

const colorSchemes = [
  {
    id: "primary",
    label: "Azul Primario",
    colors: ["oklch(0.62 0.18 250)", "oklch(0.72 0.15 175)"],
  },
  {
    id: "accent",
    label: "Verde Azulado Destacado",
    colors: ["oklch(0.72 0.15 175)", "oklch(0.75 0.12 80)"],
  },
  {
    id: "warm",
    label: "Tonos Calientes",
    colors: ["oklch(0.7 0.18 30)", "oklch(0.75 0.12 80)"],
  },
  {
    id: "cool",
    label: "Purpura Frio",
    colors: ["oklch(0.65 0.15 320)", "oklch(0.62 0.18 250)"],
  },
];

// Data generators based on data source
const generateData = (dataSource: string, country: string) => {
  const baseData: Record<
    string,
    {
      bar: typeof defaultBarData;
      line: typeof defaultLineData;
      pie: typeof defaultPieData;
    }
  > = {
    sales: {
      bar: [
        { name: "Brasil", value: 4500, target: 5000 },
        { name: "México", value: 3200, target: 3500 },
        { name: "Argentina", value: 2800, target: 3000 },
        { name: "Chile", value: 2100, target: 2500 },
        { name: "Colombia", value: 1800, target: 2000 },
        { name: "Perú", value: 1200, target: 1500 },
      ],
      line: [
        { name: "Ene", value: 1200, secondary: 800 },
        { name: "Feb", value: 1400, secondary: 850 },
        { name: "Mar", value: 1800, secondary: 900 },
        { name: "Abr", value: 1600, secondary: 870 },
        { name: "May", value: 2200, secondary: 950 },
        { name: "Jun", value: 2400, secondary: 1000 },
      ],
      pie: [
        { name: "Brasil", value: 35 },
        { name: "México", value: 25 },
        { name: "Argentina", value: 18 },
        { name: "Chile", value: 12 },
        { name: "Otros", value: 10 },
      ],
    },
    financial: {
      bar: [
        { name: "Q1", value: 12500, target: 12000 },
        { name: "Q2", value: 14200, target: 13500 },
        { name: "Q3", value: 13800, target: 14000 },
        { name: "Q4", value: 16100, target: 15000 },
      ],
      line: [
        { name: "Ene", value: 4200, secondary: 3800 },
        { name: "Feb", value: 4100, secondary: 3900 },
        { name: "Mar", value: 4500, secondary: 4100 },
        { name: "Abr", value: 4800, secondary: 4200 },
        { name: "May", value: 5100, secondary: 4500 },
        { name: "Jun", value: 5400, secondary: 4800 },
      ],
      pie: [
        { name: "Ganancias", value: 45 },
        { name: "Gastos", value: 30 },
        { name: "Impuestos", value: 15 },
        { name: "Ganancias netas", value: 10 },
      ],
    },
    operations: {
      bar: [
        { name: "Eficiencia", value: 92, target: 95 },
        { name: "Calidad", value: 88, target: 90 },
        { name: "Entrega", value: 95, target: 92 },
        { name: "Seguridad", value: 98, target: 99 },
      ],
      line: [
        { name: "Semana 1", value: 85, secondary: 80 },
        { name: "Semana 2", value: 88, secondary: 82 },
        { name: "Semana 3", value: 92, secondary: 85 },
        { name: "Semana 4", value: 90, secondary: 88 },
      ],
      pie: [
        { name: "A tiempo", value: 78 },
        { name: "Retrasado", value: 15 },
        { name: "Cancelado", value: 7 },
      ],
    },
    compliance: {
      bar: [
        { name: "Auditorías aprobadas", value: 45, target: 50 },
        { name: "Problemas encontrados", value: 12, target: 10 },
        { name: "Resueltos", value: 10, target: 12 },
        { name: "Pendientes", value: 2, target: 0 },
      ],
      line: [
        { name: "Ene", value: 95, secondary: 92 },
        { name: "Feb", value: 97, secondary: 94 },
        { name: "Mar", value: 96, secondary: 95 },
        { name: "Abr", value: 98, secondary: 96 },
        { name: "May", value: 99, secondary: 97 },
        { name: "Jun", value: 99, secondary: 98 },
      ],
      pie: [
        { name: "Cumplimiento", value: 85 },
        { name: "Problemas menores", value: 10 },
        { name: "Problemas mayores", value: 5 },
      ],
    },
  };

  return baseData[dataSource] || baseData.sales;
};

const defaultBarData = [
  { name: "Brasil", value: 4500, target: 5000 },
  { name: "México", value: 3200, target: 3500 },
  { name: "Argentina", value: 2800, target: 3000 },
  { name: "Chile", value: 2100, target: 2500 },
  { name: "Colombia", value: 1800, target: 2000 },
  { name: "Perú", value: 1200, target: 1500 },
];

const defaultLineData = [
  { name: "Ene", value: 1200, secondary: 800 },
  { name: "Feb", value: 1400, secondary: 850 },
  { name: "Mar", value: 1800, secondary: 900 },
  { name: "Abr", value: 1600, secondary: 870 },
  { name: "May", value: 2200, secondary: 950 },
  { name: "Jun", value: 2400, secondary: 1000 },
];

const defaultPieData = [
  { name: "Brasil", value: 35 },
  { name: "México", value: 25 },
  { name: "Argentina", value: 18 },
  { name: "Chile", value: 12 },
  { name: "Others", value: 10 },
];

const kpiData = {
  sales: {
    title: "Ganancias Totales",
    value: "$2.4M",
    change: "+18%",
    positive: true,
  },
  financial: {
    title: "Ganancia Neta",
    value: "$890K",
    change: "+12%",
    positive: true,
  },
  operations: {
    title: "Tasa de Eficiencia",
    value: "94.5%",
    change: "+2.3%",
    positive: true,
  },
  compliance: {
    title: "Calificación de Compliance",
    value: "98%",
    change: "+1%",
    positive: true,
  },
};

const tableData = {
  sales: [
    { country: "Brasil", q1: 1200, q2: 1350, q3: 1450, q4: 1500 },
    { country: "México", q1: 850, q2: 920, q3: 980, q4: 1050 },
    { country: "Argentina", q1: 680, q2: 720, q3: 750, q4: 850 },
    { country: "Chile", q1: 520, q2: 560, q3: 590, q4: 630 },
  ],
  financial: [
    { item: "Ganancias", q1: 12500, q2: 14200, q3: 13800, q4: 16100 },
    { item: "Gastos", q1: 8500, q2: 9200, q3: 9100, q4: 10200 },
    { item: "Ganancia Neta", q1: 4000, q2: 5000, q3: 4700, q4: 5900 },
  ],
  operations: [
    { metric: "Eficiencia", target: 95, actual: 92, variance: -3 },
    { metric: "Calidad", target: 90, actual: 88, variance: -2 },
    { metric: "Entrega", target: 92, actual: 95, variance: 3 },
  ],
  compliance: [
    { area: "Finanzas", audits: 12, passed: 11, rate: "92%" },
    { area: "Operaciones", audits: 8, passed: 8, rate: "100%" },
    { area: "RRHH", audits: 6, passed: 5, rate: "83%" },
  ],
};

interface CanvasItem {
  id: string;
  type: string;
  title: string;
  dataSource: string;
  country: string;
  dateRange: string;
  colorScheme: string;
  showLegend: string;
}

interface SavedReport {
  id: string;
  name: string;
  description: string;
  items: CanvasItem[];
  createdAt: string;
}

export function ReportBuilder() {
  const [canvasItems, setCanvasItems] = useState<CanvasItem[]>([
    {
      id: "1",
      type: "bar",
      title: "Ventas por País",
      dataSource: "sales",
      country: "all",
      dateRange: "ytd",
      colorScheme: "primary",
      showLegend: "bottom",
    },
  ]);
  const [selectedItem, setSelectedItem] = useState<string | null>("1");
  const [draggedType, setDraggedType] = useState<string | null>(null);
  const [saveDialogOpen, setSaveDialogOpen] = useState(false);
  const [reportName, setReportName] = useState("Nuevo Informe");
  const [reportDescription, setReportDescription] = useState("");
  const [savedReports, setSavedReports] = useState<SavedReport[]>([]);
  const [showSavedReports, setShowSavedReports] = useState(false);
  const [editingTitle, setEditingTitle] = useState<string | null>(null);
  const [tempTitle, setTempTitle] = useState("");

  const handleDragStart = (type: string) => {
    setDraggedType(type);
  };

  const handleDrop = () => {
    if (draggedType) {
      const newItem: CanvasItem = {
        id: Date.now().toString(),
        type: draggedType,
        title: `Nuevo ${chartTypes.find((c) => c.id === draggedType)?.label || "Gráfico"}`,
        dataSource: "sales",
        country: "all",
        dateRange: "ytd",
        colorScheme: "primary",
        showLegend: "bottom",
      };
      setCanvasItems([...canvasItems, newItem]);
      setSelectedItem(newItem.id);
      setDraggedType(null);
    }
  };

  const handleRemoveItem = (id: string) => {
    setCanvasItems(canvasItems.filter((item) => item.id !== id));
    if (selectedItem === id) {
      setSelectedItem(canvasItems.length > 1 ? canvasItems[0].id : null);
    }
  };

  const updateItemConfig = useCallback(
    (id: string, key: keyof CanvasItem, value: string) => {
      setCanvasItems((items) =>
        items.map((item) =>
          item.id === id ? { ...item, [key]: value } : item,
        ),
      );
    },
    [],
  );

  const handleSaveReport = () => {
    const newReport: SavedReport = {
      id: Date.now().toString(),
      name: reportName,
      description: reportDescription,
      items: canvasItems,
      createdAt: new Date().toISOString(),
    };
    setSavedReports([...savedReports, newReport]);
    setSaveDialogOpen(false);
    setReportName("Nuevo Informe");
    setReportDescription("");
  };

  const handleLoadReport = (report: SavedReport) => {
    setCanvasItems(report.items);
    setReportName(report.name);
    setShowSavedReports(false);
    if (report.items.length > 0) {
      setSelectedItem(report.items[0].id);
    }
  };

  const startEditingTitle = (id: string, currentTitle: string) => {
    setEditingTitle(id);
    setTempTitle(currentTitle);
  };

  const saveTitle = (id: string) => {
    updateItemConfig(id, "title", tempTitle);
    setEditingTitle(null);
  };

  const selectedCanvasItem = canvasItems.find(
    (item) => item.id === selectedItem,
  );

  const getChartColors = (schemeId: string) => {
    const scheme =
      colorSchemes.find((s) => s.id === schemeId) || colorSchemes[0];
    return [
      scheme.colors[0],
      scheme.colors[1],
      "oklch(0.75 0.12 80)",
      "oklch(0.65 0.15 320)",
      "oklch(0.7 0.18 30)",
    ];
  };

  const renderChart = (item: CanvasItem) => {
    const colors = getChartColors(item.colorScheme);
    const data = generateData(item.dataSource, item.country);

    switch (item.type) {
      case "bar":
        return (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.bar}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis
                dataKey="name"
                stroke="var(--muted-foreground)"
                fontSize={12}
              />
              <YAxis stroke="var(--muted-foreground)" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: "8px",
                  color: "var(--foreground)",
                }}
              />
              {item.showLegend !== "none" && <Legend />}
              <Bar
                dataKey="value"
                fill={colors[0]}
                radius={[4, 4, 0, 0]}
                name="Actual"
              />
              <Bar
                dataKey="target"
                fill={colors[1]}
                radius={[4, 4, 0, 0]}
                name="Objetivo"
              />
            </BarChart>
          </ResponsiveContainer>
        );
      case "line":
        return (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.line}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis
                dataKey="name"
                stroke="var(--muted-foreground)"
                fontSize={12}
              />
              <YAxis stroke="var(--muted-foreground)" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: "8px",
                  color: "var(--foreground)",
                }}
              />
              {item.showLegend !== "none" && <Legend />}
              <Line
                type="monotone"
                dataKey="value"
                stroke={colors[0]}
                strokeWidth={2}
                dot={{ fill: colors[0] }}
                name="Principal"
              />
              <Line
                type="monotone"
                dataKey="secondary"
                stroke={colors[1]}
                strokeWidth={2}
                dot={{ fill: colors[1] }}
                name="Secundario"
              />
            </LineChart>
          </ResponsiveContainer>
        );
      case "area":
        return (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data.line}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis
                dataKey="name"
                stroke="var(--muted-foreground)"
                fontSize={12}
              />
              <YAxis stroke="var(--muted-foreground)" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: "8px",
                  color: "var(--foreground)",
                }}
              />
              {item.showLegend !== "none" && <Legend />}
              <Area
                type="monotone"
                dataKey="value"
                stroke={colors[0]}
                fill={colors[0]}
                fillOpacity={0.3}
                name="Principal"
              />
              <Area
                type="monotone"
                dataKey="secondary"
                stroke={colors[1]}
                fill={colors[1]}
                fillOpacity={0.3}
                name="Secundario"
              />
            </AreaChart>
          </ResponsiveContainer>
        );
      case "pie":
        return (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data.pie}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={2}
                dataKey="value"
                label={({ name, percent }) =>
                  `${name} ${((percent || 0) * 100).toFixed(0)}%`
                }
              >
                {data.pie.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={colors[index % colors.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: "8px",
                  color: "var(--foreground)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        );
      case "kpi":
        const kpi =
          kpiData[item.dataSource as keyof typeof kpiData] || kpiData.sales;
        return (
          <div className="flex h-full items-center justify-center">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">{kpi.title}</p>
              <p className="text-5xl font-bold text-primary">{kpi.value}</p>
              <p
                className={`mt-2 text-sm ${kpi.positive ? "text-accent" : "text-destructive"}`}
              >
                {kpi.change} vs anterior periodo
              </p>
            </div>
          </div>
        );
      case "table":
        const tData =
          tableData[item.dataSource as keyof typeof tableData] ||
          tableData.sales;
        return (
          <div className="h-full overflow-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  {Object.keys(tData[0]).map((key) => (
                    <th
                      key={key}
                      className="px-3 py-2 text-left font-medium text-muted-foreground capitalize"
                    >
                      {key}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tData.map((row, i) => (
                  <tr
                    key={i}
                    className="border-b border-border/50 hover:bg-secondary/50"
                  >
                    {Object.values(row).map((val, j) => (
                      <td key={j} className="px-3 py-2 text-foreground">
                        {typeof val === "number" ? val.toLocaleString() : val}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      default:
        return (
          <div className="flex h-full items-center justify-center rounded-lg bg-secondary/50">
            <p className="text-muted-foreground">Vista previa de componente</p>
          </div>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Constructor de Reportes
          </h1>
          <p className="text-muted-foreground">
            Crea reportes personalizados con componentes arrastrables.
          </p>
        </div>

        {/* Toolbar */}
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            className="gap-2"
            onClick={() => setShowSavedReports(true)}
          >
            <IconClock size={16} />
            Cargar
          </Button>
          <Button
            variant="secondary"
            size="sm"
            className="gap-2"
            onClick={() => setSaveDialogOpen(true)}
          >
            <IconDeviceFloppy size={16} />
            Guardar
          </Button>
          <Button variant="secondary" size="sm" className="gap-2">
            <IconFileTypePdf size={16} />
            PDF
          </Button>
          <Button variant="secondary" size="sm" className="gap-2">
            <IconFileTypeXls size={16} />
            Excel
          </Button>
          <Button variant="secondary" size="sm" className="gap-2">
            <IconShare size={16} />
            Compartir
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr_320px]">
        {/* Left Panel - Chart Types */}
        <Card className="border-border bg-card h-fit">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-card-foreground">
              Componentes
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {chartTypes.map((chart) => {
              const Icon = chart.icon;
              return (
                <div
                  key={chart.id}
                  draggable
                  onDragStart={() => handleDragStart(chart.id)}
                  onDragEnd={() => setDraggedType(null)}
                  className="flex cursor-grab items-center gap-3 rounded-xs border border-border bg-secondary/50 p-3 transition-all duration-200 hover:border-primary/30 hover:bg-secondary active:cursor-grabbing"
                >
                  <IconGripVertical
                    size={16}
                    className="text-muted-foreground"
                  />
                  <div className="flex h-8 w-8 items-center justify-center rounded-xs bg-primary/10">
                    <Icon size={18} className="text-primary" />
                  </div>
                  <span className="text-sm font-medium text-card-foreground">
                    {chart.label}
                  </span>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Canvas Area */}
        <Card
          className="border-border bg-card min-h-150"
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
        >
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium text-card-foreground">
              Lienzo
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              className="gap-1 text-primary"
              onClick={() => {
                const newItem: CanvasItem = {
                  id: Date.now().toString(),
                  type: "bar",
                  title: "New Chart",
                  dataSource: "sales",
                  country: "all",
                  dateRange: "ytd",
                  colorScheme: "primary",
                  showLegend: "bottom",
                };
                setCanvasItems([...canvasItems, newItem]);
                setSelectedItem(newItem.id);
              }}
            >
              <IconPlus size={16} />
              Agregar Componente
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {canvasItems.length === 0 ? (
              <div className="flex h-125 items-center justify-center border-2 border-dashed border-border">
                <div className="text-center">
                  <IconChartBar
                    size={48}
                    className="mx-auto text-muted-foreground/70"
                  />
                  <p className="mt-4 text-muted-foreground">
                    Arrastra componentes aquí para construir tu informe
                  </p>
                </div>
              </div>
            ) : (
              canvasItems.map((item) => (
                <div
                  key={item.id}
                  className={`relative rounded-xs border p-4 transition-all duration-200 cursor-pointer ${
                    selectedItem === item.id
                      ? "border-primary bg-primary/5 ring-2 ring-primary/10"
                      : "border-border bg-secondary/30 hover:border-primary/30"
                  }`}
                  onClick={() => setSelectedItem(item.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      setSelectedItem(item.id);
                    }
                  }}
                >
                  <div className="mb-3 flex items-center justify-between">
                    {editingTitle === item.id ? (
                      <div className="flex items-center gap-2">
                        <Input
                          value={tempTitle}
                          onChange={(e) => setTempTitle(e.target.value)}
                          className="h-8 w-48 bg-secondary"
                          autoFocus
                          onKeyDown={(e) => {
                            if (e.key === "Enter") saveTitle(item.id);
                            if (e.key === "Escape") setEditingTitle(null);
                          }}
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() => saveTitle(item.id)}
                        >
                          <IconCheck size={14} className="text-accent" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() => setEditingTitle(null)}
                        >
                          <IconX size={14} className="text-muted-foreground" />
                        </Button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-card-foreground">
                          {item.title}
                        </h4>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          onClick={(e) => {
                            e.stopPropagation();
                            startEditingTitle(item.id, item.title);
                          }}
                        >
                          <IconEdit
                            size={14}
                            className="text-muted-foreground"
                          />
                        </Button>
                      </div>
                    )}
                    <div className="flex items-center gap-1">
                      <Badge variant="secondary" className="text-xs">
                        {
                          dataSources.find((d) => d.id === item.dataSource)
                            ?.label
                        }
                      </Badge>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemoveItem(item.id);
                        }}
                      >
                        <IconTrash
                          size={14}
                          className="text-muted-foreground hover:text-destructive"
                        />
                      </Button>
                    </div>
                  </div>

                  {/* Chart Preview */}
                  <div className="h-62.5">{renderChart(item)}</div>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Right Panel - Configuration */}
        <Card className="border-border bg-card h-fit">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-card-foreground">
              Configuración
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedCanvasItem ? (
              <Tabs defaultValue="data" className="w-full">
                <TabsList className="w-full bg-secondary">
                  <TabsTrigger value="data" className="flex-1">
                    Datos
                  </TabsTrigger>
                  <TabsTrigger value="style" className="flex-1">
                    Estilo
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="data" className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">
                      Titulo del Gráfico
                    </Label>
                    <Input
                      value={selectedCanvasItem.title}
                      onChange={(e) =>
                        updateItemConfig(
                          selectedCanvasItem.id,
                          "title",
                          e.target.value,
                        )
                      }
                      className="bg-secondary"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">
                      Fuente de Datos
                    </Label>
                    <Select
                      value={selectedCanvasItem.dataSource}
                      onValueChange={(v) =>
                        updateItemConfig(selectedCanvasItem.id, "dataSource", v)
                      }
                    >
                      <SelectTrigger className="bg-secondary w-full data-[size=default]:h-12">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {dataSources.map((source) => (
                          <SelectItem key={source.id} value={source.id}>
                            <div className="text-start">
                              <div>{source.label}</div>
                              <div className="text-xs text-muted-foreground">
                                {source.description}
                              </div>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">
                      Filtro de País
                    </Label>
                    <Select
                      value={selectedCanvasItem.country}
                      onValueChange={(v) =>
                        updateItemConfig(selectedCanvasItem.id, "country", v)
                      }
                    >
                      <SelectTrigger className="bg-secondary w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {countries.map((c) => (
                          <SelectItem key={c.id} value={c.id}>
                            {c.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">
                      Rango de Fechas
                    </Label>
                    <Select
                      value={selectedCanvasItem.dateRange}
                      onValueChange={(v) =>
                        updateItemConfig(selectedCanvasItem.id, "dateRange", v)
                      }
                    >
                      <SelectTrigger className="bg-secondary w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {dateRanges.map((d) => (
                          <SelectItem key={d.id} value={d.id}>
                            {d.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </TabsContent>
                <TabsContent value="style" className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">
                      Tipo de Gráfico
                    </Label>
                    <Select
                      value={selectedCanvasItem.type}
                      onValueChange={(v) =>
                        updateItemConfig(selectedCanvasItem.id, "type", v)
                      }
                    >
                      <SelectTrigger className="bg-secondary w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {chartTypes.map((chart) => (
                          <SelectItem key={chart.id} value={chart.id}>
                            {chart.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">Color</Label>
                    <Select
                      value={selectedCanvasItem.colorScheme}
                      onValueChange={(v) =>
                        updateItemConfig(
                          selectedCanvasItem.id,
                          "colorScheme",
                          v,
                        )
                      }
                    >
                      <SelectTrigger className="bg-secondary w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {colorSchemes.map((scheme) => (
                          <SelectItem key={scheme.id} value={scheme.id}>
                            <div className="flex items-center gap-2">
                              <div className="flex gap-1">
                                <div
                                  className="h-3 w-3 rounded-full"
                                  style={{ backgroundColor: scheme.colors[0] }}
                                />
                                <div
                                  className="h-3 w-3 rounded-full"
                                  style={{ backgroundColor: scheme.colors[1] }}
                                />
                              </div>
                              {scheme.label}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">
                      Mostrar Leyenda
                    </Label>
                    <Select
                      value={selectedCanvasItem.showLegend}
                      onValueChange={(v) =>
                        updateItemConfig(selectedCanvasItem.id, "showLegend", v)
                      }
                    >
                      <SelectTrigger className="bg-secondary w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="bottom">Abajo</SelectItem>
                        <SelectItem value="top">Arriba</SelectItem>
                        <SelectItem value="right">Derecha</SelectItem>
                        <SelectItem value="none">Oculto</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </TabsContent>
              </Tabs>
            ) : (
              <p className="text-center text-muted-foreground py-8">
                Selecciona un componente para configurar
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Save Dialog */}
      <Dialog open={saveDialogOpen} onOpenChange={setSaveDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Guardar Reporte</DialogTitle>
            <DialogDescription>
              Guarda el reporte para acceder a él más tarde.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Nombre del Reporte</Label>
              <Input
                value={reportName}
                onChange={(e) => setReportName(e.target.value)}
                placeholder="Ingrese el nombre del reporte"
              />
            </div>
            <div className="space-y-2">
              <Label>Descripción (opcional)</Label>
              <Textarea
                value={reportDescription}
                onChange={(e) => setReportDescription(e.target.value)}
                placeholder="Describe tu reporte"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="secondary"
              onClick={() => setSaveDialogOpen(false)}
            >
              Cancelar
            </Button>
            <Button onClick={handleSaveReport}>Guardar Reporte</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Load Reports Dialog */}
      <Dialog open={showSavedReports} onOpenChange={setShowSavedReports}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Reportes Guardados</DialogTitle>
            <DialogDescription>
              Cargue un informe previamente guardado.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            {savedReports.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                No hay reportes aún. Cree y guarde un informe primero.
              </p>
            ) : (
              <div className="space-y-2 max-h-75 overflow-y-auto">
                {savedReports.map((report) => (
                  <div
                    key={report.id}
                    className="flex items-center justify-between p-3 rounded-lg border border-border hover:border-primary/30 cursor-pointer transition-colors"
                    onClick={() => handleLoadReport(report)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleLoadReport(report);
                    }}
                  >
                    <div>
                      <h4 className="font-medium">{report.name}</h4>
                      <p className="text-xs text-muted-foreground">
                        {report.items.length} componentes -{" "}
                        {new Date(report.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <Badge variant="secondary">{report.items.length}</Badge>
                  </div>
                ))}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
