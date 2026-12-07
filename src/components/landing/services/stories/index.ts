import type { StoryId } from "@/content/services";
import type { StoryProps } from "./common";
import WebStory from "./WebStory";
import AutomationStory from "./AutomationStory";
import SeoStory from "./SeoStory";
import AdsStory from "./AdsStory";
import SocialStory from "./SocialStory";
import BrandStory from "./BrandStory";

export const STORIES: Record<StoryId, (p: StoryProps) => React.JSX.Element> = {
  web: WebStory,
  automation: AutomationStory,
  seo: SeoStory,
  ads: AdsStory,
  social: SocialStory,
  brand: BrandStory,
};
