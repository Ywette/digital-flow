import { DEFAULT_LOCALE } from "@/i18n/dictionaries";
import { permanentRedirect } from "next/navigation";

export function GET() {
  permanentRedirect(`/${DEFAULT_LOCALE}`);
}
