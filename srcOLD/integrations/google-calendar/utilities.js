import { isFuture, isBefore, parseISO } from "date-fns";

const googleCalendarApiKey = import.meta.env.VITE_GOOGLE_API_KEY;
const googleCalendarId = import.meta.env.VITE_GOOGLE_CALENDAR_ID;

const CONFIG = {
  timeZone: "CST",
  titleFormat: {
    month: "long",
    year: "numeric",
    day: "numeric",
  },
  listDayFormat: {
    weekday: "long",
    month: "short",
    day: "numeric",
  },
};

// Also, actual link opening is handled in the calendar's eventClick
// see https://fullcalendar.io/docs/eventClick
const handleEventClick = (info) => {
  info.jsEvent.preventDefault();
  if (info.event.url) {
    window.open(info.event.url, "_blank", "noopener noreferrer");
  }
};

const upcomingEvents = (eventsArray) =>
  eventsArray
    .filter((event) => isFuture(parseISO(event.end)))
    .sort((eventA, eventB) => {
      const aIsFirst = isBefore(parseISO(eventA.end), parseISO(eventB.end));
      return aIsFirst ? -1 : 1;
    });

const firstEvent = (eventsArray) => upcomingEvents(eventsArray).slice(0, 1);

export {
  googleCalendarApiKey,
  googleCalendarId,
  handleEventClick,
  upcomingEvents,
  firstEvent,
  CONFIG,
};
