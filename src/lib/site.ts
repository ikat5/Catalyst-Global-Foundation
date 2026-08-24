/** Global organisation constants used across the layout. */
export const site = {
  name: "Catalyst Global Foundation",
  shortName: "CGF",
  tagline: "Igniting change, one life at a time.",
  email: "info@catalystglobal.org",
  phone: "+880 1700-000000",
  address: "House 12, Road 7, Dhanmondi, Dhaka 1205, Bangladesh",
} as const;

export interface NavLink {
  label: string;
  href: string;
  /** Dummy items render as plain, non-navigating buttons. */
  active: boolean;
}

/** Only "Focus" is interactive — everything else is a visual placeholder. */
export const navLinks: NavLink[] = [
  { label: "About Us", href: "#", active: false },
  { label: "Focus", href: "/focus/education", active: true },
  { label: "Projects", href: "#", active: false },
  { label: "Social Heroes", href: "#", active: false },
  { label: "Join Us", href: "#", active: false },
  { label: "Updates", href: "#", active: false },
];

export const focusLinks = [
  { label: "Education", href: "/focus/education" },
  { label: "Youth", href: "/focus/youth" },
  { label: "Food", href: "/focus/food" },
  { label: "Emergency Flood Relief", href: "/focus/emergency-flood-relief" },
] as const;
