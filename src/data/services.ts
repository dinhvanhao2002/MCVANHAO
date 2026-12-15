export const services = [
  [
    "Tiệc cưới",
    "Kết nối câu chuyện tình yêu của đôi bạn với những lời chúc từ gia đình và bạn bè.",
    0,
  ],
  [
    "Lễ thành hôn",
    "Dẫn dắt nghi thức trao nhẫn, lời thề và lời tri ân cha mẹ.",
    3,
  ],
  [
    "Lễ ăn hỏi",
    "Giới thiệu hai bên gia đình và điều phối trình tự trao lễ.",
    2,
  ],
  [
    "Year End Party",
    "Cùng tập thể nhìn lại một năm qua các phần tổng kết, vinh danh và giao lưu.",
    1,
  ],
  ["Gala Dinner", "Kết nối phần tiệc, biểu diễn và trò chơi giữa các bàn.", 7],
  [
    "Hội nghị, hội thảo",
    "Giới thiệu diễn giả, chuyển chủ đề và điều phối hỏi đáp.",
    5,
  ],
  [
    "Khai trương, khánh thành",
    "Dẫn phần đón khách, phát biểu và nghi thức cắt băng.",
    4,
  ],
  [
    "Sinh nhật, kỷ niệm",
    "Gợi mở những kỷ niệm thân tình qua lời kể và lời chúc.",
    0,
  ],
  [
    "Sự kiện doanh nghiệp",
    "Biên soạn lời dẫn theo thông điệp và tinh thần của thương hiệu.",
    6,
  ],
  [
    "Gameshow, giao lưu",
    "Hướng dẫn luật chơi và mời khán giả cùng tham gia.",
    1,
  ],
].map(([name, text, image]) => ({
  name: "MC " + name,
  text: String(text),
  image: Number(image),
  enabled: true,
}));
