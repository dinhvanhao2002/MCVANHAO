const stage = "Sân khấu",
  host = "Dẫn chương trình",
  portrait = "Chân dung";
const photoTags = {
  6: [stage, "Giao lưu"],
  8: [host, portrait],
  9: [portrait, stage],
};
export const photos = Object.fromEntries(
  Object.entries(photoTags).map(([key, tags]) => {
    const id = Number(key);
    const isJpg = id >= 8;
    return [
      id,
      {
        id,
        tags: [...tags, "Sự kiện doanh nghiệp"],
        src: isJpg ? `/images/gallery/${id}.jpg` : `/images/gallery/${id}-1800.webp`,
        thumb: isJpg ? `/images/gallery/${id}.jpg` : `/images/gallery/${id}-600.webp`,
        ratio: id < 4 || isJpg ? "3/4" : "1",
      },
    ];
  }),
);
