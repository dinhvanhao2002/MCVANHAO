const stage = "Sân khấu",
  host = "Dẫn chương trình",
  portrait = "Chân dung";
const photoTags = {
  0: [portrait, host],
  1: [host, portrait],
  3: [portrait],
  4: ["Cúi chào", stage],
  5: ["Đọc kịch bản", stage],
  6: [stage, "Giao lưu"],
  7: ["Giao lưu", stage],
};
export const photos = Object.fromEntries(
  Object.entries(photoTags).map(([key, tags]) => {
    const id = Number(key);
    return [
      id,
      {
        id,
        tags: [...tags, "Sự kiện doanh nghiệp"],
        src: "/images/gallery/" + id + "-1800.webp",
        thumb: "/images/gallery/" + id + "-600.webp",
        ratio: id < 4 ? "3/4" : "1",
      },
    ];
  }),
);
