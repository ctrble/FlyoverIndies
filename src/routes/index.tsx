import { createFileRoute, notFound } from "@tanstack/react-router";
import { intro } from "content-collections";
import Markdown from "@/components/Markdown";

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
