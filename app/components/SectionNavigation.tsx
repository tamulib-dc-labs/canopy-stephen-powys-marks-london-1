import React from "react";

/**
 * Links between the pages of one section, in the curators' order. Canopy
 * sorts its own section navigation by file name, which loses that order.
 */
const sections = {
  topics: {
    label: "Topics",
    links: [
      ["buildings", "Buildings"],
      ["travel", "Travel"],
      ["river-thames", "River Thames"],
      ["aerial-photographs", "Aerial Photographs"],
    ],
  },
  browse: {
    label: "Browse categories",
    links: [
      ["london-collection", "London Collection"],
      ["london-collection-part-2", "London Collection, Part 2"],
      ["aerial-photographs", "Aerial photographs"],
      ["river-thames", "River Thames"],
      ["buildings", "Buildings"],
      ["travel", "Travel"],
    ],
  },
  about: {
    label: "About",
    links: [
      ["london-topographical-society", "London Topographical Society", "/about"],
      ["bibliography", "Bibliography"],
      ["acknowledgements", "Acknowledgements"],
    ],
  },
};

type Props = {
  section: keyof typeof sections;
  /** Slug of the page this appears on. Omit on a section's landing page. */
  current?: string;
};

export default function SectionNavigation({ section, current }: Props) {
  const { label, links } = sections[section];
  return (
    <nav className="section-navigation" aria-label={label}>
      <ul>
        {links.map(([slug, title, href]) => (
          <li key={slug}>
            <a
              href={href || `/${section}/${slug}`}
              aria-current={slug === current ? "page" : undefined}
            >
              {title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
