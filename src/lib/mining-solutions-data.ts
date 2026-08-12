import type { MiningSolutionsCatalog } from "@/types/mining-solutions";

/**
 * Placeholder catalog matching the Mining Solutions megamenu structure.
 * Replace/augment from JSON later without changing the UI components.
 */
export const miningSolutionsCatalog: MiningSolutionsCatalog = {
  cta: {
    title: "Planning a Mining Farm?",
    description: "From site to power and cooling, we help you build scalable, fully managed operations.",
    href: "/contact",
  },
  categories: [
    {
      id: "hydro-cooling",
      title: "Hydro Cooling",
      description: "Silent operation, superior cooling.",
      icon: "hydro",
      series: [
        {
          id: "antminer-home-racks",
          brandLabel: "Antminer Series",
          title: "5-120kW Home Racks",
          image: "/images/site/placeholder.webp",
          href: "/mining-solutions/hydro-cooling?series=antminer-home-racks",
          products: [
            {
              id: "ap-m2-12kw",
              name: "AP-M2 12kW (2*S19/S21/S23 Hyd)",
              image: "/images/site/placeholder.webp",
              href: "/mining-solutions/hydro-cooling?product=ap-m2-12kw",
            },
            {
              id: "antrack-v1-24kw",
              name: "ANTRACK V1 24kW (4*S19/S21/S23 Hyd)",
              image: "/images/site/placeholder.webp",
              href: "/mining-solutions/hydro-cooling?product=antrack-v1-24kw",
            },
            {
              id: "antrack-v1-30kw",
              name: "ANTRACK V1 30kW (5*S19/S21/S23 Hyd)",
              image: "/images/site/placeholder.webp",
              href: "/mining-solutions/hydro-cooling?product=antrack-v1-30kw",
            },
            {
              id: "antrack-v1-36kw",
              name: "ANTRACK V1 36kW (6*S19/S21/S23 Hyd)",
              image: "/images/site/placeholder.webp",
              href: "/mining-solutions/hydro-cooling?product=antrack-v1-36kw",
            },
          ],
        },
        {
          id: "whatsminer-home-racks",
          brandLabel: "Whatsminer Series",
          title: "5-120kW Home Racks",
          image: "/images/site/placeholder.webp",
          href: "/mining-solutions/hydro-cooling?series=whatsminer-home-racks",
          products: [
            {
              id: "wm-rack-12kw",
              name: "WM Rack 12kW (2*M63/M66 Hyd)",
              image: "/images/site/placeholder.webp",
              href: "/mining-solutions/hydro-cooling?product=wm-rack-12kw",
            },
            {
              id: "wm-rack-24kw",
              name: "WM Rack 24kW (4*M63/M66 Hyd)",
              image: "/images/site/placeholder.webp",
              href: "/mining-solutions/hydro-cooling?product=wm-rack-24kw",
            },
          ],
        },
        {
          id: "avalon-home-racks",
          brandLabel: "Avalon Series",
          title: "5-120kW Home Racks",
          image: "/images/site/placeholder.webp",
          href: "/mining-solutions/hydro-cooling?series=avalon-home-racks",
          products: [
            {
              id: "av-rack-15kw",
              name: "AV Rack 15kW (Avalon Q hydro)",
              image: "/images/site/placeholder.webp",
              href: "/mining-solutions/hydro-cooling?product=av-rack-15kw",
            },
          ],
        },
      ],
    },
    {
      id: "immersion-cooling",
      title: "Immersion Cooling",
      description: "Overclocking power, high efficiency.",
      icon: "immersion",
      series: [
        {
          id: "antminer-immersion-tanks",
          brandLabel: "Antminer Series",
          title: "Immersion Tanks",
          image: "/images/site/placeholder.webp",
          href: "/mining-solutions/immersion-cooling?series=antminer-immersion-tanks",
          products: [
            {
              id: "tank-24u",
              name: "24U Immersion Tank (S19/S21 compatible)",
              image: "/images/site/placeholder.webp",
              href: "/mining-solutions/immersion-cooling?product=tank-24u",
            },
            {
              id: "tank-48u",
              name: "48U Immersion Tank (fleet ready)",
              image: "/images/site/placeholder.webp",
              href: "/mining-solutions/immersion-cooling?product=tank-48u",
            },
          ],
        },
        {
          id: "whatsminer-immersion",
          brandLabel: "Whatsminer Series",
          title: "Oil / Immersion Kits",
          image: "/images/site/placeholder.webp",
          href: "/mining-solutions/immersion-cooling?series=whatsminer-immersion",
          products: [
            {
              id: "wm-oil-kit",
              name: "M66/M56 Immersion Conversion Kit",
              image: "/images/site/placeholder.webp",
              href: "/mining-solutions/immersion-cooling?product=wm-oil-kit",
            },
          ],
        },
      ],
    },
    {
      id: "air-cooling",
      title: "Air Cooling",
      description: "Proven deployments, flexible install.",
      icon: "air",
      series: [
        {
          id: "air-racks",
          brandLabel: "Facility Series",
          title: "Air-Cooled Racks",
          image: "/images/site/placeholder.webp",
          href: "/mining-solutions/air-cooling?series=air-racks",
          products: [
            {
              id: "air-rack-10",
              name: "10-unit Exhaust Rack",
              image: "/images/site/placeholder.webp",
              href: "/mining-solutions/air-cooling?product=air-rack-10",
            },
            {
              id: "air-rack-20",
              name: "20-unit Container Row",
              image: "/images/site/placeholder.webp",
              href: "/mining-solutions/air-cooling?product=air-rack-20",
            },
          ],
        },
      ],
    },
    {
      id: "power-generation",
      title: "Power Generation",
      description: "Low-cost & stable power.",
      icon: "power",
      series: [
        {
          id: "generator-sets",
          brandLabel: "Power Series",
          title: "Generator Sets",
          image: "/images/site/placeholder.webp",
          href: "/mining-solutions/power-generation?series=generator-sets",
          products: [
            {
              id: "gen-250kw",
              name: "250kW Mining GenSet",
              image: "/images/site/placeholder.webp",
              href: "/mining-solutions/power-generation?product=gen-250kw",
            },
            {
              id: "gen-500kw",
              name: "500kW Mining GenSet",
              image: "/images/site/placeholder.webp",
              href: "/mining-solutions/power-generation?product=gen-500kw",
            },
          ],
        },
      ],
    },
  ],
};
