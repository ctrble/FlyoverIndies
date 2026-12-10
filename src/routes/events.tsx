import { createFileRoute, notFound } from "@tanstack/react-router";

import Calendar from "@/components/Calendar";
import Markdown from "@/components/Markdown";

import { calendar } from "content-collections";

export const Route = createFileRoute("/events")({
  component: Events,
  loader: () => {
    if (!calendar) {
      throw notFound();
    }
    return { calendar };
  },
});

function Events() {
  const { calendar } = Route.useLoaderData();

  return (
    <div>
      <Markdown content={calendar.content} />
      <Calendar />
    </div>
  );
}
