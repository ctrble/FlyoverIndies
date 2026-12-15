import { createFileRoute, notFound } from "@tanstack/react-router";

import Markdown from "@/components/Markdown";

import { gameMakingResource } from "content-collections";

export const Route = createFileRoute("/resources")({
  component: RouteComponent,
  loader: () => {
    if (!gameMakingResource) {
      throw notFound();
    }
    return { gameMakingResource };
  },
});

function RouteComponent() {
  const { gameMakingResource } = Route.useLoaderData();

  return (
    <div>
      <Markdown content={gameMakingResource.content} />
    </div>
  );
}
