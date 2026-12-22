/**
 * Search titles, page headings and group hand-offs for the service pages.
 *
 * Halo Works and Halo Interiors (halo.ae) must not compete for the same terms.
 * halo.ae owns villa renovation, luxury renovation, fit-out company and the plain
 * "apartment / kitchen / bathroom / home renovation Dubai" searches. Halo Works uses
 * qualified wording: affordable, budget, small, refresh, room upgrades.
 * See docs/seo-fixes-2026-12-22.md before changing a title here.
 */
type ServiceSearch = {
  /** Page title without the brand suffix. Defaults to "<name> in Dubai". */
  title?: string;
  /** Main heading. Defaults to the service name. */
  heading?: string;
  /** Link to the Halo group site that owns the larger or specialist scope. */
  handoff?: { intro: string; label: string; href: string };
};

export const serviceSearch: Record<string, ServiceSearch> = {
  "home-renovation": {
    title: "Budget Home Renovation in Dubai",
    heading: "Budget home renovation",
    handoff: {
      intro: "Planning to renovate the whole property? Halo Interiors, our parent company, covers",
      label: "full home renovation in Dubai",
      href: "https://halo.ae/services/home-renovation-dubai",
    },
  },
  "villa-renovation": {
    title: "Villa Room Upgrades in Dubai",
    handoff: {
      intro: "Renovating the whole villa? Halo Interiors, our parent company, is the",
      label: "luxury villa renovation contractor in Dubai",
      href: "https://halo.ae/services/villa-renovation-dubai",
    },
  },
  "apartment-renovation": {
    title: "Affordable Apartment Renovation in Dubai",
    heading: "Affordable apartment renovation",
    handoff: {
      intro: "For a larger or premium scope, see Halo Interiors’ page on",
      label: "apartment renovation in Dubai",
      href: "https://halo.ae/services/apartment-renovation-dubai",
    },
  },
  "quick-transformations": {
    title: "Flat Refresh & Small Renovations in Dubai",
    heading: "Flat refresh & small renovations",
  },
  "interior-fit-out": {
    title: "Small-Scope Interior Fit-Out in Dubai",
    heading: "Small-scope interior fit-out",
    handoff: {
      intro: "For a full fit-out, Halo Interiors, our parent company, is the",
      label: "interior fit-out company in Dubai",
      href: "https://halo.ae/services/fitout-dubai",
    },
  },
  "office-fit-out": {
    title: "Small Office Refresh in Dubai",
    heading: "Small office refresh",
    handoff: {
      intro: "Fitting out a full floor or a new office? See Halo Interiors’",
      label: "office fit-out and renovation in Dubai",
      href: "https://halo.ae/commercial/offices",
    },
  },
  "hospitality-interiors": {
    handoff: {
      intro: "Opening a new venue? See Halo Interiors’",
      label: "restaurant fit-out in Dubai",
      href: "https://halo.ae/retail/restaurants",
    },
  },
  // Title and heading stay as they are: this page already ranks for retail fit-out searches.
  "retail-fit-out": {
    handoff: {
      intro: "For a larger store or a multi-unit programme, see Halo Interiors’",
      label: "retail fit-out company page",
      href: "https://halo.ae/retail/stores",
    },
  },
  "project-delivery": {
    handoff: {
      intro: "For a complete commercial project, see Halo Interiors’",
      label: "fit-out contractors in Dubai",
      href: "https://halo.ae/services/fitout-dubai",
    },
  },
  "bespoke-joinery": {
    handoff: {
      intro: "For larger or specialist joinery packages, visit the Halo group’s",
      label: "bespoke joinery company, Joinery.ae",
      href: "https://joinery.ae/services",
    },
  },
  "wardrobes-cabinets": {
    handoff: {
      intro: "For larger wardrobe packages, see the Halo group’s",
      label: "fitted wardrobes at Joinery.ae",
      href: "https://joinery.ae/services/wardrobes",
    },
  },
  "flooring-finishes": {
    handoff: {
      intro: "For microcement, terrazzo and other decorative surfaces, visit",
      label: "DecoPaint’s decorative finishes",
      href: "https://decopaint.ae/finishes",
    },
  },
  "swimming-pools": {
    handoff: {
      intro: "To build or refurbish a pool, see Halo Interiors’",
      label: "swimming pool and landscaping company page",
      href: "https://halo.ae/services/landscaping-pools-dubai",
    },
  },
  landscaping: {
    handoff: {
      intro: "For full garden and pool construction, see Halo Interiors’",
      label: "landscaping and pools in Dubai",
      href: "https://halo.ae/services/landscaping-pools-dubai",
    },
  },
};
