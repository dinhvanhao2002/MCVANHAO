import { events } from "./events";
export const timeline = events.map((e) => ({
  date: e.time,
  title: e.title,
  text: e.body,
}));
