import type { IconName } from "../../lib/clubhouse-data";

// Thin line icons on a 24px grid, drawn with the current text colour.
const paths: Record<IconName, string> = {
  chandelier: "M12 2v4M7 9h10M5 9c0 3 2 5 7 5s7-2 7-5M8 9v3M16 9v3M12 14v3M9 20l3-3 3 3",
  dome: "M3 20h18M5 20v-6a7 7 0 0 1 14 0v6M12 4V2M9 20v-4h6v4",
  film: "M4 5h16v14H4zM8 5v14M16 5v14M4 9h4M4 15h4M16 9h4M16 15h4",
  stage: "M3 20h18M5 20V9l7-5 7 5v11M9 20v-5a3 3 0 0 1 6 0v5",
  water: "M3 15c2 0 2-1.5 4.5-1.5S10 15 12 15s2-1.5 4.5-1.5S19 15 21 15M3 19c2 0 2-1.5 4.5-1.5S10 19 12 19s2-1.5 4.5-1.5S19 19 21 19M8 11V5a2 2 0 0 1 4 0",
  steam: "M8 4c-1.5 1.5 1.5 3 0 4.5M12 4c-1.5 1.5 1.5 3 0 4.5M16 4c-1.5 1.5 1.5 3 0 4.5M4 13h16M6 13v7M18 13v7M4 17h16",
  lotus: "M12 19c-4 0-8-2-9-6 3 0 6 1 9 4 3-3 6-4 9-4-1 4-5 6-9 6zM12 17c-2-2-2.5-6 0-10 2.5 4 2 8 0 10z",
  run: "M14 4.5a1.5 1.5 0 1 0 0 .01M9 21l3-6-3-3 2-5 4 3 3 1M6 12l3-5M12 15l3 3v3",
  dumbbell: "M2 12h3M19 12h3M5 8v8M8 6v12M16 6v12M19 8v8M8 12h8",
  desk: "M3 10h18M5 10v10M19 10v10M8 6h8v4H8zM5 15h14",
  cue: "M3 21L17 7M14 4l6 6M18.5 15.5a2.5 2.5 0 1 0 0 .01",
  paddle: "M14.5 3a6.5 6.5 0 0 1 0 13c-1.5 0-3-.5-4-1.5L5 20l-1-1 5.5-5.5A6.5 6.5 0 0 1 14.5 3zM19.5 19.5a1.5 1.5 0 1 0 0 .01",
  dice: "M4 4h16v16H4zM8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01",
  kite: "M12 2l6 8-6 8-6-8zM6 10h12M12 2v16M12 18c0 2-2 2-2 4",
  music: "M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
  book: "M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14",
  laptop: "M5 6h14v9H5zM3 18h18M10 18l.5-1h3l.5 1",
  dine: "M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 2-2 6 0 8v10",
  leaf: "M5 19C5 10 10 5 20 4c-1 10-6 15-15 15zM5 19l8-8",
  fountain: "M12 3v6M8 6c0 2 2 3 4 3s4-1 4-3M4 13h16M6 13l1 5h10l1-5M9 18v3M15 18v3M3 21h18",
};

export default function AmenityIcon({ name }: { name: IconName }) {
  return (
    <svg className="cb-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
