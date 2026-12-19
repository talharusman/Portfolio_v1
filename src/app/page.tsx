import { JsonLd } from "@/components/JsonLd";
import {
  HomeEditorial,
  type EditorialCapability,
  type EditorialContactLink,
  type EditorialOverviewItem,
} from "@/components/home-editorial/HomeEditorial";
import { mergeHomeContent } from "@/data/home";
import type { SiteContent } from "@/data/site-content";
import { getSiteContent } from "@/lib/content";
import { siteUrl } from "@/lib/site";

const capabilityIcons: EditorialCapability["icon"][] = ["ai", "stack", "data"];
const overviewIcons: EditorialOverviewItem["icon"][] = ["stack", "ai", "backend", "app"];

export default async function Home() {
  const content = await getSiteContent();
  return <HomeContent content={content} />;
}

function HomeContent({ content }: { content: SiteContent }) {
  const { expertise, profile, resume } = content;
  const home = mergeHomeContent(content.home);

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: siteUrl,
    jobTitle: profile.role,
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

  const capabilities: EditorialCapability[] = expertise.map((group, index) => ({
    title: group.title,
    items: group.items,
    description: group.description,
    numberLabel: String(index + 1).padStart(2, "0"),
    icon: capabilityIcons[index % capabilityIcons.length],
  }));

  const overview: EditorialOverviewItem[] = home.overview.map((item, index) => ({
    ...item,
    icon: overviewIcons[index % overviewIcons.length],
  }));

  const tickerItems = Array.from(new Set(expertise.flatMap((group) => group.items)));
  const portraitTags = tickerItems.slice(0, 4);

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
        initials={initials}
        name={profile.name}
        tagline={profile.role}
        heroLabel={home.hero.label}
        headline={home.hero.headline}
        heroText={home.hero.description}
        heroActions={home.hero.actions}
        metadataLabels={home.hero.metadata}
        portraitSrc="/images/talha-rusman.png"
        portraitAlt={`Portrait of ${profile.name}`}
        availability={profile.availability}
        location={profile.location}
        focus={home.hero.focus}
        portraitTags={portraitTags}
        overview={overview}
        overviewHeading={home.copy.overviewHeading}
        tickerItems={tickerItems}
        tickerHeading={home.copy.tickerHeading}
        capabilities={capabilities}
        capabilitiesCopy={home.copy.capabilities}
        contactCopy={home.copy.contact}
        ctaHeadline={home.cta.headline}
        ctaEmphasis={home.cta.emphasis}
        ctaText={home.cta.description}
        email={profile.email}
        contactLinks={contactLinks}
      />
    </>
  );
}
