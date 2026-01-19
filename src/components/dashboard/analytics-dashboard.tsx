"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { IconDownload, IconShare, IconCalendar } from "@tabler/icons-react";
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

const usageByCountry = [
  { country: "Brasil", reports: 58, views: 2340 },
  { country: "México", reports: 42, views: 1890 },
  { country: "Argentina", reports: 45, views: 1650 },
  { country: "Chile", reports: 32, views: 1200 },
  { country: "Colombia", reports: 35, views: 980 },
  { country: "Perú", reports: 28, views: 750 },
];

const monthlyTrends = [
  { month: "Ago", reports: 145, users: 62, downloads: 890 },
  { month: "Sep", reports: 168, users: 71, downloads: 1020 },
  { month: "Oct", reports: 192, users: 78, downloads: 1150 },
  { month: "Nov", reports: 210, users: 82, downloads: 1280 },
  { month: "Dic", reports: 228, users: 85, downloads: 1420 },
  { month: "Ene", reports: 245, users: 89, downloads: 1580 },
];

const categoryDistribution = [
  { name: "Finanzas", value: 35, count: 86 },
  { name: "Operaciones", value: 28, count: 69 },
  { name: "Ventas", value: 22, count: 54 },
  { name: "Cumplimiento", value: 15, count: 36 },
];

const userActivityData = [
  { hour: "00", mon: 2, tue: 1, wed: 2, thu: 1, fri: 1, sat: 0, sun: 0 },
  { hour: "04", mon: 1, tue: 1, wed: 0, thu: 1, fri: 0, sat: 0, sun: 0 },
  { hour: "08", mon: 15, tue: 18, wed: 16, thu: 14, fri: 12, sat: 3, sun: 2 },
  { hour: "12", mon: 22, tue: 24, wed: 20, thu: 23, fri: 18, sat: 5, sun: 4 },
  { hour: "16", mon: 18, tue: 20, wed: 19, thu: 17, fri: 15, sat: 4, sun: 3 },
  { hour: "20", mon: 8, tue: 10, wed: 9, thu: 8, fri: 6, sat: 2, sun: 1 },
];

const chartColors = [
  "oklch(0.62 0.18 250)",
  "oklch(0.72 0.15 175)",
  "oklch(0.75 0.12 80)",
  "oklch(0.65 0.15 320)",
  "oklch(0.7 0.18 30)",
];

export function AnalyticsDashboard() {
  const [dateRange, setDateRange] = useState("6m");
  const [metric, setMetric] = useState("all");

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Análisis</h1>
          <p className="text-muted-foreground">
            Insights y métricas para tus reportes.
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-40 bg-secondary">
              <IconCalendar size={16} className="mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Ultimos 7 días</SelectItem>
              <SelectItem value="30d">Ultimos 30 días</SelectItem>
              <SelectItem value="3m">Ultimos 3 meses</SelectItem>
              <SelectItem value="6m">Ultimos 6 meses</SelectItem>
              <SelectItem value="1y">Ultimo año</SelectItem>
            </SelectContent>
          </Select>
          <Select value={metric} onValueChange={setMetric}>
            <SelectTrigger className="w-40 bg-secondary">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas las Metricas</SelectItem>
              <SelectItem value="reports">Reportes</SelectItem>
              <SelectItem value="users">Usuarios</SelectItem>
              <SelectItem value="downloads">Descargas</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="secondary" className="gap-2">
            <IconDownload size={16} />
            Exportar
          </Button>
          <Button variant="secondary" className="gap-2">
            <IconShare size={16} />
            Compartir
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: "Total de Visitas", value: "12,450", change: "+23%" },
          { label: "Promedio de Sesión", value: "8m 32s", change: "+12%" },
          { label: "Promedio de Descargas", value: "34%", change: "+5%" },
          { label: "Promedio de Compartidos", value: "18%", change: "+8%" },
        ].map((item) => (
          <Card key={item.label} className="border-border bg-card">
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">{item.label}</p>
              <div className="flex items-baseline gap-2">
                <p className="text-2xl font-bold text-card-foreground">
                  {item.value}
                </p>
                <span className="text-xs text-accent">{item.change}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Report Usage by Country */}
        <Card className="border-border bg-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-semibold text-card-foreground">
              Uso de Reportes por País
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-75">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={usageByCountry} layout="vertical">
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="oklch(0.28 0.01 260)"
                    horizontal={true}
                    vertical={false}
                  />
                  <XAxis
                    type="number"
                    stroke="oklch(0.65 0.01 260)"
                    fontSize={12}
                  />
                  <YAxis
                    dataKey="country"
                    type="category"
                    stroke="oklch(0.65 0.01 260)"
                    fontSize={12}
                    width={80}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "oklch(0.18 0.008 260)",
                      border: "1px solid oklch(0.28 0.01 260)",
                      borderRadius: "8px",
                      color: "oklch(0.95 0 0)",
                    }}
                  />
                  <Legend />
                  <Bar
                    dataKey="reports"
                    fill={chartColors[0]}
                    radius={[0, 4, 4, 0]}
                    name="Reportes"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Monthly Trends */}
        <Card className="border-border bg-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-semibold text-card-foreground">
              Tendencias Mensuales
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-75">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyTrends}>
                  <defs>
                    <linearGradient
                      id="colorReports"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="5%"
                        stopColor={chartColors[0]}
                        stopOpacity={0.3}
                      />
                      <stop
                        offset="95%"
                        stopColor={chartColors[0]}
                        stopOpacity={0}
                      />
                    </linearGradient>
                    <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="5%"
                        stopColor={chartColors[1]}
                        stopOpacity={0.3}
                      />
                      <stop
                        offset="95%"
                        stopColor={chartColors[1]}
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="oklch(0.28 0.01 260)"
                  />
                  <XAxis
                    dataKey="month"
                    stroke="oklch(0.65 0.01 260)"
                    fontSize={12}
                  />
                  <YAxis stroke="oklch(0.65 0.01 260)" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "oklch(0.18 0.008 260)",
                      border: "1px solid oklch(0.28 0.01 260)",
                      borderRadius: "8px",
                      color: "oklch(0.95 0 0)",
                    }}
                  />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="reports"
                    stroke={chartColors[0]}
                    fillOpacity={1}
                    fill="url(#colorReports)"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="users"
                    stroke={chartColors[1]}
                    fillOpacity={1}
                    fill="url(#colorUsers)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Category Distribution */}
        <Card className="border-border bg-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-semibold text-card-foreground">
              Distribución por Categoría
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex h-75 items-center">
              <div className="w-1/2">
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={categoryDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {categoryDistribution.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={chartColors[index]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--color-accent)",
                        border: "1px solid var(--border-color)",
                        borderRadius: "8px",
                        color: "var(--color-accent)",
                      }}
                      formatter={(value: number | undefined) => [
                        `${value}%`,
                        "Compartir",
                      ]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="w-1/2 space-y-3">
                {categoryDistribution.map((item, index) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: chartColors[index] }}
                      />
                      <span className="text-sm text-muted-foreground">
                        {item.name}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-medium text-card-foreground">
                        {item.count}
                      </span>
                      <span className="ml-2 text-xs text-muted-foreground">
                        ({item.value}%)
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* User Activity Heatmap */}
        <Card className="border-border bg-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-semibold text-card-foreground">
              Mapa de calor por Actividad de Usuarios
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-75">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={userActivityData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="oklch(0.28 0.01 260)"
                  />
                  <XAxis
                    dataKey="hour"
                    stroke="oklch(0.65 0.01 260)"
                    fontSize={12}
                  />
                  <YAxis stroke="oklch(0.65 0.01 260)" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "oklch(0.18 0.008 260)",
                      border: "1px solid oklch(0.28 0.01 260)",
                      borderRadius: "8px",
                      color: "oklch(0.95 0 0)",
                    }}
                  />
                  <Legend />
                  <Bar
                    dataKey="mon"
                    stackId="a"
                    fill={chartColors[0]}
                    name="Lun"
                  />
                  <Bar
                    dataKey="tue"
                    stackId="a"
                    fill={chartColors[1]}
                    name="Mar"
                  />
                  <Bar
                    dataKey="wed"
                    stackId="a"
                    fill={chartColors[2]}
                    name="Mie"
                  />
                  <Bar
                    dataKey="thu"
                    stackId="a"
                    fill={chartColors[3]}
                    name="Jue"
                  />
                  <Bar
                    dataKey="fri"
                    stackId="a"
                    fill={chartColors[4]}
                    name="Vie"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Downloads Trend */}
      <Card className="border-border bg-card">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-base font-semibold text-card-foreground">
            Tendencía de Descargas
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-50">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyTrends}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="oklch(0.28 0.01 260)"
                />
                <XAxis
                  dataKey="month"
                  stroke="oklch(0.65 0.01 260)"
                  fontSize={12}
                />
                <YAxis stroke="oklch(0.65 0.01 260)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(0.18 0.008 260)",
                    border: "1px solid oklch(0.28 0.01 260)",
                    borderRadius: "8px",
                    color: "oklch(0.95 0 0)",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="downloads"
                  stroke={chartColors[0]}
                  strokeWidth={3}
                  dot={{ fill: chartColors[0], strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: chartColors[0], strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
