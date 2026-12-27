import { pageMetadata } from "../page-metadata";
import { AboutPage } from "../about-page";

export const metadata = pageMetadata(
  "/about",
  "en",
  "About",
  "Biography, academic training, funding, service and honors of Samuel Montalvo, Postdoctoral Scholar in Cardiovascular Medicine at Stanford University.",
);

export default function About() {
  return <AboutPage locale="en" />;
}
