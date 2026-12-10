import { createFileRoute, notFound } from "@tanstack/react-router";

import Markdown from "@/components/Markdown";

import { intro } from "content-collections";

export const Route = createFileRoute("/")({
  component: Home,
  loader: () => {
    if (!intro) {
      throw notFound();
    }
    return { intro };
  },
});

function Home() {
  const { intro } = Route.useLoaderData();

  return (
    <div>
      <Markdown content={intro.content} />
    </div>
  );
}
