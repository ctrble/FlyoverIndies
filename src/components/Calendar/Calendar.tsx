import styles from "./Calendar.module.css";

export default function Calendar() {
  return (
    <div className={styles.wrapper}>
      <iframe
        src="https://calendar.google.com/calendar/embed?height=600&wkst=2&ctz=America%2FChicago&showPrint=0&mode=AGENDA&title=Flyover%20Indies&showCalendars=0&src=MW8zZnJnc2pvOGpzZmdyZXVxOGQ4bnE5ajBAZ3JvdXAuY2FsZW5kYXIuZ29vZ2xlLmNvbQ&color=%230078fc"
        width="600"
        height="300"
        className={styles.embed}
        title="Flyover Indies Google Event Calendar"
      />
    </div>
  );
}
