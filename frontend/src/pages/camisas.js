import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import axiosClient from "../api/axiosClient";


const reviewsData = [
  {
    id: 1,
    user: 'Juan Pérez',
    username: '@juanperez',
    rating: 5,
    comment: 'Excelente calidad y atención. ¡Muy recomendado!',
    date: 'Hace 7 meses'
  },
  {
    id: 2,
    user: 'María López',
    username: '@marialopez',
    rating: 4,
    comment: 'Buen servicio, aunque el envío tardó un poco más de lo esperado. Los productos son de muy buena calidad.',
    date: 'Hace 9 meses'
  },
  {
    id: 3,
    user: 'Carlos Ruiz',
    username: '@carlosruiz',
    rating: 3,
    comment: 'Producto aceptable, pero esperaba más variedad de diseños. La atención al cliente fue buena.',
    date: 'Hace 1 año'
  },
];

const tallas = ['CH', 'M', 'G', 'XL', 'XXL'];

function Camisas() {
  const [showCookies, setShowCookies] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isHovering, setIsHovering] = useState(null);
  const [scrollY, setScrollY] = useState(0);
  const [reviews, setReviews] = useState(reviewsData.slice(0, 4));
  const [selectedTalla, setSelectedTalla] = useState('CH');
  const [cantidad, setCantidad] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);

    const cookiesAccepted = localStorage.getItem('cookiesAccepted');
    if (!cookiesAccepted) {
      setTimeout(() => setShowCookies(true), 2000);
    }

    const userLoggedIn = localStorage.getItem('userLoggedIn');
    if (userLoggedIn === 'true') {
      setIsLoggedIn(true);
    }

    const savedReviews = localStorage.getItem('reviews');
    if (savedReviews) {
      const parsedReviews = JSON.parse(savedReviews);
      const sortedReviews = [...parsedReviews].sort((a, b) => {
        if (a.date.includes('momentos')) return -1;
        if (b.date.includes('momentos')) return 1;
        return 0;
      });
      setReviews(sortedReviews.slice(0, 4));
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAcceptCookies = () => {
    localStorage.setItem('cookiesAccepted', 'true');
    setShowCookies(false);
  };

  const handleRejectCookies = () => {
    localStorage.setItem('cookiesAccepted', 'false');
    setShowCookies(false);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    localStorage.setItem('userLoggedIn', 'true');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('userLoggedIn');
  };

  const handleCantidad = (delta) => {
    setCantidad((prev) => Math.max(1, prev + delta));
  };

  // Animaciones
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  const productHoverVariants = {
    hover: {
      scale: 1.03,
      boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
      transition: { duration: 0.3 }
    }
  };

  return (
    <div style={{
      background: '#f9f5f1',
      minHeight: '100vh',
      position: 'relative',
      overflowX: 'hidden'
    }}>
      {/* Barra superior animada mejorada */}
      <motion.div
        initial={{ y: -50 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, type: 'spring' }}
        style={{
          background: 'linear-gradient(135deg, #8B5E3C 0%, #6d4a30 100%)',
          color: 'white',
          fontSize: 15,
          padding: '12px 0',
          display: 'flex',
          justifyContent: 'center',
          gap: 32,
          boxShadow: '0 4px 15px rgba(139, 94, 60, 0.3)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0, transform: scrollY > 10 ? 'none' : 'translateX(100%)' }}
          animate={{ scale: 1, opacity: 1, transform: scrollY > 10 ? 'none' : 'translateX(100%)' }}
          transition={{ delay: 0.3, duration: 2.5, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)',
            transform: 'translateX(-100%)'
          }}
        />
        {['👕 Tela de Alta Calidad', '🎨 Diseños Exclusivos', '✂️ Corte Perfecto'].map((item, index) => (
          <motion.div
            key={index}
            whileHover={{
              scale: 1.05,
              y: -2
            }}
            whileTap={{ scale: 0.95 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '4px 16px',
              borderRadius: 20,
              background: index === 1 ? 'rgba(255,255,255,0.15)' : 'transparent'
            }}
          >
            <motion.span
              animate={{
                rotate: [0, 10, -10, 0],
                y: [0, -3, 0]
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: 'loop',
                delay: index * 0.2
              }}
            >
              {item.split(' ')[0]}
            </motion.span>
            <span>{item.split(' ').slice(1).join(' ')}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* Header con efecto de aparición */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          background: scrollY > 50 ? 'rgba(249, 245, 241, 0.95)' : '#f9f5f1',
          boxShadow: scrollY > 50 ? '0 4px 20px rgba(0,0,0,0.1)' : 'none',
          position: 'sticky',
          top: 0,
          zIndex: 100,
          backdropFilter: scrollY > 50 ? 'blur(5px)' : 'none',
          transition: 'all 0.3s ease'
        }}
      >
        <div style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: scrollY > 50 ? '16px' : '24px 16px',
          transition: 'all 0.3s ease'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <motion.div
              whileHover={{ scale: 1.02 }}
              style={{ display: 'flex', alignItems: 'center', gap: 12 }}
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                style={{ width: 40, height: 40 }}
              >
                <svg viewBox="0 0 100 100" fill="#8B5E3C">
                  <path d="M50 15L20 50L50 85L80 50L50 15Z" />
                </svg>
              </motion.div>
              <Link to="/" style={{ textDecoration: 'none' }}>
  <motion.h1
    style={{
      fontSize: scrollY > 50 ? 28 : 36,
      fontWeight: 'bold',
      color: '#3E2C2C',
      textShadow: '1px 1px 2px rgba(0,0,0,0.05)',
      transition: 'all 0.3s ease',
      cursor: 'pointer'
    }}
  >
    TINTA DE LUNA
  </motion.h1>
</Link>

            </motion.div>

            <nav style={{ display: 'flex', gap: 32 }}>
              {['INICIO', 'COMERCIO', 'SERVICIOS', 'CONTACTO'].map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to={`/${item.toLowerCase().replace(' ', '')}`}
                    style={{
                      fontSize: scrollY > 50 ? 16 : 18,
                      fontWeight: 500,
                      color: index === 1 ? '#8B5E3C' : '#3E2C2C', // también puedes cambiar esto si quieres resaltar el color de "COMERCIO"
                      textDecoration: index === 1 ? 'underline' : 'none',
                      position: 'relative',
                      padding: '8px 0',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={() => setIsHovering(index)}
                    onMouseLeave={() => setIsHovering(null)}
                  >
                    {item}
                    {isHovering === index && (
                      <motion.div
                        layoutId="underline"
                        style={{
                          position: 'absolute',
                          bottom: 0,
                          left: 0,
                          width: '100%',
                          height: 2,
                          background: '#8B5E3C',
                          borderRadius: 2
                        }}
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                  </Link>
                </motion.div>
              ))}
            </nav>


            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              {/* Botón de Iniciar sesión/Cuenta */}
              {isLoggedIn ? (
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <button
                    onClick={handleLogout}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: '#3E2C2C',
                      fontSize: scrollY > 50 ? 14 : 16,
                      fontWeight: 500,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '8px 12px',
                      borderRadius: 6,
                      transition: 'all 0.2s'
                    }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8B5E3C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                    Mi Cuenta
                  </button>
                </motion.div>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleLogin}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#3E2C2C',
                    fontSize: scrollY > 50 ? 14 : 16,
                    fontWeight: 500,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '8px 12px',
                    borderRadius: 6,
                    transition: 'all 0.3s ease'
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8B5E3C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
                    <polyline points="10 17 15 12 10 7"></polyline>
                    <line x1="15" y1="12" x2="3" y2="12"></line>
                  </svg>
                  Iniciar sesión
                </motion.button>
              )}

              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Link to="/carrito" style={{ position: 'relative', color: '#3E2C2C', textDecoration: 'none', padding: 8 }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 500 }}
                    style={{
                      position: 'absolute',
                      top: 0,
                      right: 0,
                      background: 'red',
                      color: 'white',
                      fontSize: 12,
                      borderRadius: '50%',
                      width: 20,
                      height: 20,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    2
                  </motion.span>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.header>

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        style={{ maxWidth: 1200, margin: '40px auto', padding: '0 16px' }}
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{
            display: 'flex',
            background: '#fff',
            borderRadius: 16,
            boxShadow: '0 10px 30px -10px rgba(0,0,0,0.08)',
            overflow: 'hidden'
          }}
        >
          {/* Imagen del producto */}
          <motion.div
            variants={itemVariants}
            style={{
              flex: 1,
              background: '#fff8f0',
              padding: 40,
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              style={{
                width: '100%',
                maxWidth: 400,
                borderRadius: 12,
                overflow: 'hidden',
                boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
              }}
            >
              <img
                src={process.env.PUBLIC_URL + '/files/playera.jpg'}
                alt="Playera personalizada para caballero"
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  transition: 'transform 0.3s ease'
                }}
              />
            </motion.div>
            <motion.p
              variants={itemVariants}
              style={{
                marginTop: 24,
                fontSize: 18,
                color: '#3E2C2C',
                fontWeight: 500
              }}
            >
              Playera personalizada para caballero
            </motion.p>
          </motion.div>

          {/* Detalles del producto */}
          <motion.div
            variants={itemVariants}
            style={{
              flex: 1.2,
              background: '#fff9e6',
              padding: 40,
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <motion.h2
              variants={itemVariants}
              style={{
                fontSize: 28,
                fontWeight: 'bold',
                color: '#3E2C2C',
                marginBottom: 16
              }}
            >
              Playera personalizada para caballero
            </motion.h2>

            <motion.div
              variants={itemVariants}
              style={{
                fontSize: 24,
                fontWeight: 'bold',
                color: '#8B5E3C',
                marginBottom: 24
              }}
            >
              $250.00 MXN
            </motion.div>

            <motion.div
              variants={itemVariants}
              style={{ marginBottom: 16 }}
            >
              <span style={{ color: '#3E2C2C' }}>TALLA: </span>
              <span style={{ fontWeight: 'bold', color: '#3E2C2C' }}>{selectedTalla}</span>
            </motion.div>

            <motion.div
              variants={itemVariants}
              style={{
                display: 'flex',
                gap: 12,
                marginBottom: 24,
                flexWrap: 'wrap'
              }}
            >
              {tallas.map(t => (
                <motion.button
                  key={t}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedTalla(t)}
                  style={{
                    background: selectedTalla === t ? '#8B5E3C' : 'transparent',
                    color: selectedTalla === t ? '#fff' : '#3E2C2C',
                    border: `1px solid ${selectedTalla === t ? '#8B5E3C' : '#ddd'}`,
                    borderRadius: 8,
                    padding: '8px 20px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    fontSize: 16,
                    transition: 'all 0.2s ease',
                    textTransform: 'uppercase'
                  }}
                >
                  {t}
                </motion.button>
              ))}
            </motion.div>

            <motion.div
              variants={itemVariants}
              style={{ marginBottom: 32 }}
            >
              <span style={{ color: '#3E2C2C' }}>Cantidad: </span>
              <motion.div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  marginLeft: 16
                }}
              >
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleCantidad(-1)}
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    border: '1px solid #8B5E3C',
                    background: 'transparent',
                    color: '#8B5E3C',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 18
                  }}
                >
                  -
                </motion.button>
                <span style={{
                  margin: '0 16px',
                  fontWeight: 'bold',
                  fontSize: 18,
                  color: '#3E2C2C',
                  minWidth: 20,
                  textAlign: 'center'
                }}>
                  {cantidad}
                </span>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleCantidad(1)}
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    border: '1px solid #8B5E3C',
                    background: 'transparent',
                    color: '#8B5E3C',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 18
                  }}
                >
                  +
                </motion.button>
              </motion.div>
            </motion.div>

            <motion.div
              variants={containerVariants}
              style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
            >
              <motion.button
                variants={itemVariants}
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 5px 15px -5px rgba(75, 131, 252, 0.4)"
                }}
                whileTap={{ scale: 0.98 }}
                style={{
                  width: '100%',
                  background: '#4da6ff',
                  color: '#fff',
                  padding: '16px 0',
                  borderRadius: 8,
                  fontWeight: 'bold',
                  fontSize: 16,
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(77, 166, 255, 0.2)'
                }}
                onClick={() => navigate('/personalizascamisa')}
              >
                Personalizar Ahora
              </motion.button>

              <motion.button
                variants={itemVariants}
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 5px 15px -5px rgba(255, 167, 38, 0.4)"
                }}
                whileTap={{ scale: 0.98 }}
                style={{
                  width: '100%',
                  background: '#ffa726',
                  color: '#fff',
                  padding: '16px 0',
                  borderRadius: 8,
                  fontWeight: 'bold',
                  fontSize: 16,
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(255, 167, 38, 0.2)'
                }}
              >
                Añadir al carrito
              </motion.button>

              <motion.button
                variants={itemVariants}
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 5px 15px -5px rgba(139, 94, 60, 0.4)"
                }}
                whileTap={{ scale: 0.98 }}
                style={{
                  width: '100%',
                  background: '#8B5E3C',
                  color: '#fff',
                  padding: '16px 0',
                  borderRadius: 8,
                  fontWeight: 'bold',
                  fontSize: 16,
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(139, 94, 60, 0.2)'
                }}
                onClick={() => navigate('/pasarellapago')}
              >
                Pagar Ahora
              </motion.button>

              <motion.button
                variants={itemVariants}
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 5px 15px -5px rgba(231, 76, 60, 0.4)" // Rojo similar al fondo
                }}
                whileTap={{ scale: 0.98 }}
                style={{
                  width: '100%',
                  background: '#e74c3c',
                  color: '#fff',
                  borderRadius: 8,
                  padding: '16px 0',
                  textAlign: 'center',
                  fontWeight: 'bold',
                  fontSize: 16,
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(231, 76, 60, 0.2)' // Sombra base igual que el otro botón
                }}
                onClick={() => navigate('/comercio')}
              >
                Cancelar
              </motion.button>

            </motion.div>
          </motion.div>
        </motion.div>
      </motion.main>

      {/* Footer con animación */}
            <motion.footer
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              style={{
                background: '#1a3a36',
                color: '#fff',
                padding: '40px 0 24px',
                marginTop: 48
              }}
            >
              <div style={{
                maxWidth: 1200,
                margin: '0 auto',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: 32,
                padding: '0 16px'
              }}>
                {/* Columna 1: Enlaces */}
                <motion.div
                  whileHover={{ y: -5 }}
                  style={{ minWidth: 220 }}
                >
                  <h3 style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 16 }}>Enlaces</h3>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: 16 }}>
        {[
          { label: 'Comercio', to: '/comercio' },
          { label: 'Servicios', to: '/servicios' },
          { label: 'Contacto', to: '/contacto' },
          { label: 'Reseñas', to: '/reseñas' },
          { label: 'Términos y Condiciones', to: '/terminos' }
        ].map((item, index) => (
          <motion.li
            key={index}
            whileHover={{ x: 5 }}
            style={{ marginBottom: 8 }}
          >
            <Link
              to={item.to}
              style={{
                color: '#fff',
                textDecoration: item.label === 'Términos y Condiciones' ? 'underline' : 'none',
                display: 'inline-block'
              }}
            >
              {item.label}
            </Link>
          </motion.li>
        ))}
      </ul>
                </motion.div>
      
                {/* Columna 2: Información */}
      <motion.div
        whileHover={{ y: -5 }}
        style={{ minWidth: 320 }}
      >
        <h3 style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 16 }}>¿Qué es TINTA DE LUNA?</h3>
        <div style={{ fontSize: 16, marginBottom: 12, lineHeight: 1.6 }}>
          Somos una imprenta especializada en estampado de vasos, playeras y productos personalizados. Calidad y creatividad en cada trabajo.
        </div>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: 16 }}>
          {[
            { label: 'Aviso de privacidad', to: '/avisodeprivacidad' },
            { label: 'Términos y Condiciones', to: '/terminos' },
            { label: 'Mapa de sitio', to: '/mapadesitio' }
          ].map((item, index) => (
            <motion.li
              key={index}
              whileHover={{ x: 5 }}
              style={{ marginBottom: 8 }}
            >
              <Link
                to={item.to}
                style={{
                  color: '#fff',
                  textDecoration: 'none',
                  display: 'inline-block'
                }}
              >
                {item.label}
              </Link>
            </motion.li>
          ))}
        </ul>
      
        {/* Mensaje de WhatsApp */}
        <div style={{ display: 'flex', alignItems: 'center', marginTop: 24 }}>
          <span style={{ fontWeight: 'bold', fontSize: 16, marginRight: 8 }}>¿Tienes alguna duda?</span>
          <img
            src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/whatsapp.svg"
            alt="WhatsApp"
            width="20"
            height="20"
            style={{ filter: 'brightness(0) invert(1)' }}
          />
        </div>
      
        {/* Texto legal con enlaces subrayados */}
        <p style={{ fontSize: 14, color: '#fff', marginTop: 16, lineHeight: 1.5 }}>
          Al registrarte estás aceptando los{' '}
          <Link to="/terminos" style={{ textDecoration: 'underline', color: '#fff' }}>
            términos y condiciones
          </Link>{' '}
          y el{' '}
          <Link to="/avisodeprivacidad" style={{ textDecoration: 'underline', color: '#fff' }}>
            aviso de privacidad
          </Link>{' '}
          de TINTA DE LUNA.
        </p>
      </motion.div>
      
      
                {/* Columna 3: Redes sociales */}
                <motion.div
                  whileHover={{ y: -5 }}
                  style={{ minWidth: 220 }}
                >
                  <h3 style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 16 }}>Síguenos en</h3>
                  <div style={{ display: 'flex', gap: 18, marginBottom: 12 }}>
                    {[
                      { name: 'facebook', color: '#1877f2' },
                      { name: 'twitter', color: '#1da1f2' },
                      { name: 'instagram', color: 'linear-gradient(45deg,#f9ce34,#ee2a7b,#6228d7)' }
                    ].map((social, index) => (
                      <motion.a
                        key={index}
                        whileHover={{ y: -5, scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        href={`https://${social.name}.com`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          textDecoration: 'none',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <div style={{
                          width: 38,
                          height: 38,
                          background: social.color,
                          borderRadius: '50%',
                          padding: 6,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          <img
                            src={`https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/${social.name}.svg`}
                            alt={social.name}
                            width="24"
                            height="24"
                            style={{ filter: 'brightness(0) invert(1)' }}
                          />
                        </div>
                      </motion.a>
                    ))}
                  </div>
                  <div style={{ fontSize: 16, color: '#fff', marginTop: 24 }}>© 2025 TINTA DE LUNA</div>
                </motion.div>
              </div>
            </motion.footer>

      {/* Anuncio de cookies con animación */}
            <AnimatePresence>
              {showCookies && (
                <motion.div
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 100, opacity: 0 }}
                  transition={{ type: 'spring', damping: 25 }}
                  style={{
                    position: 'fixed',
                    left: 0,
                    bottom: 0,
                    width: '100vw',
                    background: '#fff3e0',
                    color: '#3E2C2C',
                    boxShadow: '0 -5px 15px rgba(0,0,0,0.1)',
                    padding: '24px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 9999
                  }}
                >
                  <div style={{ maxWidth: 600, textAlign: 'center' }}>
                    <motion.div
                      animate={{ rotate: 10 }}
                      transition={{
                        repeat: Infinity,
                        repeatType: 'reverse',
                        duration: 1
                      }}
                      style={{ display: 'inline-block' }}
                    >
                      <span style={{ fontSize: 22, marginRight: 12 }}>🍪</span>
                    </motion.div>
                    Usamos cookies para mejorar tu experiencia en TINTA DE LUNA. Consulta nuestro{' '}
                    <Link
                      to="/avisodeprivacidad"
                      style={{ textDecoration: 'underline', color: '#8B5E3C', fontWeight: 500 }}
                    >
                      aviso de privacidad
                    </Link>.
                    <div style={{ marginTop: 12, display: 'flex', gap: 12, justifyContent: 'center' }}>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleAcceptCookies}
                        style={{
                          background: '#8B5E3C',
                          color: '#fff',
                          border: 'none',
                          borderRadius: 6,
                          padding: '8px 18px',
                          fontWeight: 500,
                          fontSize: 16,
                          cursor: 'pointer',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                        }}
                      >
                        Aceptar
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleRejectCookies}
                        style={{
                          background: '#fff',
                          color: '#8B5E3C',
                          border: '1px solid #8B5E3C',
                          borderRadius: 6,
                          padding: '8px 18px',
                          fontWeight: 500,
                          fontSize: 16,
                          cursor: 'pointer',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
                        }}
                      >
                        Rechazar
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
    </div>
  );
}

export default Camisas;