import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import axiosClient from "../api/axiosClient";


const UserPage = () => {
  const location = useLocation();
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  useEffect(() => {
    if (location.state?.fromPayment) {
      setShowSuccessPopup(true);
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  const closePopup = () => {
    setShowSuccessPopup(false);
  };

  return (
    <div style={{ background: '#f9f5f1', minHeight: '100vh', position: 'relative' }}>
      {/* Popup de éxito */}
      {showSuccessPopup && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: 'white',
            padding: '32px',
            borderRadius: '12px',
            maxWidth: '500px',
            textAlign: 'center',
            boxShadow: '0 4px 20px rgba(0,0,0,0.15)'
          }}>
            <div style={{
              fontSize: '72px',
              color: '#388e3c',
              marginBottom: '16px'
            }}>
              ✓
            </div>
            <h2 style={{
              fontSize: '24px',
              fontWeight: 'bold',
              color: '#3E2C2C',
              marginBottom: '16px'
            }}>
              ¡Gracias por tu compra!
            </h2>
            <p style={{
              fontSize: '16px',
              color: '#3E2C2C',
              marginBottom: '24px'
            }}>
              Tu pedido ha sido procesado con éxito. En breve recibirás un correo con los detalles de tu compra.
            </p>
            <button
              onClick={closePopup}
              style={{
                background: '#8B5E3C',
                color: 'white',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '6px',
                fontSize: '16px',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'background 0.2s'
              }}
              onMouseOver={(e) => e.target.style.background = '#7a4f32'}
              onMouseOut={(e) => e.target.style.background = '#8B5E3C'}
            >
              Aceptar
            </button>
          </div>
        </div>
      )}

      {/* Barra superior */}
      <div style={{ background: '#8B5E3C', color: 'white', fontSize: 15, padding: '8px 0', display: 'flex', justifyContent: 'center', gap: 32 }}>
        <span>✅ Envío rápido</span>
        <span>🏬 Recogida en tienda</span>
        <span>🎨 Diseños exclusivos</span>
      </div>

      {/* Header */}
      <header style={{ background: '#f9f5f1', boxShadow: '0 2px 8px rgba(0,0,0,0.03)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '24px 16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h1 style={{ fontSize: 36, fontWeight: 'bold', color: '#3E2C2C' }}>TINTA DE LUNA</h1>
            <nav style={{ display: 'flex', gap: 32 }}>
              <Link to="/user" style={{ fontSize: 18, fontWeight: 500, color: '#8B5E3C', textDecoration: 'underline' }}>INICIO</Link>
              <Link to="/comercio" style={{ fontSize: 18, fontWeight: 500, color: '#3E2C2C', textDecoration: 'none' }}>COMERCIO</Link>
              <Link to="/servicios" style={{ fontSize: 18, fontWeight: 500, color: '#3E2C2C', textDecoration: 'none' }}>NUESTROS SERVICIOS</Link>
              <Link to="/contacto" style={{ fontSize: 18, fontWeight: 500, color: '#3E2C2C', textDecoration: 'none' }}>CONTACTO</Link>
            </nav>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <Link to="/carrito" style={{ position: 'relative', color: '#3E2C2C', textDecoration: 'none', padding: 8 }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <span style={{ position: 'absolute', top: 0, right: 0, background: 'red', color: 'white', fontSize: 12, borderRadius: '50%', width: 20, height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>2</span>
              </Link>
              <Link to="/login" style={{ background: '#8B5E3C', color: '#fff', padding: '8px 18px', borderRadius: 6, fontWeight: 500, fontSize: 16, textDecoration: 'none', border: 'none' }}>Cerrar sesión</Link>
            </div>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 16px' }}>
        <section style={{ textAlign: 'center', marginBottom: 64, background: '#fff3e0', padding: 32, borderRadius: 16 }}>
          <h2 style={{ fontSize: 28, fontWeight: 'bold', color: '#3E2C2C', marginBottom: 16 }}>Bienvenido a TINTA DE LUNA</h2>
          <p style={{ fontSize: 20, color: '#3E2C2C', maxWidth: 600, margin: '0 auto' }}>
            Somos una imprenta con años de experiencia en estampado de vasos, playeras y diseño de productos únicos. Descubre nuestra creatividad y calidad en cada trabajo.
          </p>
        </section>

        <h3 style={{ fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 40, color: '#3E2C2C' }}>Los más vendidos</h3>

        <section>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 32 }}>
            <div style={{ background: '#fae3d9', padding: 24, borderRadius: 12, textAlign: 'center', transition: 'transform 0.2s', minHeight: 320 }}>
              <div style={{ height: 192, background: '#fff', marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 12 }}>
                <img src="/files/playera.jpg" alt="Playera" style={{ maxWidth: '100%', maxHeight: 180, objectFit: 'contain' }} />
              </div>
              <p style={{ color: '#3E2C2C', fontWeight: 500 }}>¡Rebajado! <span style={{ textDecoration: 'line-through' }}>$50 MXN</span> $22.50 MXN</p>
            </div>
            <div style={{ background: '#ffe5b4', padding: 24, borderRadius: 12, textAlign: 'center', transition: 'transform 0.2s', minHeight: 320 }}>
              <div style={{ height: 192, background: '#fff', marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 12 }}>
                <img src="/files/tazas.jpg" alt="Taza" style={{ maxWidth: '100%', maxHeight: 180, objectFit: 'contain' }} />
              </div>
              <p style={{ color: '#3E2C2C', fontWeight: 500 }}>¡Rebajado! <span style={{ textDecoration: 'line-through' }}>$50 MXN</span> $22.50 MXN</p>
            </div>
            <div style={{ background: '#fddbb0', padding: 24, borderRadius: 12, textAlign: 'center', transition: 'transform 0.2s', minHeight: 320 }}>
              <div style={{ height: 192, background: '#fff', marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 12 }}>
                <img src="/files/lonas.jpg" alt="Lona" style={{ maxWidth: '100%', maxHeight: 180, objectFit: 'contain' }} />
              </div>
              <p style={{ color: '#3E2C2C', fontWeight: 500 }}>¡Rebajado! <span style={{ textDecoration: 'line-through' }}>$50 MXN</span> $22.50 MXN</p>
            </div>
          </div>
        </section>

        {/* Testimonios */}
        <section style={{ margin: '64px 0' }}>
          <div style={{ background: '#fff3e0', padding: 32, borderRadius: 16, boxShadow: '0 2px 8px rgba(0,0,0,0.04)', maxWidth: 700, margin: '0 auto' }}>
            <div style={{ textAlign: 'center' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="#8B5E3C" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
              </svg>
              <blockquote style={{ marginTop: 16 }}>
                <p style={{ fontSize: 20, fontStyle: 'italic', color: '#3E2C2C' }}>
                  "Estoy muy contento con el servicio de TINTA DE LUNA, la calidad de impresión en mis playeras superó mis expectativas. ¡Altamente recomendado!"
                </p>
              </blockquote>
              <div style={{ marginTop: 24 }}>
                <p style={{ fontWeight: 'bold', color: '#3E2C2C' }}>Juan Pérez</p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 8 }}>
                  <div style={{ display: 'flex' }}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg key={i} xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#ffd600" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span style={{ fontSize: 14, color: '#3E2C2C', marginLeft: 8 }}>1 voto</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer style={{ background: '#f9f5f1', padding: '32px 0 16px', textAlign: 'center', color: '#3E2C2C', marginTop: 48 }}>
        <div style={{ marginBottom: 12 }}>
          <a href="#" style={{ margin: '0 8px' }}><img src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/facebook.svg" alt="Facebook" width="32" height="32" style={{ background: '#3b5998', borderRadius: 6, padding: 4 }} /></a>
          <a href="#" style={{ margin: '0 8px' }}><img src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/x.svg" alt="X" width="32" height="32" style={{ background: '#000', borderRadius: 6, padding: 4 }} /></a>
          <a href="#" style={{ margin: '0 8px' }}><img src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/instagram.svg" alt="Instagram" width="32" height="32" style={{ background: 'linear-gradient(45deg,#f9ce34,#ee2a7b,#6228d7)', borderRadius: 6, padding: 4 }} /></a>
          <a href="#" style={{ margin: '0 8px' }}><img src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/youtube.svg" alt="YouTube" width="32" height="32" style={{ background: '#ff0000', borderRadius: 6, padding: 4 }} /></a>
        </div>
        <div style={{ color: '#888', fontSize: 15, marginBottom: 6 }}>© 2025 TINTA DE LUNA</div>
      </footer>
    </div>
  );
};

export default UserPage;
