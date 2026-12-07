export type StoryId = "web" | "seo" | "ads" | "social" | "brand";

export type Service = {
  id: StoryId;
  title: string;
  description: string;
  /** one-line caption of the animation story */
  story: string;
};

// Order here = order on the page.
export const services: Service[] = [
  {
    id: "web",
    title: "Web development",
    description: "Fast, accessible websites and web apps, built to last.",
    story: "One bit becomes a website",
  },
  {
    id: "seo",
    title: "SEO",
    description: "Technical and content SEO that brings the right people to you.",
    story: "From page two to #1",
  },
  {
    id: "ads",
    title: "Paid advertising",
    description: "Campaigns that find your audience and are measured in revenue.",
    story: "Lock on to the right people",
  },
  {
    id: "social",
    title: "Social media",
    description: "Content and community that people want to share.",
    story: "One post, endless reach",
  },
  {
    id: "brand",
    title: "Branding & design",
    description: "Identity and interfaces that make you recognisable at a glance.",
    story: "Chaos becomes identity",
  },
];
