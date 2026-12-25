export interface VideoItem {
  title?: string;
  url: string;
  tag?: string;
  description?: string;
}

export const videos: VideoItem[] = [
  {
    title: "MC Dẫn Voice Off",
    tag: "Voice Off",
    description:
      "Phần dẫn giọng đọc Voice Off cho chương trình sự kiện",
    url: "/videos/voiceoff2.mp4",
  },
  {
    tag: "Ca hát",
    url: "/videos/hat1.mp4",
  },
  {
    tag: "Ca hát",
    url: "/videos/hat3.mp4",
  },
];
