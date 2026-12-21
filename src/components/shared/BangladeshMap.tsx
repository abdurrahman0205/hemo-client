"use client";

import bd from "bangladesh-geojson";
import type { Feature, Geometry } from "geojson";
import { MapPin } from "lucide-react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";
import { Badge } from "@/components/ui/badge";

const GEO_URL = "/data/bangladesh.geojson";

const MAJOR_DISTRICTS = [
  "Dhaka",
  "Tangail",
  "Chattogram",
  "Rajshahi",
  "Khulna",
  "Sylhet",
  "Barishal",
  "Rangpur",
  "Mymensingh",
  "Cox's Bazar",
];

const DISTRICT_PINS: { name: string; coordinates: [number, number] }[] =
  MAJOR_DISTRICTS.map((name) => {
    const district = bd.getDistricts().find((d) => d.name === name);
    if (!district) return null;
    return {
      name,
      coordinates: [Number(district.long), Number(district.lat)] as [
        number,
        number,
      ],
    };
  }).filter(
    (pin): pin is { name: string; coordinates: [number, number] } =>
      pin !== null,
  );

// d3-geo expects polygon exterior rings to wind clockwise and holes
// counter-clockwise. Normalize the source GeoJSON so shapes render correctly.
const ringArea = (ring: number[][]) => {
  let area = 0;
  for (let i = 0; i < ring.length - 1; i++) {
    area += ring[i][0] * ring[i + 1][1] - ring[i + 1][0] * ring[i][1];
  }
  return area / 2;
};

const rewindPolygon = (polygon: number[][][]): number[][][] =>
  polygon.map((ring, index) => {
    const isCounterClockwise = ringArea(ring) > 0;
    const keepOrientation =
      index === 0 ? !isCounterClockwise : isCounterClockwise;
    return keepOrientation ? ring : [...ring].reverse();
  });

const parseGeographies = (features: Feature<Geometry>[]) =>
  features.map((feature) => {
    const { geometry } = feature;
    if (geometry.type === "Polygon") {
      return {
        ...feature,
        geometry: {
          ...geometry,
          coordinates: rewindPolygon(geometry.coordinates),
        },
      };
    }
    if (geometry.type === "MultiPolygon") {
      return {
        ...feature,
        geometry: {
          ...geometry,
          coordinates: geometry.coordinates.map(rewindPolygon),
        },
      };
    }
    return feature;
  });

type BangladeshMapProps = {
  selectedDistrict: string;
  selectedAreaLabel: string;
  donorCount: number;
  onSelectDistrict: (district: string) => void;
};

const BangladeshMap = ({
  selectedDistrict,
  selectedAreaLabel,
  donorCount,
  onSelectDistrict,
}: BangladeshMapProps) => {
  return (
    <div className="relative flex min-h-[440px] flex-col overflow-hidden rounded-xl bg-card">
      {/* Top Badge */}
      <div className="pointer-events-none absolute left-3 top-3 z-[500]">
        <Badge
          variant="secondary"
          className="gap-1.5 rounded-full bg-white/95 text-xs font-medium text-foreground shadow-sm dark:bg-[#161013]/95"
        >
          <MapPin className="h-3.5 w-3.5 text-hemo dark:text-rose-400" />
          Bangladesh Donor Network
        </Badge>
      </div>

      {/* Flat Vector Map of Bangladesh */}
      <div className="h-[440px] w-full">
        <ComposableMap
          width={420}
          height={470}
          projection="geoMercator"
          projectionConfig={{ center: [90.34, 23.61], scale: 3500 }}
          className="h-full w-full"
          aria-label="Map of Bangladesh showing major districts"
        >
          <Geographies geography={GEO_URL} parseGeographies={parseGeographies}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="#efe6e1"
                  stroke="#d6c3b9"
                  strokeWidth={0.4}
                  tabIndex={-1}
                  className="fill-[#efe6e1] stroke-[#d6c3b9] outline-none dark:fill-[#24171c] dark:stroke-[#3b252e]"
                />
              ))
            }
          </Geographies>

          {DISTRICT_PINS.map((pin) => {
            const isSelected = selectedDistrict === pin.name;
            const handleSelect = () =>
              onSelectDistrict(isSelected ? "" : pin.name);

            return (
              <Marker key={pin.name} coordinates={pin.coordinates}>
                {/* biome-ignore lint/a11y/useSemanticElements: SVG marker has to stay inside the map group */}
                <g
                  className="group cursor-pointer outline-none"
                  role="button"
                  tabIndex={0}
                  aria-label={`Select ${pin.name}`}
                  onClick={handleSelect}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      handleSelect();
                    }
                  }}
                >
                  <title>{pin.name}</title>
                  {isSelected && (
                    <circle r={9} fill="#9F1239" opacity={0.35}>
                      <animate
                        attributeName="r"
                        values="9;20"
                        dur="1.8s"
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="opacity"
                        values="0.4;0"
                        dur="1.8s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  )}
                  <circle
                    r={isSelected ? 6.5 : 4.5}
                    fill={isSelected ? "#9F1239" : "#FB7185"}
                    stroke="#ffffff"
                    strokeWidth={isSelected ? 2.5 : 1.75}
                    className="transition-all duration-200 group-hover:stroke-[3px]"
                  />
                  <text
                    y={isSelected ? -13 : -10}
                    textAnchor="middle"
                    className={`pointer-events-none select-none fill-foreground text-[10px] font-semibold transition-opacity duration-200 ${
                      isSelected
                        ? "opacity-100"
                        : "opacity-0 group-hover:opacity-100"
                    }`}
                    stroke="var(--card)"
                    strokeWidth={3}
                    paintOrder="stroke"
                    strokeLinejoin="round"
                  >
                    {pin.name}
                  </text>
                </g>
              </Marker>
            );
          })}
        </ComposableMap>
      </div>

      {/* Bottom Legend */}
      <div className="pointer-events-none absolute bottom-3 left-3 z-[500] flex items-center gap-3 rounded-xl border border-border bg-card/95 px-3 py-2 text-[11px] text-muted-foreground shadow-md backdrop-blur-sm">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FB7185]" />
          Major district
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#9F1239]" />
          Selected
        </span>
      </div>

      {/* Floating Info Card */}
      <div className="pointer-events-none absolute bottom-3 right-3 z-[500] rounded-xl border border-border bg-card/95 px-3.5 py-2.5 text-right shadow-md backdrop-blur-sm">
        <p className="text-xs font-semibold text-foreground">
          {selectedAreaLabel}
        </p>
        <p className="text-[11px] text-muted-foreground">
          {donorCount} Active Donor{donorCount !== 1 ? "s" : ""}
        </p>
      </div>
    </div>
  );
};

export default BangladeshMap;
