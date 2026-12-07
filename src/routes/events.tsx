import { createFileRoute } from "@tanstack/react-router";
import Calendar from "@/components/Calendar";
export const Route = createFileRoute("/events")({
  component: Events,
});

function Events() {
  return (
    <div>
      <Calendar />
    </div>
  );
}
