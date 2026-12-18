import AboutPage from "@/components/about/AboutPage";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "About",
  description:
    "I’m Alexi Cañamo, a computer science student in Manila and an AI engineering intern at Ode with Anthropic. Explore my story on an interactive canvas.",
  path: "/about",
  image: "/og?page=about",
});

export default function Page() {
  return <AboutPage />;
}
