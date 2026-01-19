"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Map,
  MapMarker,
  MarkerContent,
  MarkerTooltip,
} from "@/components/ui/map";
import { IconX } from "@tabler/icons-react";
import { Button } from "../ui/button";

interface Country {
  id: string;
  name: string;
  reports: number;
  lng: number;
  lat: number;
}

const countries: Country[] = [
  { id: "mx", name: "Mexico", reports: 42, lng: -99.1332, lat: 19.4326 },
  { id: "gt", name: "Guatemala", reports: 8, lng: -90.5069, lat: 14.6349 },
  { id: "co", name: "Colombia", reports: 35, lng: -74.0721, lat: 4.711 },
  { id: "ve", name: "Venezuela", reports: 12, lng: -66.9036, lat: 10.4806 },
  { id: "ec", name: "Ecuador", reports: 15, lng: -78.4678, lat: -0.1807 },
  { id: "pe", name: "Peru", reports: 28, lng: -77.0428, lat: -12.0464 },
  { id: "br", name: "Brazil", reports: 58, lng: -47.9292, lat: -15.8267 },
  { id: "bo", name: "Bolivia", reports: 10, lng: -68.1193, lat: -16.4897 },
  { id: "py", name: "Paraguay", reports: 7, lng: -57.5759, lat: -25.2637 },
  { id: "cl", name: "Chile", reports: 32, lng: -70.6693, lat: -33.4489 },
  { id: "ar", name: "Argentina", reports: 45, lng: -58.3816, lat: -34.6037 },
  { id: "uy", name: "Uruguay", reports: 5, lng: -56.1645, lat: -34.9011 },
];

export function LatamMap() {
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);

  const getMarkerSize = (reports: number) => {
    if (reports >= 50) return 16;
    if (reports >= 30) return 14;
    if (reports >= 15) return 12;
    return 10;
  };

  const getMarkerColor = (reports: number) => {
    if (reports >= 50) return "bg-primary";
    if (reports >= 30) return "bg-purple-400";
    if (reports >= 15) return "bg-violet-400";
    return "bg-pink-400";
  };

  return (
    <Card className="border-border bg-card">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-semibold text-card-foreground">
          Cobertura Regional
        </CardTitle>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 rounded-full bg-primary" />
            <span className="text-muted-foreground">{"50+ reportes"}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 rounded-full bg-violet-400" />
            <span className="text-muted-foreground">30-49</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 rounded-full bg-purple-400" />
            <span className="text-muted-foreground">15-29</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 rounded-full bg-pink-400" />
            <span className="text-muted-foreground">{"<15"}</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="relative h-100 w-full overflow-hidden rounded-lg">
          <Map center={[-65, -10]} zoom={3} minZoom={2} maxZoom={8}>
            {countries.map((country) => {
              const size = getMarkerSize(country.reports);
              const colorClass = getMarkerColor(country.reports);
              const isSelected = selectedCountry?.id === country.id;

              return (
                <MapMarker
                  key={country.id}
                  longitude={country.lng}
                  latitude={country.lat}
                  onClick={() => setSelectedCountry(country)}
                >
                  <MarkerContent>
                    <div
                      className={`flex items-center justify-center rounded-full transition-all duration-300 ${colorClass} ${
                        isSelected
                          ? "scale-125 shadow-lg ring-2 ring-primary/50"
                          : "hover:scale-110"
                      }`}
                      style={{ width: size, height: size }}
                    >
                      <span className="text-[10px] font-bold text-white">
                        {country.reports}
                      </span>
                    </div>
                  </MarkerContent>

                  <MarkerTooltip className="bg-background">
                    <div className="text-center">
                      <div className="font-semibold text-accent-foreground">
                        {country.name}
                      </div>
                      <div className="text-muted-foreground">
                        {country.reports} reportes
                      </div>
                    </div>
                  </MarkerTooltip>
                </MapMarker>
              );
            })}
          </Map>

          {selectedCountry && (
            <div className="absolute bottom-4 left-4 right-4 z-20 rounded-lg border border-border bg-popover/95 p-4 backdrop-blur">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-base text-popover-foreground">
                    {selectedCountry.name}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {selectedCountry.reports} reportes totales
                  </p>
                </div>

                <Badge
                  variant="secondary"
                  className="bg-primary/10 text-primary"
                >
                  Ver Reportes
                </Badge>
              </div>

              <Button
                size="icon"
                onClick={() => setSelectedCountry(null)}
                className="absolute -top-2 -right-2 size-6"
              >
                <IconX />
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
