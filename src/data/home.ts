// Home page copy. Text supplied by the owner in the Phase 2 brief.
export const home = {
  hero: {
    label: "Full-Stack Developer / AI Engineer",
    headline: "I build intelligent software that solves real problems.",
    description:
      "I work across full-stack engineering and artificial intelligence — designing scalable applications, intelligent systems, and practical AI-powered products from architecture to deployment.",
    focus: "AI Engineering & Full-Stack",
    actions: {
      projects: "Explore My Work",
      contact: "Get In Touch",
      resume: "Download Resume",
    },
    metadata: {
      availability: "Available for",
      location: "Based in",
      focus: "Focus",
    },
  },
  overview: [
    {
      title: "Full-Stack Development",
      description: "Interfaces, servers and the APIs that connect them.",
    },
    {
      title: "AI / Machine Learning",
      description: "Models trained, evaluated and put to work in products.",
    },
    {
      title: "Backend Engineering",
      description: "Reliable services, authentication and data flow.",
    },
    {
      title: "Intelligent Applications",
      description: "AI-powered products built end-to-end, ready to deploy.",
    },
  ],
  copy: {
    overviewHeading: "Core capabilities",
    tickerHeading: "Currently working with",
    capabilities: {
      label: "Engineering capabilities",
      headline: "Three disciplines, one engineering practice.",
      emphasis: "one",
      description:
        "I don’t treat these as separate lanes. Most of what I build sits at the intersection of a trained model, a well-designed backend, and an interface people can actually use.",
    },
    contact: {
      label: "Let’s build something",
      primaryAction: "Start a conversation",
      secondaryAction: "See selected work",
      emailLabel: "Email",
      writeEmailAction: "Write an email",
      copyEmailAction: "Copy",
      copiedEmailAction: "Copied",
      failedEmailAction: "Could not copy",
      openLinkAction: "Open",
    },
  },
  cta: {
    headline: "Have a challenging idea? Let’s build it.",
    emphasis: "Let’s build it.",
    description:
      "Whether it’s an intelligent application, a scalable backend, or an AI-powered product, I’m interested in building meaningful software.",
  },
};

export type HomeContent = typeof home;

type HomeOverviewItem = HomeContent["overview"][number];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Fill new home-page fields for existing backend records and convert the
 * previous title-only overview list to the current editable item shape.
 */
export function mergeHomeContent(value: unknown): HomeContent {
  const remote = isRecord(value) ? value : {};
  const hero = isRecord(remote.hero) ? remote.hero : {};
  const remoteCopy = isRecord(remote.copy) ? remote.copy : {};
  const remoteCapabilities = isRecord(remoteCopy.capabilities) ? remoteCopy.capabilities : {};
  const remoteContact = isRecord(remoteCopy.contact) ? remoteCopy.contact : {};
  const sourceOverview = Array.isArray(remote.overview) ? remote.overview : home.overview;
  const overview: HomeOverviewItem[] = sourceOverview.flatMap((item) => {
    if (typeof item === "string") {
      const fallback = home.overview.find((entry) => entry.title === item);
      return [{ title: item, description: fallback?.description ?? "" }];
    }
    if (
      isRecord(item) &&
      typeof item.title === "string" &&
      typeof item.description === "string"
    ) {
      return [{ title: item.title, description: item.description }];
    }
    return [];
  });

  return {
    ...home,
    ...remote,
    hero: { ...home.hero, ...hero },
    overview: overview.length > 0 ? overview : home.overview,
    copy: {
      ...home.copy,
      ...remoteCopy,
      capabilities: { ...home.copy.capabilities, ...remoteCapabilities },
      contact: { ...home.copy.contact, ...remoteContact },
    },
    cta: { ...home.cta, ...(isRecord(remote.cta) ? remote.cta : {}) },
  } as HomeContent;
}
