const stage = "Sân khấu",
  host = "Dẫn chương trình",
  portrait = "Chân dung";
export const photos = [
  [portrait, host],
  [host, portrait],
  [portrait, host],
  [portrait],
  ["Cúi chào", stage],
  ["Đọc kịch bản", stage],
  [stage, "Giao lưu"],
  ["Giao lưu", stage],
].map((tags, id) => ({
  id,
  tags: [...tags, "Sự kiện doanh nghiệp"],
  src: "/images/gallery/" + id + "-1800.webp",
  thumb: "/images/gallery/" + id + "-600.webp",
  ratio: id < 4 ? "3/4" : "1",
}));
