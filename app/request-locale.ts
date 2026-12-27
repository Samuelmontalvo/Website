import { headers } from "next/headers";
import type { Locale } from "./page";

// proxy.ts marks every address under /es as Spanish, including addresses that do not exist.
export async function requestLocale(): Promise<Locale> {
  return (await headers()).get("x-site-locale") === "es" ? "es" : "en";
}
