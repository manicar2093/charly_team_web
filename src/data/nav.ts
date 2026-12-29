import type { IconName } from "../types/icon";

export interface NavItem {
  href: string;
  label: string;
  labelMobile: string;
  match: string[];
  icon: IconName;
}

export const navItems: NavItem[] = [
  {
    href: "/",
    label: "Inicio",
    labelMobile: "Inicio",
    match: ["/"],
    icon: "home",
  },
  {
    href: "/suplementos/",
    label: "Suplementos",
    labelMobile: "Suplem.",
    match: ["/suplementos/"],
    icon: "supplements",
  },
  {
    href: "/ropa/",
    label: "Ropa",
    labelMobile: "Ropa",
    match: ["/ropa/"],
    icon: "clothes",
  },
  {
    href: "/recomendados/",
    label: "Expertos",
    labelMobile: "Expertos",
    match: ["/recomendados/"],
    icon: "experts",
  },
  {
    href: "/equipo/",
    label: "Famosos",
    labelMobile: "Famosos",
    match: ["/equipo/"],
    icon: "famous",
  },
  {
    href: "/faq/",
    label: "Preguntas",
    labelMobile: "Dudas",
    match: ["/faq/"],
    icon: "faq",
  },
];
