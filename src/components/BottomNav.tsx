import { useState, useRef, useEffect } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { logoutSuccess } from "../slices/userSlice";
import { resetFilter, getMaintenancesList } from "../slices/maintenancesSlice";

export default function BottomNav() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAppSelector((s) => s.user);
  
  // Состояние для мобильного бургера (остается в коде, но скрывается CSS-ом на мобилках)
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await axios.post("/api/users/logout", {}, { withCredentials: true });
    } catch {
      // Игнорируем ошибку сети
    } finally {
      dispatch(resetFilter());
      dispatch(logoutSuccess());
      dispatch(getMaintenancesList());
      setIsMenuOpen(false);
      navigate("/login");
    }
  };

  const closeMenu = () => setIsMenuOpen(false);

  const links = [
    { to: "/feed", label: "Лента" },
    { to: "/add", label: "Добавление", hidden: !isAuthenticated },
    { to: "/catalog", label: "Транспорт" },
  ];

  return (
    <>
      {/* ===== ДЕСКТОПНАЯ НАВИГАЦИЯ (не трогаем) ===== */}
      <nav className="nav">
        <div className="nav__wrapper">
          <div className="nav__links">
            {links.map(
              (link) =>
                !link.hidden && (
                  <NavLink key={link.to} to={link.to} className="nav__link">
                    {link.label}
                  </NavLink>
                )
            )}
          </div>
          <div className="nav__auth">
            {isAuthenticated ? (
              <button
                type="button"
                className="nav__link nav__link--auth"
                onClick={handleLogout}
              >
                Выход
              </button>
            ) : (
              <NavLink to="/login" className="nav__link nav__link--auth">
                Вход
              </NavLink>
            )}
          </div>
          
          {/* Бургер (скрывается на мобилках через CSS) */}
          <div
            className={`nav__mobile-wrapper ${isMenuOpen ? "active" : ""}`}
            onClick={() => setIsMenuOpen((prev) => !prev)}
            ref={menuRef}
          >
            <div className="nav__mobile-target" />
            <div className="nav__mobile-menu" onClick={(e) => e.stopPropagation()}>
              {links.map(
                (link) =>
                  !link.hidden && (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      className="nav__link"
                      onClick={closeMenu}
                    >
                      {link.label}
                    </NavLink>
                  )
              )}
              {isAuthenticated ? (
                <button
                  type="button"
                  className="nav__link nav__link--auth"
                  onClick={() => { handleLogout(); closeMenu(); }}
                >
                  Выход
                </button>
              ) : (
                <NavLink to="/login" className="nav__link nav__link--auth" onClick={closeMenu}>
                  Вход
                </NavLink>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* ===== МОБИЛЬНАЯ НИЖНЯЯ ПАНЕЛЬ (в строку) ===== */}
      <nav className="bottom-nav">
        <div className="bottom-nav__tabs">
          {links.map((link) => {
            if (link.hidden) return null;
            const isActive = location.pathname === link.to;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={`bottom-nav__tab ${isActive ? "is-active" : ""}`}
              >
                <span className="bottom-nav__label">{link.label}</span>
              </NavLink>
            );
          })}
        </div>
        
        <div className="bottom-nav__auth">
          {isAuthenticated ? (
            <button type="button" className="bottom-nav__auth-btn" onClick={handleLogout}>
              Выход
            </button>
          ) : (
            <button type="button" className="bottom-nav__auth-btn" onClick={() => navigate("/login")}>
              Вход
            </button>
          )}
        </div>
      </nav>
    </>
  );
}