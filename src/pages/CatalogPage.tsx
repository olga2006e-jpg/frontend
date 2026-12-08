import { useEffect } from "react";
import { Spinner, Alert } from "react-bootstrap";
import MaintenanceCard from "../components/MaintenanceCard";
import TariffFilter from "../components/TariffFilter";
import BottomNav from "../components/BottomNav";
import Pagination from "../components/Pagination";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  getMaintenancesList,
  deleteMaintenance,
  setFilter,
  setCurrentPage,
} from "../slices/maintenancesSlice";

export default function CatalogPage() {
  const dispatch = useAppDispatch();
  const {
    items,
    filter,
    loading,
    error,
    isMockMode,
    currentPage,
    totalPages,
    total,
  } = useAppSelector((s) => s.maintenances);

  useEffect(() => {
    dispatch(getMaintenancesList());
  }, [dispatch, currentPage]);

  const handleSearch = () => {
    if (!loading) {
      dispatch(setCurrentPage(1));
      dispatch(getMaintenancesList());
    }
  };

  const handleDelete = (id: number) => {
    dispatch(deleteMaintenance(id));
  };

  const handlePageChange = (page: number) => {
    dispatch(setCurrentPage(page));
  };

  // Конвертируем "" в 0 для TariffFilter (если он ждёт number)
  const filterFrom = filter.from !== null ? Number(filter.from) : 0;
  const filterTo = filter.to !== null ? Number(filter.to) : 0;

  return (
    <main className="app-page catalog-page">
      <section className="page-content">
        <div className="page-card">
          <h1 className="page-card-title">
            Выбор транспорта и фильтрация по тарифу
          </h1>

          {isMockMode && (
            <Alert variant="info" className="mb-3" style={{ fontSize: 13 }}>
              Демо-режим: бэкенд недоступен, показаны локальные данные.
            </Alert>
          )}

          <TariffFilter
            from={filterFrom}
            to={filterTo}
            onChangeFrom={(v: number) =>
              dispatch(setFilter({ ...filter, from: v }))  // ✅ Передаём v напрямую, 0 остаётся 0
            }
            onChangeTo={(v: number) =>
              dispatch(setFilter({ ...filter, to: v }))  // ✅ Передаём v напрямую
            }
            onSubmit={handleSearch}
          />

          {loading && (
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                padding: "16px",
              }}
            >
              <Spinner animation="border" variant="primary" />
            </div>
          )}

          {error && !loading && !isMockMode && (
            <p
              style={{
                textAlign: "center",
                color: "var(--muted)",
                fontSize: "12px",
                marginBottom: "10px",
              }}
            >
              {error}
            </p>
          )}

          {!loading && total > 0 && (
            <p
              style={{
                textAlign: "center",
                color: "#6B7A99",
                fontSize: "14px",
                marginBottom: "16px",
              }}
            >
              Найдено услуг: <strong>{total}</strong>
            </p>
          )}

          <div className="maintenance-grid">
            {items.map((item) => (
              <MaintenanceCard
                key={item.id}
                item={item}
                onDelete={handleDelete}
                isLoading={loading}
              />
            ))}
          </div>

          {!loading && items.length === 0 && (
            <p
              style={{
                textAlign: "center",
                color: "#6B7A99",
                marginTop: "16px",
              }}
            >
              Ничего не найдено
            </p>
          )}

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      </section>
      <BottomNav />
    </main>
  );
}