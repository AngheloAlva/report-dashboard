"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  IconUser,
  IconBell,
  IconShield,
  IconPalette,
  IconLanguage,
  IconCamera,
} from "@tabler/icons-react";
import { useTheme } from "next-themes";

export function SettingsPage() {
  const { setTheme, theme } = useTheme();

  const handleThemeChange = (value: string) => {
    setTheme(value);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Configuración</h1>
        <p className="text-muted-foreground">
          Administra tus preferencias de cuenta y aplicación.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        {/* Settings Navigation */}
        <nav className="space-y-1">
          {[
            { icon: IconUser, label: "Perfil", active: true },
            { icon: IconBell, label: "Notificaciones", active: false },
            { icon: IconShield, label: "Seguridad", active: false },
            { icon: IconPalette, label: "Apariencia", active: false },
            { icon: IconLanguage, label: "Idioma", active: false },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                  item.active
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Settings Content */}
        <div className="space-y-6">
          {/* Profile Settings */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-lg text-card-foreground">
                Información del Perfil
              </CardTitle>
              <CardDescription>
                Actualiza tus detalles de perfil y foto.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Avatar */}
              <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20">
                  <AvatarImage src="/placeholder-avatar.jpg" alt="User" />
                  <AvatarFallback className="bg-primary text-primary-foreground text-xl">
                    IS
                  </AvatarFallback>
                </Avatar>
                <div className="space-y-2">
                  <Button variant="secondary" size="sm" className="gap-2">
                    <IconCamera size={16} />
                    Cambiar Foto
                  </Button>
                  <p className="text-xs text-muted-foreground">
                    JPG, PNG or GIF. Peso maximo 2MB.
                  </p>
                </div>
              </div>

              <Separator className="bg-border" />

              {/* Form Fields */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Nombre</Label>
                  <Input defaultValue="John" className="bg-secondary" />
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Apellido</Label>
                  <Input defaultValue="Doe" className="bg-secondary" />
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Email</Label>
                  <Input
                    defaultValue="john.doe@sgs.com"
                    className="bg-secondary"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Rol</Label>
                  <Input
                    defaultValue="Regional Manager"
                    className="bg-secondary"
                    disabled
                  />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label className="text-muted-foreground">Region</Label>
                  <Select defaultValue="latam">
                    <SelectTrigger className="bg-secondary w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="latam">Chile</SelectItem>
                      <SelectItem value="brazil">Brasil</SelectItem>
                      <SelectItem value="mexico">México</SelectItem>
                      <SelectItem value="argentina">Argentina</SelectItem>
                      <SelectItem value="argentina">Perú</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex justify-end">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Guardar Cambios
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-lg text-card-foreground">
                Preferencias de Notificación
              </CardTitle>
              <CardDescription>
                Establece tus preferencias de notificación para recibir
                actualizaciones y alertas sobre nuevos informes y actividad.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                {
                  title: "Notificaciones por Email",
                  description:
                    "Recibe actualizaciones por correo electrónico sobre nuevos informes y actividad.",
                  defaultChecked: true,
                },
                {
                  title: "Alertas de Reportes",
                  description:
                    "Recibe notificaciones cuando se comparten informes contigo.",
                  defaultChecked: true,
                },
                {
                  title: "Resumen Semanal",
                  description:
                    "Recibe un resumen semanal de la actividad de informes LATAM.",
                  defaultChecked: false,
                },
                {
                  title: "Actualizaciones del Sistema",
                  description:
                    "Manténgase informado sobre el mantenimiento y las actualizaciones del sistema.",
                  defaultChecked: true,
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-center justify-between rounded-lg border border-border p-4"
                >
                  <div className="space-y-0.5">
                    <p className="font-medium text-card-foreground">
                      {item.title}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                  <Switch defaultChecked={item.defaultChecked} />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Appearance Settings */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-lg text-card-foreground">
                Apariencia
              </CardTitle>
              <CardDescription>
                Personaliza cómo se ve la aplicación.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="text-muted-foreground">Tema</Label>
                <Select defaultValue={theme} onValueChange={handleThemeChange}>
                  <SelectTrigger className="w-full bg-secondary">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Claro</SelectItem>
                    <SelectItem value="dark">Oscuro</SelectItem>
                    <SelectItem value="system">Sistema</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground">Idioma</Label>
                <Select defaultValue="en">
                  <SelectTrigger className="w-full bg-secondary">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Español</SelectItem>
                    <SelectItem value="pt">Português</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground">
                  Formato de fecha
                </Label>
                <Select defaultValue="mdy">
                  <SelectTrigger className="w-full bg-secondary">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mdy">MM/DD/YYYY</SelectItem>
                    <SelectItem value="dmy">DD/MM/YYYY</SelectItem>
                    <SelectItem value="ymd">YYYY-MM-DD</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
