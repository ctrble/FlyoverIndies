import React from "react";
import FullCalendar from "@fullcalendar/react";
import listPlugin from "@fullcalendar/list";
import googleCalendarPlugin from "@fullcalendar/google-calendar";

import {
  googleCalendarApiKey,
  googleCalendarId,
  handleEventClick,
  CONFIG,
} from "../integrations/google-calendar/utilities";

// import { renderEventContent } from "../EventContent";

// import "@fullcalendar/common/main.css";
// import "@fullcalendar/list/main.css";

type EventCalendar = {
  duration: {
    days: number;
  };
};

export default function EventCalendar({
  duration = { days: 14 },
}: EventCalendar) {
  return (
    <FullCalendar
      duration={duration}
      timeZone={CONFIG.timeZone}
      plugins={[googleCalendarPlugin, listPlugin]}
      googleCalendarApiKey={googleCalendarApiKey}
      events={{
        googleCalendarId,
      }}
      eventClick={handleEventClick}
      // eventContent={renderEventContent}
      height="100%"
      contentHeight="auto"
      stickyHeaderDates={false}
      initialView="list"
      titleFormat={CONFIG.titleFormat}
      listDaySideFormat={false}
      listDayFormat={CONFIG.listDayFormat}
    />
  );
}
