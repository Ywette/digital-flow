import type { StoryId } from "@/content/services";
import type { StoryProps } from "./common";
import WebStory from "./WebStory";
import SeoStory from "./SeoStory";
import AdsStory from "./AdsStory";
import SocialStory from "./SocialStory";
import BrandStory from "./BrandStory";

export const STORIES: Record<StoryId, (p: StoryProps) => React.JSX.Element> = {
  web: WebStory,
  seo: SeoStory,
  ads: AdsStory,
  social: SocialStory,
  brand: BrandStory,
};
