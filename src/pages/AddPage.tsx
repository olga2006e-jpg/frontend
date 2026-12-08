// import { useState, type ChangeEvent, type FormEvent } from "react";
// import { Form, Button, Spinner } from "react-bootstrap";
// import { useNavigate } from "react-router-dom";
// import BottomNav from "../components/BottomNav";
// import { useAppDispatch, useAppSelector } from "../store/hooks";
// import { createMaintenance } from "../slices/maintenancesSlice";

// export default function AddPage() {
//   const dispatch = useAppDispatch();
//   const navigate = useNavigate();
//   const { loading } = useAppSelector((s) => s.maintenances);

//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [speedKmh, setSpeedKmh] = useState<string>("");
//   const [pricePerKm, setPricePerKm] = useState<string>("");
//   const [imageFile, setImageFile] = useState<File | null>(null);
//   const [videoFile, setVideoFile] = useState<File | null>(null);

//   const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
//     setImageFile(e.target.files?.[0] ?? null);
//   };

//   const handleVideoChange = (e: ChangeEvent<HTMLInputElement>) => {
//     setVideoFile(e.target.files?.[0] ?? null);
//   };

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     const result = await dispatch(
//       createMaintenance({
//         title,
//         description,
//         speed_kmh: Number(speedKmh),
//         price_per_km: Number(pricePerKm),
//         image: imageFile,
//         video: videoFile,
//       })
//     );
//     if (createMaintenance.fulfilled.match(result)) {
//       navigate("/catalog");
//     }
//   };

//   return (
//     <main className="app-page">
//       <section className="page-content page-content--center">
//         <div className="page-card page-card--compact-form">
//           <h1 className="page-card-title">Добавление</h1>

//           <Form className="maintenance-form" onSubmit={handleSubmit}>
//             <label className="field">
//               <span>Название транспорта</span>
//               <input
//                 type="text"
//                 required
//                 minLength={3}
//                 value={title}
//                 onChange={(e) => setTitle(e.target.value)}
//                 placeholder="Например: Фура"
//                 disabled={loading}
//               />
//             </label>

//             <label className="field">
//               <span>Описание</span>
//               <textarea
//                 required
//                 value={description}
//                 onChange={(e) => setDescription(e.target.value)}
//                 placeholder="Описание перевозки..."
//                 disabled={loading}
//                 rows={3}
//               />
//             </label>

//             {/* Поле для фото без лишнего текста */}
//             <div className="field">
//               <span>Фото (файл для MinIO)</span>
//               <label className="file-upload-wrapper" style={{ minHeight: 44 }}>
//                 <input
//                   type="file"
//                   accept="image/*"
//                   onChange={handleImageChange}
//                   disabled={loading}
//                   className="file-upload-input"
//                 />
//                 <span className="file-upload-name">
//                   {imageFile ? imageFile.name : ""}
//                 </span>
//               </label>
//             </div>

//             {/* Поле для видео без лишнего текста */}
//             <div className="field">
//               <span>Видео (файл для MinIO)</span>
//               <label className="file-upload-wrapper" style={{ minHeight: 44 }}>
//                 <input
//                   type="file"
//                   accept="video/*"
//                   onChange={handleVideoChange}
//                   disabled={loading}
//                   className="file-upload-input"
//                 />
//                 <span className="file-upload-name">
//                   {videoFile ? videoFile.name : ""}
//                 </span>
//               </label>
//             </div>

//             <div className="field-row">
//               <label className="field">
//                 <span>Скорость (км/ч)</span>
//                 <input
//                   type="number"
//                   required
//                   min={0}
//                   value={speedKmh}
//                   onChange={(e) => setSpeedKmh(e.target.value)}
//                   placeholder="Например: 60"
//                   disabled={loading}
//                 />
//               </label>

//               <label className="field">
//                 <span>Тариф (₽/км)</span>
//                 <input
//                   type="number"
//                   required
//                   min={0}
//                   value={pricePerKm}
//                   onChange={(e) => setPricePerKm(e.target.value)}
//                   placeholder="Например: 100"
//                   disabled={loading}
//                 />
//               </label>
//             </div>

//             <Button type="submit" className="primary-button" disabled={loading}>
//               {loading ? <Spinner animation="border" size="sm" /> : "Добавить"}
//             </Button>
//           </Form>
//         </div>
//       </section>
//       <BottomNav />
//     </main>
//   );
// }

import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Button, Spinner } from "react-bootstrap";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { createMaintenance, publishMaintenance } from "../slices/maintenancesSlice";
import BottomNav from "../components/BottomNav";

export default function AddPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, error } = useAppSelector((s) => s.maintenances);

  const [step, setStep] = useState(1);
  const [maintenanceId, setMaintenanceId] = useState<number | null>(null);

  // Шаг 1: title + файлы (только это принимает POST /api/maintenances)
  const [title, setTitle] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);

  // Шаг 2: описание + параметры (принимает PUT .../publish)
  const [description, setDescription] = useState("");
  const [speedKmh, setSpeedKmh] = useState("");
  const [pricePerKm, setPricePerKm] = useState("");

  // ===== ШАГ 1: создание черновика =====
  const handleCreateDraft = async (e: FormEvent) => {
    e.preventDefault();

    // Требование бэкенда: хотя бы один файл
    if (!imageFile && !videoFile) {
      alert("Приложите хотя бы один файл: фото или видео");
      return;
    }

    const result = await dispatch(
      createMaintenance({
        title,
        description: "",
        speed_kmh: 0,
        price_per_km: 0,
        image: imageFile,
        video: videoFile,
      })
    );

    if (createMaintenance.fulfilled.match(result)) {
      setMaintenanceId(result.payload.id);
      setStep(2);
    } else {
      alert("Не удалось сохранить черновик: " + (error ?? "проверьте данные"));
    }
  };

  // ===== ШАГ 2: публикация =====
  const handlePublish = async (e: FormEvent) => {
    e.preventDefault();
    if (!maintenanceId) return;

    const result = await dispatch(
      publishMaintenance({
        id: maintenanceId,
        dto: {
          description,
          speed_kmh: Number(speedKmh) || 0,
          price_per_km: Number(pricePerKm) || 0,
        },
      })
    );

    if (publishMaintenance.fulfilled.match(result)) {
      navigate("/catalog");
    } else {
      alert("Не удалось опубликовать");
    }
  };

  return (
    <main className="app-page">
      <section className="page-content page-content--center">
        <div className="page-card page-card--compact-form">
          <h1 className="page-card-title">
            {step === 1 ? "Добавление" : "Публикация"}
          </h1>

          {step === 1 && (
            <Form className="maintenance-form" onSubmit={handleCreateDraft}>
              <label className="field">
                <span>Название транспорта</span>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  minLength={3}
                  placeholder="Например: Фура"
                />
              </label>

              <div className="field">
                <span>Фото (файл в MinIO)</span>
                <div className="file-upload-wrapper">
                  <input
                    id="img-input"
                    type="file"
                    className="file-upload-input"
                    accept="image/*"
                    onChange={(e) => setImageFile(e.target.files?.[0] ?? null)}
                  />
                  <label htmlFor="img-input" className="file-upload-btn">Выбрать</label>
                  <span className="file-upload-name">
                    {imageFile ? imageFile.name : "Не выбрано"}
                  </span>
                </div>
              </div>

              <div className="field">
                <span>Видео (файл в MinIO)</span>
                <div className="file-upload-wrapper">
                  <input
                    id="vid-input"
                    type="file"
                    className="file-upload-input"
                    accept="video/*"
                    onChange={(e) => setVideoFile(e.target.files?.[0] ?? null)}
                  />
                  <label htmlFor="vid-input" className="file-upload-btn">Выбрать</label>
                  <span className="file-upload-name">
                    {videoFile ? videoFile.name : "Не выбрано"}
                  </span>
                </div>
              </div>

              <Button type="submit" className="primary-button" disabled={loading}>
                {loading ? <Spinner animation="border" size="sm" /> : "Далее"}
              </Button>
            </Form>
          )}

          {step === 2 && (
            <Form className="maintenance-form" onSubmit={handlePublish}>
              <div
                style={{
                  background: "#d1ecf1",
                  padding: 12,
                  borderRadius: 8,
                  marginBottom: 10,
                  fontSize: 14,
                }}
              >
                Черновик «{title}» создан (ID: {maintenanceId}).
                Уточните параметры и опубликуйте.
              </div>

              <label className="field">
                <span>Описание</span>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  rows={3}
                />
              </label>

              <div className="field-row">
                <label className="field">
                  <span>Скорость (км/ч)</span>
                  <input
                    type="number"
                    value={speedKmh}
                    onChange={(e) => setSpeedKmh(e.target.value)}
                    min={0}
                    required
                  />
                </label>
                <label className="field">
                  <span>Тариф (₽/км)</span>
                  <input
                    type="number"
                    value={pricePerKm}
                    onChange={(e) => setPricePerKm(e.target.value)}
                    min={0}
                    required
                  />
                </label>
              </div>

              <div style={{ display: "flex", gap: 10 }}>
                <Button
                  className="primary-button"
                  style={{ background: "var(--muted)" }}
                  onClick={() => setStep(1)}
                  disabled={loading}
                >
                  Назад
                </Button>
                <Button type="submit" className="primary-button" disabled={loading}>
                  {loading ? <Spinner animation="border" size="sm" /> : "Опубликовать"}
                </Button>
              </div>
            </Form>
          )}
        </div>
      </section>
      <BottomNav />
    </main>
  );
}