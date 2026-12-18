import Postcard from "@/components/contact/Postcard";
import { handwriting } from "@/components/frame/handwriting";
import SiteHeader from "@/components/frame/SiteHeader";
import { createMetadata } from "@/lib/seo";
import "@/components/home/home.css";
import "@/components/contact/contact.css";

export const metadata = createMetadata({
  title: "Contact",
  description:
    "Email Alexi Canamo about projects, talks, student tools, events, or a quick hello.",
  path: "/contact",
  image: "/og?page=contact",
});

export default function ContactPage() {
  return (
    <div className={`alx alx-contact ${handwriting.variable}`}>
      <SiteHeader />
      <Postcard />
    </div>
  );
}
