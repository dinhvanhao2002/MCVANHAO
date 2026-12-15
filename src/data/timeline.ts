import { events } from "./events";
export const timeline = [
  ...events.map((e) => ({ date: e.time, title: e.title, text: e.body })),
  {
    date: "Định hướng",
    title: "Từ sân khấu sự kiện đến lễ cưới",
    text: "Tôi muốn rèn luyện cách dẫn linh hoạt để mỗi buổi lễ mang dấu ấn riêng của những người trong cuộc.",
  },
];
