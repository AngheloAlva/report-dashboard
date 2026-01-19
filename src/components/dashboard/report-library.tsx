"use client";

import { useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import {
  IconSearch,
  IconLayoutGrid,
  IconList,
  IconDownload,
  IconShare,
  IconCalendar,
  IconFilter,
  IconX,
  IconFolder,
  IconFolderOpen,
  IconFile,
  IconChevronRight,
  IconDotsVertical,
  IconEdit,
  IconTrash,
  IconFolderPlus,
  IconArrowLeft,
  IconHome,
  IconCopy,
  IconScissors,
} from "@tabler/icons-react";

interface FileItem {
  id: string;
  name: string;
  type: "folder" | "file";
  country?: string;
  countryCode?: string;
  category?: string;
  date?: string;
  status?: string;
  downloads?: number;
  parentId: string | null;
}

const initialItems: FileItem[] = [
  // Root folders
  { id: "folder-1", name: "Reportes Brasil", type: "folder", parentId: null },
  { id: "folder-2", name: "Reportes México", type: "folder", parentId: null },
  {
    id: "folder-3",
    name: "Reportes Argentina",
    type: "folder",
    parentId: null,
  },
  { id: "folder-4", name: "Reportes Chile", type: "folder", parentId: null },
  {
    id: "folder-5",
    name: "Resúmenes Regionales",
    type: "folder",
    parentId: null,
  },

  // Brazil subfolders and files
  {
    id: "folder-1-1",
    name: "Financiero",
    type: "folder",
    parentId: "folder-1",
  },
  {
    id: "folder-1-2",
    name: "Operaciones",
    type: "folder",
    parentId: "folder-1",
  },
  { id: "folder-1-3", name: "Ventas", type: "folder", parentId: "folder-1" },

  // Brazil Financial files
  {
    id: "file-1",
    name: "Resumen Financiero Q4 2025",
    type: "file",
    country: "Brasil",
    countryCode: "BR",
    category: "Financiero",
    date: "2026-01-15",
    status: "Publicado",
    downloads: 234,
    parentId: "folder-1-1",
  },
  {
    id: "file-2",
    name: "Reporte Presupuesto Anual",
    type: "file",
    country: "Brasil",
    countryCode: "BR",
    category: "Financiero",
    date: "2026-01-10",
    status: "Publicado",
    downloads: 189,
    parentId: "folder-1-1",
  },
  {
    id: "file-3",
    name: "Reporte Cumplimiento Tributario",
    type: "file",
    country: "Brasil",
    countryCode: "BR",
    category: "Financiero",
    date: "2026-01-08",
    status: "Borrador",
    downloads: 45,
    parentId: "folder-1-1",
  },

  // Brazil Operations files
  {
    id: "file-4",
    name: "Reporte Excelencia Operacional",
    type: "file",
    country: "Brasil",
    countryCode: "BR",
    category: "Operaciones",
    date: "2026-01-14",
    status: "Publicado",
    downloads: 156,
    parentId: "folder-1-2",
  },
  {
    id: "file-5",
    name: "Análisis Cadena de Suministro",
    type: "file",
    country: "Brasil",
    countryCode: "BR",
    category: "Operaciones",
    date: "2026-01-12",
    status: "En Revisión",
    downloads: 78,
    parentId: "folder-1-2",
  },

  // Brazil Sales files
  {
    id: "file-6",
    name: "Desempeño de Ventas Q4",
    type: "file",
    country: "Brasil",
    countryCode: "BR",
    category: "Ventas",
    date: "2026-01-11",
    status: "Publicado",
    downloads: 312,
    parentId: "folder-1-3",
  },

  // Mexico subfolders and files
  {
    id: "folder-2-1",
    name: "Financiero",
    type: "folder",
    parentId: "folder-2",
  },
  {
    id: "folder-2-2",
    name: "Cumplimiento",
    type: "folder",
    parentId: "folder-2",
  },

  {
    id: "file-7",
    name: "Reporte Financiero Q4 México",
    type: "file",
    country: "México",
    countryCode: "MX",
    category: "Financiero",
    date: "2026-01-13",
    status: "Publicado",
    downloads: 145,
    parentId: "folder-2-1",
  },
  {
    id: "file-8",
    name: "Auditoría de Cumplimiento 2025",
    type: "file",
    country: "México",
    countryCode: "MX",
    category: "Cumplimiento",
    date: "2026-01-09",
    status: "Publicado",
    downloads: 67,
    parentId: "folder-2-2",
  },

  // Argentina files
  { id: "folder-3-1", name: "Ventas", type: "folder", parentId: "folder-3" },
  {
    id: "file-9",
    name: "Análisis Anual de Ventas",
    type: "file",
    country: "Argentina",
    countryCode: "AR",
    category: "Ventas",
    date: "2026-01-13",
    status: "Publicado",
    downloads: 189,
    parentId: "folder-3-1",
  },
  {
    id: "file-10",
    name: "Estrategia Expansión de Mercado",
    type: "file",
    country: "Argentina",
    countryCode: "AR",
    category: "Ventas",
    date: "2026-01-07",
    status: "Borrador",
    downloads: 56,
    parentId: "folder-3-1",
  },

  // Chile files
  {
    id: "folder-4-1",
    name: "Operaciones",
    type: "folder",
    parentId: "folder-4",
  },
  {
    id: "file-11",
    name: "Optimización Logística",
    type: "file",
    country: "Chile",
    countryCode: "CL",
    category: "Operaciones",
    date: "2026-01-06",
    status: "Publicado",
    downloads: 98,
    parentId: "folder-4-1",
  },

  // Regional Summaries
  {
    id: "file-12",
    name: "Panorama LATAM Q4",
    type: "file",
    country: "Regional",
    countryCode: "LATAM",
    category: "Financiero",
    date: "2026-01-16",
    status: "Publicado",
    downloads: 445,
    parentId: "folder-5",
  },
  {
    id: "file-13",
    name: "Resumen Regional de Ventas",
    type: "file",
    country: "Regional",
    countryCode: "LATAM",
    category: "Ventas",
    date: "2026-01-15",
    status: "Publicado",
    downloads: 378,
    parentId: "folder-5",
  },
  // More files for Regional Summaries
  {
    id: "file-14",
    name: "Análisis Comparativo Regional",
    type: "file",
    country: "Regional",
    countryCode: "LATAM",
    category: "Operaciones",
    date: "2026-01-14",
    status: "Publicado",
    downloads: 256,
    parentId: "folder-5",
  },
  {
    id: "file-15",
    name: "KPIs Consolidados LATAM",
    type: "file",
    country: "Regional",
    countryCode: "LATAM",
    category: "Financiero",
    date: "2026-01-12",
    status: "En Revisión",
    downloads: 189,
    parentId: "folder-5",
  },

  // More Brazil files in subfolders
  {
    id: "file-16",
    name: "Proyecciones Financieras 2026",
    type: "file",
    country: "Brasil",
    countryCode: "BR",
    category: "Financiero",
    date: "2026-01-05",
    status: "Borrador",
    downloads: 23,
    parentId: "folder-1-1",
  },
  {
    id: "file-17",
    name: "Estado de Resultados Q4",
    type: "file",
    country: "Brasil",
    countryCode: "BR",
    category: "Financiero",
    date: "2026-01-16",
    status: "Publicado",
    downloads: 312,
    parentId: "folder-1-1",
  },
  {
    id: "file-18",
    name: "Métricas de Productividad",
    type: "file",
    country: "Brasil",
    countryCode: "BR",
    category: "Operaciones",
    date: "2026-01-13",
    status: "Publicado",
    downloads: 145,
    parentId: "folder-1-2",
  },
  {
    id: "file-19",
    name: "Inventario y Almacenamiento",
    type: "file",
    country: "Brasil",
    countryCode: "BR",
    category: "Operaciones",
    date: "2026-01-11",
    status: "Publicado",
    downloads: 98,
    parentId: "folder-1-2",
  },
  {
    id: "file-20",
    name: "Análisis de Conversión",
    type: "file",
    country: "Brasil",
    countryCode: "BR",
    category: "Ventas",
    date: "2026-01-15",
    status: "Publicado",
    downloads: 267,
    parentId: "folder-1-3",
  },
  {
    id: "file-21",
    name: "Embudo de Ventas Q4",
    type: "file",
    country: "Brasil",
    countryCode: "BR",
    category: "Ventas",
    date: "2026-01-10",
    status: "En Revisión",
    downloads: 134,
    parentId: "folder-1-3",
  },

  // More Mexico files
  {
    id: "file-22",
    name: "Balance General 2025",
    type: "file",
    country: "México",
    countryCode: "MX",
    category: "Financiero",
    date: "2026-01-14",
    status: "Publicado",
    downloads: 223,
    parentId: "folder-2-1",
  },
  {
    id: "file-23",
    name: "Flujo de Caja Mensual",
    type: "file",
    country: "México",
    countryCode: "MX",
    category: "Financiero",
    date: "2026-01-08",
    status: "Publicado",
    downloads: 178,
    parentId: "folder-2-1",
  },
  {
    id: "file-24",
    name: "Reporte de Riesgos",
    type: "file",
    country: "México",
    countryCode: "MX",
    category: "Cumplimiento",
    date: "2026-01-12",
    status: "En Revisión",
    downloads: 89,
    parentId: "folder-2-2",
  },
  {
    id: "file-25",
    name: "Certificaciones ISO",
    type: "file",
    country: "México",
    countryCode: "MX",
    category: "Cumplimiento",
    date: "2026-01-07",
    status: "Publicado",
    downloads: 56,
    parentId: "folder-2-2",
  },

  // More Argentina files
  {
    id: "file-26",
    name: "Segmentación de Clientes",
    type: "file",
    country: "Argentina",
    countryCode: "AR",
    category: "Ventas",
    date: "2026-01-15",
    status: "Publicado",
    downloads: 198,
    parentId: "folder-3-1",
  },
  {
    id: "file-27",
    name: "ROI Campañas Marketing Q4",
    type: "file",
    country: "Argentina",
    countryCode: "AR",
    category: "Ventas",
    date: "2026-01-11",
    status: "Publicado",
    downloads: 167,
    parentId: "folder-3-1",
  },

  // More Chile files
  {
    id: "file-28",
    name: "Eficiencia de Rutas",
    type: "file",
    country: "Chile",
    countryCode: "CL",
    category: "Operaciones",
    date: "2026-01-14",
    status: "Publicado",
    downloads: 123,
    parentId: "folder-4-1",
  },
  {
    id: "file-29",
    name: "Costos de Transporte",
    type: "file",
    country: "Chile",
    countryCode: "CL",
    category: "Operaciones",
    date: "2026-01-09",
    status: "Borrador",
    downloads: 67,
    parentId: "folder-4-1",
  },

  // Files directly in country folders (not in subfolders)
  {
    id: "file-30",
    name: "Resumen Ejecutivo Brasil 2025",
    type: "file",
    country: "Brasil",
    countryCode: "BR",
    category: "Financiero",
    date: "2026-01-17",
    status: "Publicado",
    downloads: 523,
    parentId: "folder-1",
  },
  {
    id: "file-31",
    name: "Dashboard Anual México",
    type: "file",
    country: "México",
    countryCode: "MX",
    category: "Financiero",
    date: "2026-01-16",
    status: "Publicado",
    downloads: 412,
    parentId: "folder-2",
  },
  {
    id: "file-32",
    name: "Informe Trimestral Argentina",
    type: "file",
    country: "Argentina",
    countryCode: "AR",
    category: "Financiero",
    date: "2026-01-15",
    status: "Publicado",
    downloads: 334,
    parentId: "folder-3",
  },
  {
    id: "file-33",
    name: "Métricas Clave Chile Q4",
    type: "file",
    country: "Chile",
    countryCode: "CL",
    category: "Operaciones",
    date: "2026-01-14",
    status: "En Revisión",
    downloads: 267,
    parentId: "folder-4",
  },

  // Files at root level
  {
    id: "file-34",
    name: "Informe Consolidado LATAM 2025",
    type: "file",
    country: "Regional",
    countryCode: "LATAM",
    category: "Financiero",
    date: "2026-01-18",
    status: "Publicado",
    downloads: 892,
    parentId: null,
  },
  {
    id: "file-35",
    name: "Tendencias del Mercado Regional",
    type: "file",
    country: "Regional",
    countryCode: "LATAM",
    category: "Ventas",
    date: "2026-01-17",
    status: "Publicado",
    downloads: 678,
    parentId: null,
  },
  {
    id: "file-36",
    name: "Análisis de Competencia",
    type: "file",
    country: "Regional",
    countryCode: "LATAM",
    category: "Ventas",
    date: "2026-01-16",
    status: "En Revisión",
    downloads: 445,
    parentId: null,
  },
];

const categories = [
  "Todas las Categorías",
  "Financiero",
  "Operaciones",
  "Ventas",
  "Cumplimiento",
];
const statuses = ["Todos los Estados", "Publicado", "Borrador", "En Revisión"];

const countryFlags: Record<string, string> = {
  BR: "🇧🇷",
  MX: "🇲🇽",
  AR: "🇦🇷",
  CL: "🇨🇱",
  CO: "🇨🇴",
  PE: "🇵🇪",
  LATAM: "🌎",
};

const categoryColors: Record<string, string> = {
  Finanzas: "bg-purple-500/20 text-purple-500",
  Operaciones: "bg-violet-400/20 text-violet-400",
  Ventas: "bg-pink-500/20 text-pink-500",
  Cumplimiento: "bg-indigo-500/20 text-indigo-500",
};

const statusColors: Record<string, string> = {
  Publicado: "bg-emerald-500/20 text-emerald-500 border-emerald-500/30",
  Borrador: "bg-muted text-muted-foreground border-muted-foreground/30",
  "En Revisión": "bg-blue-500/20 text-blue-500 border-blue-500/30",
};

export function ReportLibrary() {
  const [items, setItems] = useState<FileItem[]>(initialItems);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(
    "Todas las Categorías",
  );
  const [selectedStatus, setSelectedStatus] = useState("Todos los Estados");
  const [currentFolderId, setCurrentFolderId] = useState<string | null>(null);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [newFolderDialogOpen, setNewFolderDialogOpen] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [renameDialogOpen, setRenameDialogOpen] = useState(false);
  const [renameTarget, setRenameTarget] = useState<FileItem | null>(null);
  const [renameName, setRenameName] = useState("");
  const [clipboard, setClipboard] = useState<{
    items: string[];
    action: "copy" | "cut";
  } | null>(null);

  // Get breadcrumb path
  const getBreadcrumbs = useMemo(() => {
    const breadcrumbs: { id: string | null; name: string }[] = [
      { id: null, name: "Inicio" },
    ];
    let current = currentFolderId;
    const visited = new Set<string>();

    while (current && !visited.has(current)) {
      visited.add(current);
      const folder = items.find((i) => i.id === current);
      if (folder) {
        breadcrumbs.splice(1, 0, { id: folder.id, name: folder.name });
        current = folder.parentId;
      } else {
        break;
      }
    }

    return breadcrumbs;
  }, [currentFolderId, items]);

  // Get current folder contents
  const currentItems = useMemo(() => {
    let filtered = items.filter((item) => item.parentId === currentFolderId);

    if (searchQuery) {
      filtered = filtered.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    if (selectedCategory !== "Todas las Categorías") {
      filtered = filtered.filter(
        (item) => item.type === "folder" || item.category === selectedCategory,
      );
    }

    if (selectedStatus !== "Todos los Estados") {
      filtered = filtered.filter(
        (item) => item.type === "folder" || item.status === selectedStatus,
      );
    }

    // Sort: folders first, then files
    return filtered.sort((a, b) => {
      if (a.type === "folder" && b.type === "file") return -1;
      if (a.type === "file" && b.type === "folder") return 1;
      return a.name.localeCompare(b.name);
    });
  }, [items, currentFolderId, searchQuery, selectedCategory, selectedStatus]);

  const handleFolderOpen = (folderId: string) => {
    setCurrentFolderId(folderId);
    setSelectedItems([]);
  };

  const handleGoBack = () => {
    if (currentFolderId) {
      const currentFolder = items.find((i) => i.id === currentFolderId);
      setCurrentFolderId(currentFolder?.parentId || null);
    }
    setSelectedItems([]);
  };

  const handleCreateFolder = () => {
    if (!newFolderName.trim()) return;

    const newFolder: FileItem = {
      id: `folder-${Date.now()}`,
      name: newFolderName.trim(),
      type: "folder",
      parentId: currentFolderId,
    };

    setItems([...items, newFolder]);
    setNewFolderDialogOpen(false);
    setNewFolderName("");
  };

  const handleRename = () => {
    if (!renameTarget || !renameName.trim()) return;

    setItems(
      items.map((item) =>
        item.id === renameTarget.id
          ? { ...item, name: renameName.trim() }
          : item,
      ),
    );
    setRenameDialogOpen(false);
    setRenameTarget(null);
    setRenameName("");
  };

  const handleDelete = (itemIds: string[]) => {
    // Get all descendants of folders being deleted
    const toDelete = new Set(itemIds);
    let changed = true;
    while (changed) {
      changed = false;
      for (const item of items) {
        if (
          item.parentId &&
          toDelete.has(item.parentId) &&
          !toDelete.has(item.id)
        ) {
          toDelete.add(item.id);
          changed = true;
        }
      }
    }

    setItems(items.filter((item) => !toDelete.has(item.id)));
    setSelectedItems([]);
  };

  const handleCopy = (itemIds: string[]) => {
    setClipboard({ items: itemIds, action: "copy" });
  };

  const handleCut = (itemIds: string[]) => {
    setClipboard({ items: itemIds, action: "cut" });
  };

  const handlePaste = () => {
    if (!clipboard) return;

    if (clipboard.action === "cut") {
      setItems(
        items.map((item) =>
          clipboard.items.includes(item.id)
            ? { ...item, parentId: currentFolderId }
            : item,
        ),
      );
    } else {
      // Copy: create duplicates
      const newItems: FileItem[] = [];
      for (const itemId of clipboard.items) {
        const original = items.find((i) => i.id === itemId);
        if (original) {
          newItems.push({
            ...original,
            id: `${original.type}-${Date.now()}-${Math.random()}`,
            name: `${original.name} (copy)`,
            parentId: currentFolderId,
          });
        }
      }
      setItems([...items, ...newItems]);
    }

    setClipboard(null);
  };

  const openRenameDialog = (item: FileItem) => {
    setRenameTarget(item);
    setRenameName(item.name);
    setRenameDialogOpen(true);
  };

  const toggleItemSelection = (itemId: string) => {
    setSelectedItems((prev) =>
      prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId],
    );
  };

  const activeFilters = [
    selectedCategory !== "Todas las Categorías" && selectedCategory,
    selectedStatus !== "Todos los Estados" && selectedStatus,
  ].filter(Boolean);

  const clearFilters = () => {
    setSelectedCategory("Todas las Categorías");
    setSelectedStatus("Todos los Estados");
    setSearchQuery("");
  };

  const folderCount = currentItems.filter((i) => i.type === "folder").length;
  const fileCount = currentItems.filter((i) => i.type === "file").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Biblioteca de Reportes
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Navega y administra todos tus reportes LATAM en un solo lugar.
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Button
            className="gap-2 text-sm"
            onClick={() => setNewFolderDialogOpen(true)}
          >
            <IconFolderPlus size={16} />
            Nueva Carpeta
          </Button>
          {clipboard && (
            <Button variant="secondary" className="gap-2" onClick={handlePaste}>
              Pegar ({clipboard.items.length})
            </Button>
          )}
          {selectedItems.length > 0 && (
            <>
              <Button
                variant="secondary"
                className="gap-2"
                onClick={() => handleCopy(selectedItems)}
              >
                <IconCopy size={16} />
                Copiar
              </Button>
              <Button
                variant="secondary"
                className="gap-2"
                onClick={() => handleCut(selectedItems)}
              >
                <IconScissors size={16} />
                Cortar
              </Button>
              <Button
                variant="destructive"
                className="gap-2"
                onClick={() => handleDelete(selectedItems)}
              >
                <IconTrash size={16} />
                Eliminar ({selectedItems.length})
              </Button>
            </>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 justify-between">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={handleGoBack}
            disabled={!currentFolderId}
          >
            <IconArrowLeft size={18} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => setCurrentFolderId(null)}
          >
            <IconHome size={18} />
          </Button>
          <div className="h-4 w-px bg-border" />
          <nav className="flex items-center gap-1 overflow-x-auto">
            {getBreadcrumbs.map((crumb, index) => (
              <div key={crumb.id || "root"} className="flex items-center">
                {index > 0 && (
                  <IconChevronRight
                    size={14}
                    className="text-muted-foreground mx-1"
                  />
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  className={`h-7 px-2 ${crumb.id === currentFolderId ? "text-primary" : "text-muted-foreground"}`}
                  onClick={() => setCurrentFolderId(crumb.id)}
                >
                  {crumb.name}
                </Button>
              </div>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant={viewMode === "grid" ? "default" : "ghost"}
            size="icon"
            onClick={() => setViewMode("grid")}
            className={
              viewMode === "grid" ? "bg-primary text-primary-foreground" : ""
            }
          >
            <IconLayoutGrid size={18} />
          </Button>
          <Button
            variant={viewMode === "list" ? "default" : "ghost"}
            size="icon"
            onClick={() => setViewMode("list")}
            className={
              viewMode === "list" ? "bg-primary text-primary-foreground" : ""
            }
          >
            <IconList size={18} />
          </Button>
        </div>
      </div>

      <Card className="border-border bg-card p-0">
        <CardContent className="p-4">
          <div className="flex justify-between gap-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1 max-w-md">
                <IconSearch
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <Input
                  value={searchQuery}
                  className="bg-secondary w-72 pl-10"
                  placeholder="Buscar en carpeta actual..."
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <IconFilter size={16} />
                  <span className="text-sm font-medium">Filtros:</span>
                </div>
                <Select
                  value={selectedCategory}
                  onValueChange={setSelectedCategory}
                >
                  <SelectTrigger className="w-40 bg-secondary">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select
                  value={selectedStatus}
                  onValueChange={setSelectedStatus}
                >
                  <SelectTrigger className="w-40 bg-secondary">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {statuses.map((status) => (
                      <SelectItem key={status} value={status}>
                        {status}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button variant="outline" className="gap-1">
                  <IconCalendar size={16} />
                  Rango de Fechas
                </Button>
              </div>

              {activeFilters.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-medium text-muted-foreground">
                    Activos:
                  </span>
                  {activeFilters.map((filter, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="gap-1 bg-primary/10 text-primary"
                    >
                      {filter}
                    </Badge>
                  ))}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearFilters}
                    className="h-6 px-2 text-xs"
                  >
                    <IconX size={14} className="mr-1" />
                    Limpiar todo
                  </Button>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="text-sm font-medium text-muted-foreground">
        {folderCount} {folderCount === 1 ? "carpeta" : "carpetas"}, {fileCount}{" "}
        {fileCount === 1 ? "archivo" : "archivos"}
        {selectedItems.length > 0 &&
          ` (${selectedItems.length} ${selectedItems.length === 1 ? "seleccionado" : "seleccionados"})`}
      </div>

      {viewMode === "grid" ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {currentItems.map((item) => (
            <Card
              key={item.id}
              className={`group cursor-pointer py-0 border-border bg-card transition-all duration-200 hover:border-primary/50 hover:shadow-md ${
                selectedItems.includes(item.id)
                  ? "ring-2 ring-primary border-primary"
                  : ""
              }`}
              onClick={(e) => {
                if (e.ctrlKey || e.metaKey) {
                  toggleItemSelection(item.id);
                } else if (item.type === "folder") {
                  handleFolderOpen(item.id);
                }
              }}
              onDoubleClick={() => {
                if (item.type === "folder") {
                  handleFolderOpen(item.id);
                }
              }}
            >
              <CardContent className="p-0">
                <div className="relative h-40 overflow-hidden  flex items-center justify-center">
                  {item.type === "folder" ? (
                    <div className="absolute inset-0 bg-linear-to-br from-primary/20 via-primary/5 to-chart-2/20 group-hover:from-primary/20 group-hover:via-primary/10 group-hover:to-chart-2/20 transition-all duration-200">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <IconFolder
                          size={72}
                          className="text-primary/70 stroke-1 group-hover:text-primary transition-colors"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="absolute inset-0 bg-linear-to-br from-purple-500/20 via-purple-500/5 to-violet-500/20 group-hover:from-purple-500/20 group-hover:via-purple-500/10 group-hover:to-violet-500/20 transition-all duration-200">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <IconFile
                          size={56}
                          className="text-primary/70 stroke-1 group-hover:text-primary/70 transition-colors"
                        />
                      </div>
                    </div>
                  )}
                  {item.type === "file" && item.status && (
                    <div className="absolute right-3 top-3">
                      <Badge
                        className={`${statusColors[item.status]} text-xs font-medium`}
                      >
                        {item.status}
                      </Badge>
                    </div>
                  )}

                  <div
                    className="absolute left-3 top-3 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleItemSelection(item.id);
                    }}
                  >
                    <div
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center shadow-sm ${
                        selectedItems.includes(item.id)
                          ? "bg-primary border-primary"
                          : "border-muted-foreground/50 bg-background/80 backdrop-blur-sm"
                      }`}
                    >
                      {selectedItems.includes(item.id) && (
                        <IconX size={12} className="text-primary-foreground" />
                      )}
                    </div>
                  </div>
                </div>

                <div className="p-4 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-sm text-card-foreground line-clamp-2 group-hover:text-primary transition-colors leading-snug">
                      {item.name}
                    </h3>
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        asChild
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <IconDotsVertical size={14} />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        {item.type === "folder" && (
                          <DropdownMenuItem
                            onClick={() => handleFolderOpen(item.id)}
                          >
                            <IconFolderOpen size={16} className="mr-2" />
                            Abrir
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem
                          onClick={() => openRenameDialog(item)}
                        >
                          <IconEdit size={16} className="mr-2" />
                          Renombrar
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleCopy([item.id])}>
                          <IconCopy size={16} className="mr-2" />
                          Copiar
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleCut([item.id])}>
                          <IconScissors size={16} className="mr-2" />
                          Cortar
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() => handleDelete([item.id])}
                        >
                          <IconTrash size={16} className="mr-2" />
                          Eliminar
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  {item.type === "file" && (
                    <>
                      <div className="flex items-center gap-1.5">
                        <span className="text-base">
                          {countryFlags[item.countryCode || ""]}
                        </span>
                        <span className="text-xs text-muted-foreground font-medium">
                          {item.country}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <Badge
                          variant="secondary"
                          className={`${categoryColors[item.category || ""]} text-xs`}
                        >
                          {item.category}
                        </Badge>
                        <span className="text-xs text-muted-foreground font-medium">
                          {item.downloads} descargas
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-2.5 mt-1 border-t border-border">
                        <span className="text-xs text-muted-foreground font-medium">
                          {item.date &&
                            new Date(item.date).toLocaleDateString("es-ES", {
                              month: "short",
                              day: "numeric",
                            })}
                        </span>
                        <div className="flex gap-0.5">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 hover:bg-secondary"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <IconDownload
                              size={14}
                              className="text-muted-foreground"
                            />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 hover:bg-secondary"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <IconShare
                              size={14}
                              className="text-muted-foreground"
                            />
                          </Button>
                        </div>
                      </div>
                    </>
                  )}

                  {item.type === "folder" && (
                    <div className="text-xs text-muted-foreground font-medium pt-1">
                      {items.filter((i) => i.parentId === item.id).length}{" "}
                      {items.filter((i) => i.parentId === item.id).length === 1
                        ? "elemento"
                        : "elementos"}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {currentItems.map((item) => (
            <Card
              key={item.id}
              className={`group cursor-pointer border-border bg-card transition-all duration-300 hover:border-primary/30 ${
                selectedItems.includes(item.id)
                  ? "ring-2 ring-primary border-primary"
                  : ""
              }`}
              onClick={(e) => {
                if (e.ctrlKey || e.metaKey) {
                  toggleItemSelection(item.id);
                } else if (item.type === "folder") {
                  handleFolderOpen(item.id);
                }
              }}
              onDoubleClick={() => {
                if (item.type === "folder") {
                  handleFolderOpen(item.id);
                }
              }}
            >
              <CardContent className="flex items-center gap-4 p-4">
                <div
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleItemSelection(item.id);
                  }}
                >
                  <div
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                      selectedItems.includes(item.id)
                        ? "bg-primary border-primary"
                        : "border-muted-foreground bg-background"
                    }`}
                  >
                    {selectedItems.includes(item.id) && (
                      <IconX size={12} className="text-primary-foreground" />
                    )}
                  </div>
                </div>

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-secondary">
                  {item.type === "folder" ? (
                    <IconFolder size={28} className="text-primary" />
                  ) : (
                    <IconFile size={24} className="text-primary/60" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-card-foreground truncate group-hover:text-primary transition-colors">
                    {item.name}
                  </h3>
                  <div className="flex items-center gap-4 mt-1">
                    {item.type === "file" && (
                      <>
                        <div className="flex items-center gap-1">
                          <span>{countryFlags[item.countryCode || ""]}</span>
                          <span className="text-sm text-muted-foreground">
                            {item.country}
                          </span>
                        </div>
                        <Badge
                          variant="secondary"
                          className={categoryColors[item.category || ""]}
                        >
                          {item.category}
                        </Badge>
                      </>
                    )}
                    {item.type === "folder" && (
                      <span className="text-sm text-muted-foreground font-medium">
                        {items.filter((i) => i.parentId === item.id).length}{" "}
                        {items.filter((i) => i.parentId === item.id).length ===
                        1
                          ? "elemento"
                          : "elementos"}
                      </span>
                    )}
                  </div>
                </div>

                {item.type === "file" && (
                  <div className="hidden sm:flex items-center gap-6">
                    <Badge className={statusColors[item.status || ""]}>
                      {item.status}
                    </Badge>
                    <span className="text-sm text-muted-foreground font-medium w-24">
                      {item.downloads} descargas
                    </span>
                    <span className="text-sm text-muted-foreground font-medium w-24">
                      {item.date &&
                        new Date(item.date).toLocaleDateString("es-ES", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                    </span>
                  </div>
                )}

                <div className="flex gap-1">
                  {item.type === "file" && (
                    <>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <IconDownload
                          size={16}
                          className="text-muted-foreground"
                        />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <IconShare
                          size={16}
                          className="text-muted-foreground"
                        />
                      </Button>
                    </>
                  )}
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      asChild
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <IconDotsVertical size={16} />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      {item.type === "folder" && (
                        <DropdownMenuItem
                          onClick={() => handleFolderOpen(item.id)}
                        >
                          <IconFolderOpen size={16} className="mr-2" />
                          Abrir
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem onClick={() => openRenameDialog(item)}>
                        <IconEdit size={16} className="mr-2" />
                        Renombrar
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleCopy([item.id])}>
                        <IconCopy size={16} className="mr-2" />
                        Copiar
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleCut([item.id])}>
                        <IconScissors size={16} className="mr-2" />
                        Cortar
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        className="text-destructive"
                        onClick={() => handleDelete([item.id])}
                      >
                        <IconTrash size={16} className="mr-2" />
                        Eliminar
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {currentItems.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <IconFolder size={64} className="text-muted-foreground/30 mb-4" />
          <h3 className="text-lg font-semibold text-foreground">
            Esta carpeta está vacía
          </h3>
          <p className="text-sm text-muted-foreground mt-2">
            Crea una nueva carpeta o mueve archivos aquí para comenzar.
          </p>
          <Button
            variant="secondary"
            className="mt-6 gap-2"
            onClick={() => setNewFolderDialogOpen(true)}
          >
            <IconFolderPlus size={16} />
            Nueva Carpeta
          </Button>
        </div>
      )}

      <Dialog open={newFolderDialogOpen} onOpenChange={setNewFolderDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Crear Nueva Carpeta</DialogTitle>
            <DialogDescription>
              Ingresa un nombre para la nueva carpeta.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Label>Nombre de la Carpeta</Label>
            <Input
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              placeholder="Ingresa el nombre de la carpeta"
              className="mt-2"
              onKeyDown={(e) => {
                if (e.key === "Enter") handleCreateFolder();
              }}
            />
          </div>
          <DialogFooter>
            <Button
              variant="secondary"
              onClick={() => setNewFolderDialogOpen(false)}
            >
              Cancelar
            </Button>
            <Button onClick={handleCreateFolder}>Crear Carpeta</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={renameDialogOpen} onOpenChange={setRenameDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              Renombrar{" "}
              {renameTarget?.type === "folder" ? "Carpeta" : "Archivo"}
            </DialogTitle>
            <DialogDescription>Ingresa un nuevo nombre.</DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Label>Nuevo Nombre</Label>
            <Input
              value={renameName}
              onChange={(e) => setRenameName(e.target.value)}
              placeholder="Ingresa el nuevo nombre"
              className="mt-2"
              onKeyDown={(e) => {
                if (e.key === "Enter") handleRename();
              }}
            />
          </div>
          <DialogFooter>
            <Button
              variant="secondary"
              onClick={() => setRenameDialogOpen(false)}
            >
              Cancelar
            </Button>
            <Button onClick={handleRename}>Renombrar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
