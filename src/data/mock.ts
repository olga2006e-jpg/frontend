import type { MaintenanceDto } from "../types";

export const MOCK_MAINTENANCES: MaintenanceDto[] = [
  // ===== ФУРЫ И ГРУЗОВИКИ (1-10) =====
  {
    id: 1,
    title: "Фура Mercedes Actros",
    description:
      "Надёжный транспорт для дальних перевозок. Опытный водитель, соблюдение сроков. Страхование груза.",
    image_url: "",
    video_url: "",
    speed_kmh: 80,
    price_per_km: 120,
    likes: 24,
  },
  {
    id: 2,
    title: "Камаз 5490",
    description:
      "Экономичный расход топлива, комфортная кабина. Перевозка до 20 тонн по всей России.",
    image_url: "",
    video_url: "",
    speed_kmh: 75,
    price_per_km: 95,
    likes: 18,
  },
  {
    id: 3,
    title: "Volvo FH16",
    description:
      "Высокая грузоподъёмность, современное оснащение. GPS-отслеживание в реальном времени.",
    image_url: "",
    video_url: "",
    speed_kmh: 90,
    price_per_km: 150,
    likes: 31,
  },
  {
    id: 4,
    title: "Scania R-series",
    description:
      "Мощный двигатель, низкий расход. Идеален для межгородских перевозок тяжёлых грузов.",
    image_url: "",
    video_url: "",
    speed_kmh: 85,
    price_per_km: 140,
    likes: 12,
  },
  {
    id: 5,
    title: "MAN TGX",
    description:
      "Немецкое качество, надёжность в любую погоду. Перевозка сборных грузов.",
    image_url: "",
    video_url: "",
    speed_kmh: 80,
    price_per_km: 130,
    likes: 9,
  },
  {
    id: 6,
    title: "DAF XF",
    description:
      "Эргономичная кабина, низкая стоимость владения. Регулярные рейсы Москва — СПб.",
    image_url: "",
    video_url: "",
    speed_kmh: 85,
    price_per_km: 110,
    likes: 15,
  },
  {
    id: 7,
    title: "Iveco S-Way",
    description:
      "Итальянский дизайн, высокая манёвренность. Доставка в труднодоступные районы.",
    image_url: "",
    video_url: "",
    speed_kmh: 75,
    price_per_km: 105,
    likes: 7,
  },
  {
    id: 8,
    title: "Рено Magnum",
    description:
      "Легендарная модель для дальнобоя. Просторная кабина, надёжный двигатель.",
    image_url: "",
    video_url: "",
    speed_kmh: 80,
    price_per_km: 100,
    likes: 22,
  },
  {
    id: 9,
    title: "Холодильник 20 тонн",
    description:
      "Рефрижератор с контролем температуры. Перевозка скоропортящихся продуктов.",
    image_url: "",
    video_url: "",
    speed_kmh: 70,
    price_per_km: 180,
    likes: 34,
  },
  {
    id: 10,
    title: "Тент 40 футов",
    description:
      "Универсальный полуприцеп. Погрузка сбоку и сверху, любые габариты.",
    image_url: "",
    video_url: "",
    speed_kmh: 80,
    price_per_km: 125,
    likes: 19,
  },

  // ===== СПЕЦТЕХНИКА (11-20) =====
  {
    id: 11,
    title: "Контейнеровоз",
    description:
      "Перевозка 20- и 40-футовых контейнеров. Работаем с портами и терминалами.",
    image_url: "",
    video_url: "",
    speed_kmh: 70,
    price_per_km: 160,
    likes: 28,
  },
  {
    id: 12,
    title: "Самосвал 10 тонн",
    description:
      "Перевозка сыпучих грузов: песок, щебень, грунт. Быстрая разгрузка.",
    image_url: "",
    video_url: "",
    speed_kmh: 60,
    price_per_km: 85,
    likes: 11,
  },
  {
    id: 13,
    title: "Автоцистерна",
    description:
      "Перевозка жидкостей: топливо, молоко, вода. Все необходимые лицензии.",
    image_url: "",
    video_url: "",
    speed_kmh: 65,
    price_per_km: 200,
    likes: 16,
  },
  {
    id: 14,
    title: "Лесовоз",
    description:
      "Специализированный транспорт для перевозки леса и пиломатериалов.",
    image_url: "",
    video_url: "",
    speed_kmh: 55,
    price_per_km: 110,
    likes: 8,
  },
  {
    id: 15,
    title: "Зерновоз",
    description:
      "Закрытый кузов для зерна и комбикорма. Защита от влаги и пыли.",
    image_url: "",
    video_url: "",
    speed_kmh: 70,
    price_per_km: 90,
    likes: 13,
  },
  {
    id: 16,
    title: "Скотовоз",
    description:
      "Транспортировка животных с соблюдением всех норм. Вентиляция, поилки.",
    image_url: "",
    video_url: "",
    speed_kmh: 60,
    price_per_km: 170,
    likes: 6,
  },
  {
    id: 17,
    title: "Автовоз",
    description:
      "Перевозка легковых автомобилей на дальние расстояния. До 8 машин за рейс.",
    image_url: "",
    video_url: "",
    speed_kmh: 75,
    price_per_km: 220,
    likes: 41,
  },
  {
    id: 18,
    title: "Длинномер",
    description:
      "Перевозка негабаритных грузов: трубы, балки, конструкции. Разрешения есть.",
    image_url: "",
    video_url: "",
    speed_kmh: 50,
    price_per_km: 280,
    likes: 14,
  },
  {
    id: 19,
    title: "Манипулятор 7 тонн",
    description:
      "Грузоперевозки с погрузкой/разгрузкой. Не нужен отдельный кран.",
    image_url: "",
    video_url: "",
    speed_kmh: 60,
    price_per_km: 140,
    likes: 27,
  },
  {
    id: 20,
    title: "Газель NEXT",
    description:
      "Быстрая доставка по городу и области. До 1.5 тонн, до 18 м³.",
    image_url: "",
    video_url: "",
    speed_kmh: 90,
    price_per_km: 45,
    likes: 52,
  },

  // ===== Ж/Д, АВИА, ВОДНЫЙ ТРАНСПОРТ (21-30) =====
  {
    id: 21,
    title: "Ж/Д контейнерный поезд",
    description:
      "Экономичная перевозка крупных партий. Стабильный график, высокая надёжность.",
    image_url: "",
    video_url: "",
    speed_kmh: 80,
    price_per_km: 35,
    likes: 19,
  },
  {
    id: 22,
    title: "Авиаперевозка срочная",
    description:
      "Доставка малогабаритных грузов на дальние расстояния за 1-2 дня.",
    image_url: "",
    video_url: "",
    speed_kmh: 800,
    price_per_km: 500,
    likes: 38,
  },
  {
    id: 23,
    title: "Речной баржа",
    description:
      "Перевозкаbulk-грузов по Волге и Кама. Низкая стоимость, большие объёмы.",
    image_url: "",
    video_url: "",
    speed_kmh: 15,
    price_per_km: 20,
    likes: 5,
  },
  {
    id: 24,
    title: "Морской контейнеровоз",
    description:
      "Международные перевозки из портов России. Все таможенные формальности.",
    image_url: "",
    video_url: "",
    speed_kmh: 25,
    price_per_km: 15,
    likes: 47,
  },
  {
    id: 25,
    title: "Вертолёт Ми-8",
    description:
      "Доставка в труднодоступные районы: тайга, горы, острова. Срочные грузы.",
    image_url: "",
    video_url: "",
    speed_kmh: 220,
    price_per_km: 900,
    likes: 11,
  },
  {
    id: 26,
    title: "Курьер на авто",
    description:
      "Экспресс-доставка документов и мелких посылок по городу в течение часа.",
    image_url: "",
    video_url: "",
    speed_kmh: 60,
    price_per_km: 80,
    likes: 33,
  },
  {
    id: 27,
    title: "Курьер-пешеход",
    description:
      "Доставка документов и небольших посылок в пределах центра города.",
    image_url: "",
    video_url: "",
    speed_kmh: 5,
    price_per_km: 150,
    likes: 8,
  },
  {
    id: 28,
    title: "Электросамокат курьер",
    description:
      "Быстрая доставка еды и мелких заказов в радиусе 5 км. Экологично.",
    image_url: "",
    video_url: "",
    speed_kmh: 25,
    price_per_km: 200,
    likes: 14,
  },
  {
    id: 29,
    title: "Дрон-доставщик",
    description:
      "Автономная доставка лёгких грузов (до 2 кг) в пригород. Новейшая технология.",
    image_url: "",
    video_url: "",
    speed_kmh: 60,
    price_per_km: 350,
    likes: 76,
  },
  {
    id: 30,
    title: "Гиперлуп-прототип",
    description:
      "Экспериментальная вакуумная магистраль. Скорость до 1000 км/ч, только для грузов до 500 кг.",
    image_url: "",
    video_url: "",
    speed_kmh: 1000,
    price_per_km: 1000,
    likes: 142,
  },
];

export const MOCK_LIKED_IDS = [1, 3, 9, 17, 22, 29];