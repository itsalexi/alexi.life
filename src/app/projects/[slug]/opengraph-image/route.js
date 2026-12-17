import fs from "node:fs";
import path from "node:path";
import { createOgImageResponse, readMarkdownFrontmatter } from "@/lib/og-image";

export const runtime = "nodejs";

export async function GET(_request, { params }) {
  const { slug } = await params;
  const project = readMarkdownFrontmatter("src/content/projects", slug);

  if (!project) {
    return new Response("Project not found", { status: 404 });
  }

  // Finished share art already has its own lettering. Only use the title
  // overlay for projects that don't supply a 1200 × 630 card.
  const card = path.join(
    process.cwd(),
    "public/images/projects",
    `${slug}-social.png`,
  );
  if (fs.existsSync(card)) {
    return new Response(fs.readFileSync(card), {
      headers: { "Content-Type": "image/png" },
    });
  }

  return createOgImageResponse({
    title: project.title,
    description:
      project.tagline ||
      project.shortDescription ||
      project.description ||
      `${project.title} is a project by Alexi Canamo.`,
    eyebrow: "project",
    image: project.image,
    imagePosition: project.imagePosition,
  });
}
