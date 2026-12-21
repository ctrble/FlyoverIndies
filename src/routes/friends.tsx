import { createFileRoute, notFound } from "@tanstack/react-router";

import Markdown from "@/components/Markdown";

import { otherCommunity } from "content-collections";

export const Route = createFileRoute('/friends')({
  component: RouteComponent,
  loader: () => {
    if (!otherCommunity) {
      throw notFound
    }
    return { otherCommunity }
  }
})

function RouteComponent() {
  const { otherCommunity } = Route.useLoaderData()

  return (
    <div>
      <Markdown content={otherCommunity.content} />
    </div>
  )
}
