import { createFileRoute, notFound } from "@tanstack/react-router";

import Markdown from "@/components/Markdown";

import { storeInfo } from "content-collections";

export const Route = createFileRoute("/store")({
  component: RouteComponent,
  loader: () => {
    if (!storeInfo) {
      throw notFound();
    }
    return { storeInfo };
  },
});

function RouteComponent() {
  const { storeInfo } = Route.useLoaderData();

  return (
    <div>
      <Markdown content={storeInfo.content} />
    </div>
  );
}
