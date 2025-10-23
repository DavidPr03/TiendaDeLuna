import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../auth/AuthContext";
import axiosClient from "../api/axiosClient";

const users = [
  { email: "admin@demo.com", password: "admin", role: "admin" },
  { email: "editor@demo.com", password: "editor", role: "editor" },
  { email: "user@demo.com", password: "user", role: "user" },
];

const LoginPage = () => {
  const [showCookies, setShowCookies] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [showLogin, setShowLogin] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [showThankYouPopup, setShowThankYouPopup] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const { login } = useAuth();

  // 🔹 Login simulado
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const foundUser = users.find(
      (u) => u.email === email && u.password === password
    );
    if (foundUser) {
      setLoginError("");
      localStorage.setItem("userLoggedIn", "true");
      localStorage.setItem("userRole", foundUser.role);
      localStorage.setItem("userEmail", foundUser.email);
      setIsLoggedIn(true);
      login({ email: foundUser.email, role: foundUser.role });
      setShowLogin(false);
      switch (foundUser.role) {
        case "admin":
          navigate("/admin");
          break;
        case "editor":
          navigate("/editor");
          break;
        default:
          navigate("/user");
      }
    } else {
      setLoginError("Credenciales inválidas");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem("userLoggedIn");
  };

  // 🔹 Cargar reseñas reales desde Laravel
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);

    axiosClient
      .get("/resenas")
      .then((res) => {
        if (Array.isArray(res.data)) {
          const sorted = [...res.data].sort(
            (a, b) =>
              b.calificacion - a.calificacion ||
              new Date(b.created_at) - new Date(a.created_at)
          );
          setReviews(sorted.slice(0, 3));
        }
      })
      .catch((err) => console.error("❌ Error al obtener reseñas:", err));

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // === Animaciones ===
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
  };

  // =======================================================
  // ================  INTERFAZ VISUAL ======================
  // =======================================================

  return (
    <div style={{ background: "#f9f5f1", minHeight: "100vh" }}>
      {/* ===== HEADER ===== */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          background:
            scrollY > 50 ? "rgba(249,245,241,0.95)" : "#f9f5f1",
          boxShadow:
            scrollY > 50 ? "0 4px 20px rgba(0,0,0,0.1)" : "none",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: scrollY > 50 ? "16px" : "24px 16px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Link to="/" style={{ textDecoration: "none" }}>
            <motion.h1
              style={{
                fontSize: scrollY > 50 ? 28 : 36,
                fontWeight: "bold",
                color: "#3E2C2C",
              }}
            >
              TINTA DE LUNA
            </motion.h1>
          </Link>

          <nav style={{ display: "flex", gap: 24 }}>
            {["INICIO", "COMERCIO", "SERVICIOS", "CONTACTO"].map((item) => (
              <Link
                key={item}
                to={`/${item.toLowerCase()}`}
                style={{
                  color: "#3E2C2C",
                  textDecoration: "none",
                  fontWeight: 500,
                }}
              >
                {item}
              </Link>
            ))}
          </nav>
        </div>
      </motion.header>

      {/* ===== MENSAJE DE BIENVENIDA ===== */}
      <section
        style={{
          textAlign: "center",
          padding: "80px 20px",
          background: "#fff3e0",
        }}
      >
        <h1 style={{ fontSize: 42, color: "#3E2C2C" }}>
          Bienvenido a <span style={{ color: "#8B5E3C" }}>Tinta de Luna</span>
        </h1>
        <p style={{ maxWidth: 700, margin: "20px auto", color: "#6b4f3a" }}>
          Encuentra los mejores productos personalizados con amor y estilo
          artesanal. Hechos especialmente para ti 🌙.
        </p>
      </section>

      {/* ===== PRODUCTOS MÁS VENDIDOS ===== */}
      <section style={{ padding: "60px 20px", textAlign: "center" }}>
        <h2 style={{ color: "#3E2C2C", marginBottom: 40 }}>
          Productos más vendidos
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: 24,
            maxWidth: 1000,
            margin: "0 auto",
          }}
        >
          {[
            {
              nombre: "Taza personalizada",
              imagen: "/files/tazas.jpg",
            },
            {
              nombre: "Playera con diseño",
              imagen: "/files/playera.jpg",
            },
            {
              nombre: "Lonas publicitarias",
              imagen: "/files/lonas.jpg",
            },
          ].map((prod, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200 }}
              style={{
                background: "#fff",
                borderRadius: 12,
                padding: 24,
                boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
              }}
            >
              <img
                src={prod.imagen}
                alt={prod.nombre}
                style={{ width: 180, height: 180, marginBottom: 20, borderRadius: 8 }}
              />
              <h3 style={{ color: "#8B5E3C" }}>{prod.nombre}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== RESEÑAS REALES ===== */}
      <section style={{ padding: "60px 20px", background: "#fff" }}>
        <h2 style={{ textAlign: "center", color: "#3E2C2C" }}>
          Lo que dicen nuestros clientes
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 24,
            maxWidth: 1000,
            margin: "40px auto",
          }}
        >
          {reviews.length === 0 ? (
            <p style={{ textAlign: "center", color: "#777" }}>
              No hay reseñas aún.
            </p>
          ) : (
            reviews.map((r) => (
              <motion.div
                key={r.id}
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                style={{
                  background: "#fff3e0",
                  borderRadius: 12,
                  padding: 24,
                  boxShadow: "0 5px 10px rgba(0,0,0,0.05)",
                }}
              >
                <h4 style={{ color: "#3E2C2C" }}>{r.usuario}</h4>
                <p style={{ color: "#555" }}>{r.comentario}</p>
                <p style={{ color: "#8B5E3C", fontWeight: "bold" }}>
                  ⭐ {r.calificacion} estrellas
                </p>
              </motion.div>
            ))
          )}
        </div>

        <div style={{ textAlign: "center", marginTop: 20 }}>
          <Link to="/reseñas">
            <button
              style={{
                background: "#8B5E3C",
                color: "#fff",
                border: "none",
                borderRadius: 8,
                padding: "10px 20px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Ver todas las reseñas
            </button>
          </Link>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer
        style={{
          background: "#1a3a36",
          color: "#fff",
          textAlign: "center",
          padding: "24px 0",
          marginTop: 40,
        }}
      >
        <p>© 2025 Tinta de Luna - Todos los derechos reservados 🌙</p>
      </footer>
    </div>
  );
};

export default LoginPage;
