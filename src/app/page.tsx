import { JsonLd } from "@/components/JsonLd";
import {
  HomeEditorial,
  type EditorialCapability,
  type EditorialContactLink,
  type EditorialOverviewItem,
} from "@/components/home-editorial/HomeEditorial";
import { getSiteContent } from "@/lib/content";
import { siteUrl } from "@/lib/site";

// Number labels and icons for the capability cards, in `expertise` order.
const capabilityDetails: Pick<EditorialCapability, "numberLabel" | "icon">[] = [
  { numberLabel: "01 / AI", icon: "ai" },
  { numberLabel: "02 / FULL-STACK", icon: "stack" },
  { numberLabel: "03 / DATA", icon: "data" },
];

export default async function Home() {
  const { home, expertise, profile, navigation, resume } = await getSiteContent();

  // Facts only: name, title, links and school come from the owner's data files.
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: siteUrl,
    jobTitle: "Full-Stack Developer and AI Engineer",
    description: resume.summary,
    sameAs: profile.links.map((link) => link.href),
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: resume.education.school,
    },
  };

  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  const [heroLabelA, heroLabelB] = home.hero.label.split(" / ");

  const capabilities: EditorialCapability[] = expertise.map((group, index) => ({
    title: group.title,
    items: group.items,
    description: group.description,
    ...capabilityDetails[index],
  }));

  // Short overview-strip copy, matched by title to `home.overview`.
  const overviewDescriptions: Record<string, { description: string; icon: EditorialOverviewItem["icon"] }> = {
    "Full-Stack Development": {
      description: "Interfaces, servers and the APIs that connect them.",
      icon: "stack",
    },
    "AI / Machine Learning": {
      description: "Models trained, evaluated and put to work in products.",
      icon: "ai",
    },
    "Backend Engineering": {
      description: "Reliable services, authentication and data flow.",
      icon: "backend",
    },
    "Intelligent Applications": {
      description: "AI-powered products built end-to-end, ready to deploy.",
      icon: "app",
    },
  };

  const overview: EditorialOverviewItem[] = home.overview.map((title) => ({
    title,
    ...overviewDescriptions[title],
  }));

  const tickerItems = Array.from(new Set(expertise.flatMap((group) => group.items)));

  // Four technologies that genuinely appear in `expertise`, for the portrait tags.
  const portraitTags = ["Python", "Next.js", "FastAPI", "Machine Learning"].filter((tag) =>
    expertise.some((group) => group.items.includes(tag)),
  );

  const ctaSplitAt = home.cta.headline.indexOf("Let’s");
  const ctaHeadlineLead = home.cta.headline.slice(0, ctaSplitAt).trim();
  const ctaHeadlineEm = home.cta.headline.slice(ctaSplitAt).trim();

  const contactLinks: EditorialContactLink[] = profile.links.map((link) => ({
    label: link.label,
    value: link.href,
    href: link.href,
    external: true,
  }));

  return (
    <>
      <JsonLd data={person} />
      <HomeEditorial
        nav={navigation}
        initials={initials}
        name={profile.name}
        tagline="Full-Stack / AI"
        heroLabelA={heroLabelA}
        heroLabelB={heroLabelB}
        headline={home.hero.headline}
        heroText={home.hero.description}
        portraitSrc="/images/talha-rusman.png"
        portraitAlt={`Portrait of ${profile.name}`}
        availability={profile.availability}
        location={profile.location}
        focus="AI Engineering & Full-Stack"
        portraitTags={portraitTags}
        overview={overview}
        tickerItems={tickerItems}
        capabilities={capabilities}
        ctaHeadlineLead={ctaHeadlineLead}
        ctaHeadlineEm={ctaHeadlineEm}
        ctaText={home.cta.description}
        email={profile.email}
        contactLinks={contactLinks}
      />
    </>
  );
}
