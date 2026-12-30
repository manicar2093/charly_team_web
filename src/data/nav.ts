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
    href: "/expertos/",
    label: "Expertos",
    labelMobile: "Expertos",
    match: ["/expertos/"],
    icon: "experts",
  },
  {
    href: "/famosos/",
    label: "Famosos",
    labelMobile: "Famosos",
    match: ["/famosos/"],
    icon: "famous",
  },
  {
    href: "/preguntas/",
    label: "Preguntas",
    labelMobile: "Dudas",
    match: ["/preguntas/"],
    icon: "faq",
  },
];
