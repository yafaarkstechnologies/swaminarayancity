// Where each page lives, and the chapters each one is linked by from the header and footer.
export const CITY = "/projects/swaminarayan-city";

export type NavItem = { id: string; label: string; href?: string };

// The Swaminarayan City brochure: every one is a section of the City page.
export const sections: NavItem[] = [
  { id: "overview", label: "Overview" },
  { id: "master-plan", label: "Master plan" },
  { id: "amenities", label: "Amenities" },
  { id: "homes", label: "Homes" },
  { id: "location", label: "Location" },
  { id: "gallery", label: "Gallery" },
  { id: "faq", label: "FAQs" },
];

// The group home. An item with its own href leaves the page.
export const groupSections: NavItem[] = [
  { id: "flagship", label: "Swaminarayan City", href: CITY },
  { id: "developer", label: "About us" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
