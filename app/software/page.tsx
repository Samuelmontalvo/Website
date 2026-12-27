import { pageMetadata } from "../page-metadata";
import { SoftwarePage } from "../software-page";

export const metadata = pageMetadata(
  "/software",
  "en",
  "Software",
  "Software by Samuel Montalvo: a practice app for exercise science certifications, and research code for exercise testing, performance testing and metabolomics.",
);

export default function Software() {
  return <SoftwarePage locale="en" />;
}
