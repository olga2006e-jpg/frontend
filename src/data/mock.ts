import type { MaintenanceDto } from "../types";

// ✅ Виртуальный пользователь для тестов без бэкенда
export const MOCK_USER = {
  id: 999,
  username: "olga",
  password: "12345", // Только для демо! Никогда не храните пароли так в реальном коде
};

export const MOCK_MAINTENANCES: MaintenanceDto[] = [
  {
    id: 1,
    title: "Фура Mercedes Actros",
    description: "Надёжный транспорт для дальних перевозок. Опытный водитель.",
    image_url: "",
    video_url: "",
    speed_kmh: 80,
    price_per_km: 120,
    likes: 24,
  },
  {
    id: 2,
    title: "Малотоннажный грузовик",
    description: "Городская доставка до 1.5 тонн. Быстро и аккуратно.",
    image_url: "",
    video_url: "",
    speed_kmh: 60,
    price_per_km: 90,
    likes: 18,
  },
  {
    id: 3,
    title: "Авиаперевозка",
    description: "Срочная доставка грузов самолётом. Минимальные сроки.",
    image_url: "",
    video_url: "",
    speed_kmh: 800,
    price_per_km: 500,
    likes: 31,
  },
  {
    id: 4,
    title: "Ж/Д контейнер",
    description: "Экономичная перевозка крупных партий по всей стране.",
    image_url: "",
    video_url: "",
    speed_kmh: 100,
    price_per_km: 45,
    likes: 12,
  },
  {
    id: 5,
    title: "Курьер на авто",
    description: "Доставка документов и мелких посылок по городу за 1 час.",
    image_url: "",
    video_url: "",
    speed_kmh: 40,
    price_per_km: 150,
    likes: 5,
  },
];

export const MOCK_LIKED_IDS = [1, 3];