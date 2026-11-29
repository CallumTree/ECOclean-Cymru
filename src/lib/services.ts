export type ServiceTab = "business" | "homes";

export interface Service {
  id: string;
  tab: ServiceTab;
  title: string;
  line: string;
}

export const tabs: { id: ServiceTab; label: string; intro: string; note?: string }[] = [
  {
    id: "business",
    label: "Business and sites",
    intro: "Offices, shops, pubs and building sites.",
    note: "Close links to the local building trade, so the work follows site rules and handover dates.",
  },
  { id: "homes", label: "Homes and lets", intro: "Holiday lets, rentals and homes." },
];

export const services: Service[] = [
  {
    id: "offices",
    tab: "business",
    title: "Offices, shops and pubs",
    line: "Daily or weekly, including early, evening and weekend. Keyholder option.",
  },
  {
    id: "builders",
    tab: "business",
    title: "Builders and site cleans",
    line: "Welfare units, builder cleans and handover cleans. RAMS supplied before work starts.",
  },
  {
    id: "holiday-lets",
    tab: "homes",
    title: "Holiday let turnovers",
    line: "Timed around check\u2011out and check\u2011in.",
  },
  {
    id: "end-of-tenancy",
    tab: "homes",
    title: "End of tenancy",
    line: "Move-in and move-out cleans.",
  },
  {
    id: "deep-oven",
    tab: "homes",
    title: "Deep and oven cleans",
    line: "Built-up grime properly removed.",
  },
  {
    id: "regular",
    tab: "homes",
    title: "Regular home cleans",
    line: "Weekly or fortnightly, same cleaner each visit.",
  },
];

export const OTHER_SERVICE = { id: "other", title: "Something else" };
