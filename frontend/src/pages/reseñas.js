import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import axiosClient from "../api/axiosClient";

// 🔹 Calcular promedio de calificaciones
const getAverageRating = (reviews) => {
  if (reviews.length === 0) return 0;
  return (
    reviews.reduce((acc, r) => acc + (r.calificacion || 0), 0) / reviews.length
  ).toFixed(1);
};

export default function ReseñasPage() {
  const [reviews, setReviews] = useState([]);
  const [filter, setFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [newReview, setNewReview] = useState({
    user: "",
    rating: 5,
    comment: "",
  });
  const [scrollY, setScrollY] = useState(0);

  // ======================================================
  // 🔹 Cargar reseñas desde Laravel
  // ======================================================
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);

    axiosClient
      .get("/resenas")
      .then((res) => {
        console.log("✅ Reseñas cargadas desde Laravel:", res.data);
        setReviews(res.data);
      })
      .catch((err) => {
        console.error("❌ Error al cargar reseñas:", err);
        alert("Error al cargar reseñas. Revisa la consola.");
      });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ======================================================
  // 🔹 Filtrar reseñas por estrellas
  // ======================================================
  const filteredReviews =
    filter === "all"
      ? reviews
      : reviews.filter((r) => parseInt(r.calificacion) === parseInt(filter));

  // ======================================================
  // 🔹 Manejadores del formulario
  // ======================================================
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewReview((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!newReview.user || !newReview.comment) {
      alert("Por favor completa todos los campos.");
      return;
    }

    console.log("📤 Enviando reseña a Laravel:", newReview);

    axiosClient
      .post("/resenas", {
        producto_id: null, // ⚙️ cambia esto si tus reseñas están ligadas a productos reales
        usuario: newReview.user,
        comentario: newReview.comment,
        calificacion: parseInt(newReview.rating),
      })
      .then((res) => {
        console.log("✅ Reseña guardada correctamente:", res.data);
        setReviews([res.data, ...reviews]);
        setNewReview({ user: "", rating: 5, comment: "" });
        setShowForm(false);
        alert("Reseña enviada con éxito ✅");
      })
      .catch((err) => {
        console.error("❌ Error al enviar reseña:", err.response?.data || err);
        alert("Error al enviar la reseña. Revisa la consola.");
      });
  };

  // ======================================================
  // 🔹 Animaciones
  // ======================================================
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
  };

  // ======================================================
  // 🔹 Render
  // ======================================================
  return (
    <div
      style={{
        background: "#f9f5f1",
        minHeight: "100vh",
        position: "relative",
        overflowX: "hidden",
      }}
    >
      {/* --- Header --- */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          background:
            scrollY > 50 ? "rgba(249, 245, 241, 0.95)" : "#f9f5f1",
          boxShadow:
            scrollY > 50 ? "0 4px 20px rgba(0,0,0,0.1)" : "none",
          position: "sticky",
          top: 0,
          zIndex: 100,
          transition: "all 0.3s ease",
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
            {["INICIO", "COMERCIO", "SERVICIOS", "CONTACTO"].map((item, i) => (
              <Link
                key={i}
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

      {/* --- Contenido principal --- */}
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        style={{ maxWidth: 1200, margin: "0 auto", padding: "48px 16px" }}
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            variants={itemVariants}
            style={{
              fontSize: 36,
              fontWeight: "bold",
              color: "#3E2C2C",
              marginBottom: 32,
              textAlign: "center",
            }}
          >
            Reseñas de Nuestros Clientes
          </motion.h1>

          {/* --- Promedio de calificación --- */}
          <motion.div
            variants={itemVariants}
            style={{
              background: "#fff",
              borderRadius: 16,
              padding: 24,
              boxShadow: "0 10px 30px -10px rgba(0,0,0,0.08)",
              width: "100%",
              maxWidth: 800,
              margin: "0 auto 40px",
              textAlign: "center",
            }}
          >
            <span
              style={{
                fontSize: 28,
                fontWeight: "bold",
                color: "#8B5E3C",
                marginRight: 12,
              }}
            >
              {getAverageRating(reviews)}
            </span>
            <span style={{ color: "#3E2C2C", fontSize: 18 }}>
              ⭐ promedio basado en {reviews.length} reseñas
            </span>

            <div style={{ marginTop: 24 }}>
              <button
                onClick={() => setShowForm(!showForm)}
                style={{
                  background: "#8B5E3C",
                  color: "#fff",
                  border: "none",
                  borderRadius: 8,
                  padding: "12px 24px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                {showForm ? "Cancelar" : "Agregar Reseña"}
              </button>
            </div>
          </motion.div>

          {/* --- Formulario de nueva reseña --- */}
          <AnimatePresence>
            {showForm && (
              <motion.form
                onSubmit={handleSubmit}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                style={{
                  background: "#fff",
                  borderRadius: 16,
                  padding: 32,
                  boxShadow: "0 10px 30px -10px rgba(0,0,0,0.08)",
                  marginBottom: 40,
                  maxWidth: 800,
                  margin: "0 auto",
                }}
              >
                <h3 style={{ color: "#3E2C2C" }}>Escribe tu reseña</h3>

                <input
                  type="text"
                  name="user"
                  value={newReview.user}
                  onChange={handleInputChange}
                  placeholder="Tu nombre"
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: 8,
                    border: "1px solid #ddd",
                    marginTop: 12,
                  }}
                />

                <textarea
                  name="comment"
                  value={newReview.comment}
                  onChange={handleInputChange}
                  placeholder="Escribe tu comentario..."
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: 8,
                    border: "1px solid #ddd",
                    marginTop: 12,
                    minHeight: 100,
                  }}
                />

                <label style={{ marginTop: 12, display: "block" }}>
                  Calificación:
                </label>
                <select
                  name="rating"
                  value={newReview.rating}
                  onChange={handleInputChange}
                  style={{
                    padding: 8,
                    borderRadius: 8,
                    border: "1px solid #ddd",
                    marginTop: 8,
                  }}
                >
                  {[5, 4, 3, 2, 1].map((r) => (
                    <option key={r} value={r}>
                      {r} estrellas
                    </option>
                  ))}
                </select>

                <button
                  type="submit"
                  style={{
                    background: "#8B5E3C",
                    color: "#fff",
                    border: "none",
                    borderRadius: 8,
                    padding: "12px 24px",
                    cursor: "pointer",
                    fontWeight: "bold",
                    marginTop: 16,
                  }}
                >
                  Enviar reseña
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          {/* --- Lista de reseñas --- */}
          {filteredReviews.length === 0 ? (
            <p style={{ textAlign: "center", color: "#777" }}>
              No hay reseñas aún.
            </p>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
                gap: 24,
              }}
            >
              {filteredReviews.map((review) => (
                <motion.div
                  key={review.id}
                  whileHover={{ scale: 1.02 }}
                  style={{
                    background: "#fff",
                    borderRadius: 16,
                    padding: 24,
                    boxShadow: "0 10px 30px -10px rgba(0,0,0,0.08)",
                  }}
                >
                  <h3 style={{ color: "#3E2C2C" }}>{review.usuario}</h3>
                  <p style={{ color: "#555" }}>{review.comentario}</p>
                  <p style={{ color: "#8B5E3C", fontWeight: "bold" }}>
                    ⭐ {review.calificacion} estrellas
                  </p>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </motion.main>
    </div>
  );
}