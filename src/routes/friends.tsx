import { createFileRoute, notFound } from "@tanstack/react-router";
import { otherCommunity } from "content-collections";
import Markdown from "@/components/Markdown";

export const Route = createFileRoute("/friends")({
  component: RouteComponent,
  loader: () => {
    if (!otherCommunity) {
      throw notFound;
    }
    return { otherCommunity };
  },
});

function RouteComponent() {
  const { otherCommunity } = Route.useLoaderData();

  return (
    <div>
      <Markdown content={otherCommunity.content} />
    </div>
  );
}
