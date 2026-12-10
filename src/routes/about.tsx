import { createFileRoute, notFound } from "@tanstack/react-router";

import Markdown from "@/components/Markdown";

import { aboutUs } from "content-collections";

export const Route = createFileRoute("/about")({
  component: About,
  loader: () => {
    if (!aboutUs) {
      throw notFound();
    }
    return { aboutUs };
  },
});

function About() {
  const { aboutUs } = Route.useLoaderData();

  return (
    <div>
      <Markdown content={aboutUs.content} />
    </div>
  );
}
