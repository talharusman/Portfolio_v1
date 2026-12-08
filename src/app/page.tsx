import { JsonLd } from "@/components/JsonLd";
import {
  HomeEditorial,
  type EditorialCapability,
  type EditorialContactLink,
  type EditorialOverviewItem,
} from "@/components/home-editorial/HomeEditorial";
import { expertise } from "@/data/expertise";
import { home } from "@/data/home";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { resume } from "@/data/resume";
import { siteUrl } from "@/lib/site";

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

// Short capability-section copy, in the same order as `expertise` (AI & ML,
// Full-Stack, Data & Infrastructure). Titles and tech lists stay data-driven;
// only the label/description strings unique to this page layout live here.
const capabilityDetails: Omit<EditorialCapability, "title" | "items">[] = [
  {
    numberLabel: "01 / AI",
    icon: "ai",
    description:
      "Building, training and evaluating machine learning and deep learning models — then shipping them behind a real interface instead of leaving them in a notebook.",
  },
  {
    numberLabel: "02 / FULL-STACK",
    icon: "stack",
    description:
      "The interfaces, the servers behind them, and the APIs in between — designed as one coherent system rather than three disconnected layers.",
  },
  {
    numberLabel: "03 / DATA",
    icon: "data",
    description:
      "Where the data lives, how it's queried, and how the whole application is packaged, versioned and moved from local to production.",
  },
];

const capabilities: EditorialCapability[] = expertise.map((group, index) => ({
  title: group.title,
  items: group.items,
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

export default function Home() {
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
