import { pageMetadata } from "../page-metadata";
import { ResearchPage } from "../research-page";

export const metadata = pageMetadata(
  "/research",
  "en",
  "Research",
  "Studies by Samuel Montalvo on molecular responses to exercise, exercise testing, sports cardiology and performance, with the design and main result of each.",
);

export default function Research() {
  return <ResearchPage locale="en" />;
}
