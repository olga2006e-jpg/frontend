import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { logoutSuccess } from "../slices/userSlice";
import { resetFilter, getMaintenancesList } from "../slices/maintenancesSlice";

export default function BottomNav() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAppSelector((s) => s.user);

  const handleLogout = async () => {
    try {
      await axios.post("/api/users/logout", {}, { withCredentials: true });
    } catch {
      // Локально завершаем сессию даже если сервер недоступен
    } finally {
      dispatch(resetFilter());
      dispatch(logoutSuccess());
      dispatch(getMaintenancesList());
      navigate("/feed");
    }
  };

  const tabs = [
    { path: "/feed", label: "Лента", icon: "📱" },
    { path: "/catalog", label: "Транспорт", icon: "🚛" },
    { path: "/add", label: "Добавить", icon: "➕", authRequired: true },
  ];

  return (
    <nav className="bottom-nav">
      <div className="bottom-nav__tabs">
        {tabs.map((tab) => {
          if (tab.authRequired && !isAuthenticated) return null;
          const isActive = location.pathname === tab.path;
          return (
            <button
              key={tab.path}
              type="button"
              className={`bottom-nav__tab ${isActive ? "is-active" : ""}`}
              onClick={() => navigate(tab.path)}
            >
              <span className="bottom-nav__icon">{tab.icon}</span>
              <span className="bottom-nav__label">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div className="bottom-nav__auth">
        {isAuthenticated ? (
          <button
            type="button"
            className="bottom-nav__auth-btn"
            onClick={handleLogout}
          >
            Выход
          </button>
        ) : (
          <button
            type="button"
            className="bottom-nav__auth-btn"
            onClick={() => navigate("/login")}
          >
            Вход
          </button>
        )}
      </div>
    </nav>
  );
}