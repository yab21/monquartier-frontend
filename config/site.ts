export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "MonQuartier",
  description:
    "Trouvez facilement les commerces et services près de chez vous, partout en Côte d'Ivoire. Annuaire national gratuit.",
  navItems: [
    {
      label: "Accueil",
      href: "/",
    },
    {
      label: "Services",
      href: "/services",
    },
    {
      label: "Communauté",
      href: "/communaute",
    },
  ],
  navMenuItems: [
    {
      label: "Accueil",
      href: "/",
    },
    {
      label: "Services",
      href: "/services",
    },
    {
      label: "Communauté",
      href: "/communaute",
    },
    {
      label: "Inscrire mon commerce",
      href: "/inscrire",
    },
    {
      label: "Mon espace",
      href: "/mon-espace",
    },
  ],
};
