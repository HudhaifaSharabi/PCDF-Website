import type { Locale } from "./content";
// Boundaries from geoBoundaries (YEM ADM1 simplified).
import boundariesRaw from "./where-we-work-boundaries.json";

export type WorkLocationId = "aden" | "taiz" | "ibb" | "sanaa" | "aldali";

export type GeoJsonGeometry = {
  type: "Polygon" | "MultiPolygon";
  coordinates: number[][][] | number[][][][];
};

const boundaries = boundariesRaw as Record<WorkLocationId, GeoJsonGeometry>;

export type WorkLocation = {
  id: WorkLocationId;
  name: string;
  description: string;
  coordinates: { lat: number; lng: number };
  boundary?: GeoJsonGeometry;
  color?: string;
};

export type WhereWeWorkContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  locationsTitle: string;
  locationsDescription: string;
  locations: WorkLocation[];
};

export const whereWeWorkContent: Record<Locale, WhereWeWorkContent> = {
  en: {
    eyebrow: "Field presence",
    title: "Where We Work",
    subtitle: "Aden, Taiz, Ibb, Sana'a, and Ad Dali' governorates",
    description:
      "We operate through local teams and trusted partners to reach families with protection, education, and mental health support.",
    locationsTitle: "Governorates",
    locationsDescription: "Current field coverage across southern and central Yemen.",
    locations: [
      {
        id: "aden",
        name: "Aden",
        description: "Field teams and partners across Aden governorate.",
        coordinates: { lat: 12.7855, lng: 45.0187 },
        boundary: boundaries.aden,
      },
      {
        id: "taiz",
        name: "Taiz",
        description: "Programs delivered across Taiz governorate.",
        coordinates: { lat: 13.5795, lng: 44.0209 },
        boundary: boundaries.taiz,
      },
      {
        id: "ibb",
        name: "Ibb",
        description: "Community-led initiatives across Ibb governorate.",
        coordinates: { lat: 14.0854, lng: 44.1666 },
        boundary: boundaries.ibb,
      },
      {
        id: "sanaa",
        name: "Sana'a",
        description: "Partner networks supporting families in Sana'a governorate.",
        coordinates: { lat: 15.3964, lng: 44.3074 },
        boundary: boundaries.sanaa,
      },
      {
        id: "aldali",
        name: "Ad Dali'",
        description: "Field activities and services across Ad Dali' governorate.",
        coordinates: { lat: 13.8924, lng: 44.7626 },
        boundary: boundaries.aldali,
      },
    ],
  },
  ar: {
    eyebrow: "\u062d\u0636\u0648\u0631\u0646\u0627 \u0627\u0644\u0645\u064a\u062f\u0627\u0646\u064a",
    title: "\u0623\u064a\u0646 \u0646\u0639\u0645\u0644",
    subtitle:
      "\u0645\u062d\u0627\u0641\u0638\u0627\u062a \u0639\u062f\u0646 \u0648\u062a\u0639\u0632 \u0648\u0625\u0628 \u0648\u0635\u0646\u0639\u0627\u0621 \u0648\u0627\u0644\u0636\u0627\u0644\u0639",
    description:
      "\u0646\u0639\u0645\u0644 \u0645\u0646 \u062e\u0644\u0627\u0644 \u0641\u0631\u0642 \u0645\u062d\u0644\u064a\u0629 \u0648\u0634\u0631\u0627\u0643\u0627\u062a \u0645\u0648\u062b\u0648\u0642\u0629 \u0644\u0644\u0648\u0635\u0648\u0644 \u0625\u0644\u0649 \u0627\u0644\u0623\u0633\u0631 \u0628\u062e\u062f\u0645\u0627\u062a \u0627\u0644\u062d\u0645\u0627\u064a\u0629 \u0648\u0627\u0644\u062a\u0639\u0644\u064a\u0645 \u0648\u0627\u0644\u062f\u0639\u0645 \u0627\u0644\u0646\u0641\u0633\u064a.",
    locationsTitle: "\u0627\u0644\u0645\u062d\u0627\u0641\u0638\u0627\u062a",
    locationsDescription:
      "\u0646\u063a\u0637\u064a \u062d\u0627\u0644\u064a\u0627 \u0645\u0646\u0627\u0637\u0642 \u0645\u062d\u062f\u062f\u0629 \u0641\u064a \u062c\u0646\u0648\u0628 \u0648\u0648\u0633\u0637 \u0627\u0644\u064a\u0645\u0646.",
    locations: [
      {
        id: "aden",
        name: "\u0639\u062f\u0646",
        description:
          "\u0641\u0631\u0642\u0646\u0627 \u0627\u0644\u0645\u064a\u062f\u0627\u0646\u064a\u0629 \u0648\u0634\u0631\u0627\u0643\u0627\u062a\u0646\u0627 \u0627\u0644\u0645\u062d\u0644\u064a\u0629 \u062a\u063a\u0637\u064a \u0645\u062d\u0627\u0641\u0638\u0629 \u0639\u062f\u0646.",
        coordinates: { lat: 12.7855, lng: 45.0187 },
        boundary: boundaries.aden,
      },
      {
        id: "taiz",
        name: "\u062a\u0639\u0632",
        description:
          "\u0646\u0646\u0641\u0630 \u0628\u0631\u0627\u0645\u062c\u0646\u0627 \u0641\u064a \u0645\u062d\u0627\u0641\u0638\u0629 \u062a\u0639\u0632 \u0628\u0627\u0644\u062a\u0646\u0633\u064a\u0642 \u0645\u0639 \u0627\u0644\u0634\u0631\u0643\u0627\u0621.",
        coordinates: { lat: 13.5795, lng: 44.0209 },
        boundary: boundaries.taiz,
      },
      {
        id: "ibb",
        name: "\u0625\u0628",
        description:
          "\u0645\u0628\u0627\u062f\u0631\u0627\u062a \u0645\u062c\u062a\u0645\u0639\u064a\u0629 \u0641\u064a \u0645\u062d\u0627\u0641\u0638\u0629 \u0625\u0628.",
        coordinates: { lat: 14.0854, lng: 44.1666 },
        boundary: boundaries.ibb,
      },
      {
        id: "sanaa",
        name: "\u0635\u0646\u0639\u0627\u0621",
        description:
          "\u0634\u0628\u0643\u0627\u062a \u0627\u0644\u0634\u0631\u0643\u0627\u0621 \u062a\u062f\u0639\u0645 \u0627\u0644\u0623\u0633\u0631 \u0641\u064a \u0645\u062d\u0627\u0641\u0638\u0629 \u0635\u0646\u0639\u0627\u0621.",
        coordinates: { lat: 15.3964, lng: 44.3074 },
        boundary: boundaries.sanaa,
      },
      {
        id: "aldali",
        name: "\u0627\u0644\u0636\u0627\u0644\u0639",
        description:
          "\u0623\u0646\u0634\u0637\u0629 \u0645\u064a\u062f\u0627\u0646\u064a\u0629 \u0648\u062e\u062f\u0645\u0627\u062a \u0641\u064a \u0645\u062d\u0627\u0641\u0638\u0629 \u0627\u0644\u0636\u0627\u0644\u0639.",
        coordinates: { lat: 13.8924, lng: 44.7626 },
        boundary: boundaries.aldali,
      },
    ],
  },
};
