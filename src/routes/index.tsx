import { createFileRoute } from "@tanstack/react-router";
import EventCalendar from "../components/EventCalendar";
export const Route = createFileRoute("/")({ component: App });

function App() {
  return (
    <main className="">
      <section className="">
        this is the index
        <br />
        <EventCalendar />
      </section>
    </main>
  );
}
