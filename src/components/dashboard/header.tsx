"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  IconSearch,
  IconBell,
  IconUser,
  IconSettings,
  IconLogout,
  IconMoon,
  IconSun,
} from "@tabler/icons-react";
import { useTheme } from "next-themes";

interface HeaderProps {
  sidebarCollapsed: boolean;
}

export function Header({ sidebarCollapsed }: HeaderProps) {
  const [searchFocused, setSearchFocused] = useState(false);

  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    document.documentElement.classList.toggle("light", newTheme === "light");
  };

  return (
    <header
      className="fixed right-0 top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/95 px-6 backdrop-blur supports-backdrop-filter:bg-background/60"
      style={{ left: sidebarCollapsed ? "4rem" : "16rem" }}
    >
      <div className="relative w-full max-w-md">
        <IconSearch
          size={18}
          className={`absolute left-3 top-1/2 -translate-y-1/2 transition-colors ${
            searchFocused ? "text-primary" : "text-muted-foreground"
          }`}
        />
        <Input
          type="search"
          placeholder="Busca reportes, países, categorías..."
          className="h-10 w-full bg-secondary pl-10 pr-4 text-sm transition-all focus:ring-2 focus:ring-primary/20"
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
        />
      </div>

      <div className="flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon" className="relative">
              <IconBell size={20} className="text-muted-foreground" />
              <Badge className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-sm bg-primary p-0 text-xs text-primary-foreground">
                3
              </Badge>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel>Notificaciones</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="flex flex-col items-start gap-1 py-3">
              <span className="font-medium">Nuevo Reporte Subido</span>
              <span className="text-xs text-muted-foreground">
                Reporte Financiero Brasil Q4 - 2 min atras
              </span>
            </DropdownMenuItem>
            <DropdownMenuItem className="flex flex-col items-start gap-1 py-3">
              <span className="font-medium">Reporte compratido contigo</span>
              <span className="text-xs text-muted-foreground">
                Resumen de Operaciones México - 1 hora atras
              </span>
            </DropdownMenuItem>
            <DropdownMenuItem className="flex flex-col items-start gap-1 py-3">
              <span className="font-medium">Análisis Listo</span>
              <span className="text-xs text-muted-foreground">
                Resumen generado del mes del mes - 3 horas atras
              </span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button variant="outline" size="icon" onClick={toggleTheme}>
          {theme === "dark" ? (
            <IconSun
              size={20}
              className="text-muted-foreground transition-transform hover:rotate-45"
            />
          ) : (
            <IconMoon
              size={20}
              className="text-muted-foreground transition-transform hover:-rotate-12"
            />
          )}
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center gap-2 px-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src="/placeholder-avatar.jpg" alt="User" />
                <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                  IS
                </AvatarFallback>
              </Avatar>
              <div className="hidden flex-col items-start md:flex">
                <span className="text-sm font-medium">Ing Simple</span>
                <span className="text-xs text-muted-foreground">
                  Desarrollo de Aplicaciones
                </span>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <IconUser size={16} className="mr-2" />
              Perfil
            </DropdownMenuItem>
            <DropdownMenuItem>
              <IconSettings size={16} className="mr-2" />
              Configuración
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive">
              <IconLogout size={16} className="mr-2" />
              Cerrar sesión
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
