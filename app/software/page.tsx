import { pageMetadata } from "../page-metadata";
import { SoftwarePage } from "../software-page";

export const metadata = pageMetadata(
  "/software",
  "en",
  "Software",
  "Teaching apps and research code by Samuel Montalvo for jump analysis, exercise science certification, exercise testing and metabolomics.",
);

export default function Software() {
  return <SoftwarePage locale="en" />;
}
