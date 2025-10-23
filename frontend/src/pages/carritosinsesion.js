import React, { useEffect, useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { AuthContext } from '../auth/AuthContext';
import axiosClient from "../api/axiosClient";


const users = [
  { email: 'admin@demo.com', password: 'admin', role: 'admin' },
  { email: 'editor@demo.com', password: 'editor', role: 'editor' },
  { email: 'user@demo.com', password: 'user', role: 'user' },
];

const CarritoPage = () => {
  const navigate = useNavigate();
  const [isHovering, setIsHovering] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [scrollY, setScrollY] = useState(0);
  const { login } = useContext(AuthContext);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
      scale: 1.02,
      boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
      transition: { duration: 0.3 }
    }
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: 'spring', stiffness: 300 }
    },
    exit: { opacity: 0, scale: 0.9 }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const foundUser = users.find(u => u.email === email && u.password === password);
    if (foundUser) {
      setLoginError('');
      login({ email: foundUser.email, role: foundUser.role });
      setShowLogin(false);
      if (foundUser.role === 'admin') navigate('/admin');
      else if (foundUser.role === 'editor') navigate('/editor');
      else if (foundUser.role === 'user') navigate('/user');
    } else {
      setLoginError('Credenciales inválidas');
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
        {['💳 Pago seguro', '📨 Transferencia inmediata', '👮🏻‍♀️ Seguridad garantizada'].map((item, index) => (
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
                      color: '#3E2C2C',
                      textDecoration: 'none',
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
              {/* Botón de Iniciar sesión */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <button
                  onClick={() => setShowLogin(true)}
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
                    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
                    <polyline points="10 17 15 12 10 7"></polyline>
                    <line x1="15" y1="12" x2="3" y2="12"></line>
                  </svg>
                  Iniciar sesión
                </button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Link to="/carritosinsesion" style={{ position: 'relative', color: '#3E2C2C', textDecoration: 'none', padding: 8 }}>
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
        style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 16px' }}
      >
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          style={{
            fontSize: 36,
            fontWeight: 'bold',
            color: '#3E2C2C',
            marginBottom: 32,
            textAlign: 'center'
          }}
        >
          Tu <span style={{ color: '#8B5E3C' }}>Carrito</span> de Compras
        </motion.h1>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 32, alignItems: 'flex-start' }}
        >
          {/* Lista de productos */}
          <motion.div
            variants={itemVariants}
            style={{
              background: '#fff',
              borderRadius: 16,
              boxShadow: '0 10px 30px -10px rgba(0,0,0,0.08)',
              padding: 32,
              overflow: 'hidden',
              position: 'relative'
            }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                repeat: Infinity,
                duration: 30,
                ease: "linear"
              }}
              style={{
                position: 'absolute',
                top: -50,
                right: -50,
                width: 150,
                height: 150,
                background: 'rgba(139, 94, 60, 0.05)',
                borderRadius: '50%',
                zIndex: 0
              }}
            />
            <div style={{ position: 'relative', zIndex: 1 }}>
              {/* Producto 1 */}
              <motion.div
                whileHover="hover"
                variants={productHoverVariants}
                style={{
                  display: 'flex',
                  borderBottom: '1px solid #eee',
                  paddingBottom: 24,
                  marginBottom: 24
                }}
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  style={{
                    width: 120,
                    height: 120,
                    borderRadius: 12,
                    overflow: 'hidden',
                    flexShrink: 0
                  }}
                >
                  <img
                    src="/files/playera.jpg"
                    alt="Playera personalizada"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.3s ease'
                    }}
                  />
                </motion.div>

                <div style={{ marginLeft: 24, flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <h3 style={{ fontSize: 20, fontWeight: 'bold', color: '#3E2C2C' }}>Playera Estampada</h3>
                    <span style={{ fontSize: 20, fontWeight: 'bold', color: '#8B5E3C' }}>$120.00 MXN</span>
                  </div>
                  <p style={{ color: '#3E2C2C', marginTop: 8 }}>Talla: M • Color: Blanco</p>
                  <div style={{ display: 'flex', alignItems: 'center', marginTop: 16 }}>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      style={{
                        color: '#8B5E3C',
                        background: 'none',
                        border: '1px solid #8B5E3C',
                        borderRadius: '50%',
                        width: 28,
                        height: 28,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer'
                      }}
                    >
                      -
                    </motion.button>
                    <span style={{ margin: '0 12px', color: '#3E2C2C', fontSize: 16 }}>1</span>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      style={{
                        color: '#8B5E3C',
                        background: 'none',
                        border: '1px solid #8B5E3C',
                        borderRadius: '50%',
                        width: 28,
                        height: 28,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer'
                      }}
                    >
                      +
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      style={{
                        marginLeft: 'auto',
                        color: 'red',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        fontSize: 15
                      }}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                      </svg>
                      Eliminar
                    </motion.button>
                  </div>
                </div>
              </motion.div>

              {/* Producto 2 */}
              <motion.div
                whileHover="hover"
                variants={productHoverVariants}
                style={{ display: 'flex' }}
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  style={{
                    width: 120,
                    height: 120,
                    borderRadius: 12,
                    overflow: 'hidden',
                    flexShrink: 0
                  }}
                >
                  <img
                    src="/files/tazas.jpg"
                    alt="Taza personalizada"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.3s ease'
                    }}
                  />
                </motion.div>

                <div style={{ marginLeft: 24, flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <h3 style={{ fontSize: 20, fontWeight: 'bold', color: '#3E2C2C' }}>Taza de Cerámica</h3>
                    <span style={{ fontSize: 20, fontWeight: 'bold', color: '#8B5E3C' }}>$90.00 MXN</span>
                  </div>
                  <p style={{ color: '#3E2C2C', marginTop: 8 }}>Color: Negro • Capacidad: 12 oz</p>
                  <div style={{ display: 'flex', alignItems: 'center', marginTop: 16 }}>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      style={{
                        color: '#8B5E3C',
                        background: 'none',
                        border: '1px solid #8B5E3C',
                        borderRadius: '50%',
                        width: 28,
                        height: 28,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer'
                      }}
                    >
                      -
                    </motion.button>
                    <span style={{ margin: '0 12px', color: '#3E2C2C', fontSize: 16 }}>1</span>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      style={{
                        color: '#8B5E3C',
                        background: 'none',
                        border: '1px solid #8B5E3C',
                        borderRadius: '50%',
                        width: 28,
                        height: 28,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer'
                      }}
                    >
                      +
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      style={{
                        marginLeft: 'auto',
                        color: 'red',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        fontSize: 15
                      }}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                      </svg>
                      Eliminar
                    </motion.button>
                  </div>
                </div>
              </motion.div>

              {/* Continuar comprando */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                style={{ marginTop: 32 }}
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  style={{ display: 'inline-block' }}
                >
                  <Link
                    to="/comercio"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      color: '#8B5E3C',
                      textDecoration: 'none',
                      fontSize: 16,
                      fontWeight: 500
                    }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="19" y1="12" x2="5" y2="12"></line>
                      <polyline points="12 19 5 12 12 5"></polyline>
                    </svg>
                    Continuar comprando
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>

          {/* Resumen del pedido */}
          <motion.div
            variants={itemVariants}
            style={{
              background: '#fff',
              borderRadius: 16,
              boxShadow: '0 10px 30px -10px rgba(0,0,0,0.08)',
              padding: 32,
              height: 'fit-content',
              position: 'sticky',
              overflow: 'hidden', // Añade esta línea
              top: 120,  // Ajusta este valor según necesites
              marginTop: 0,  // Asegúrate que no tenga margen superior
              alignSelf: 'flex-start'  // Alinea en la parte superior
            }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                repeat: Infinity,
                duration: 30,
                ease: "linear"
              }}
              style={{
                position: 'absolute',
                bottom: -30,  // Cambiado de -50 para mostrar solo la mitad
                left: -30,    // Cambiado de -50 para mantener proporción
                width: 150,
                height: 150,
                background: 'rgba(139, 94, 60, 0.05)',
                borderRadius: '50%',
                zIndex: 0,
                overflow: 'hidden'  // Asegura que solo se vea la parte dentro del contenedor
              }}
            />
            <div style={{ position: 'relative', zIndex: 1 }}>
              <h2 style={{ fontSize: 24, fontWeight: 'bold', color: '#3E2C2C', marginBottom: 24 }}>Resumen del Pedido</h2>

              <div style={{ marginBottom: 24 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                  <span style={{ color: '#3E2C2C' }}>Subtotal (2 productos)</span>
                  <span style={{ color: '#3E2C2C', fontWeight: 500 }}>$210.00 MXN</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                  <span style={{ color: '#3E2C2C' }}>Envío</span>
                  <span style={{ color: '#8B5E3C', fontWeight: 500 }}>Gratis</span>
                </div>

                <motion.div
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 400 }}
                  style={{
                    background: '#fff3e0',
                    borderRadius: 8,
                    padding: 16,
                    marginTop: 16,
                    border: '1px dashed #8B5E3C'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8B5E3C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"></circle>
                      <path d="M12 16v-4"></path>
                      <path d="M12 8h.01"></path>
                    </svg>
                    <span style={{ color: '#3E2C2C', fontSize: 14 }}>¡Envío gratis en pedidos mayores a $500 MXN!</span>
                  </div>
                </motion.div>
              </div>

              <div style={{ borderTop: '1px solid #eee', paddingTop: 16, marginTop: 16, display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 20, fontWeight: 'bold', color: '#3E2C2C' }}>Total</span>
                <span style={{ fontSize: 20, fontWeight: 'bold', color: '#8B5E3C' }}>$210.00 MXN</span>
              </div>

              <motion.button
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
                  marginTop: 24,
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(139, 94, 60, 0.2)'
                }}
                onClick={() => setShowLogin(true)}
              >
                Proceder al pago
              </motion.button>

              <div style={{ marginTop: 24, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#8B5E3C" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
                <span style={{ fontSize: 13, color: '#3E2C2C', marginLeft: 8 }}>Pago seguro con encriptación SSL</span>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                style={{
                  background: '#fff3e0',
                  borderRadius: 12,
                  padding: 20,
                  marginTop: 32,
                  borderLeft: '4px solid #8B5E3C',
                  position: 'relative',  // Asegúrate de que esto esté presente
                  overflow: 'hidden'     // Para recortar el círculo
                }}
              >
                <h3 style={{ fontSize: 16, fontWeight: 'bold', color: '#3E2C2C', marginBottom: 8 }}>¿Necesitas ayuda?</h3>
                <p style={{ color: '#3E2C2C', marginBottom: 12, fontSize: 14 }}>Estamos aquí para ayudarte con tu compra.</p>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  style={{ display: 'inline-block' }}
                >
                  <Link
                    to="/contacto"
                    style={{
                      background: '#fff',
                      color: '#8B5E3C',
                      border: '1px solid #8B5E3C',
                      padding: '8px 16px',
                      borderRadius: 6,
                      textDecoration: 'none',
                      fontWeight: 500,
                      fontSize: 14,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8
                    }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                    Contactar
                  </Link>
                </motion.div>
              </motion.div>
            </div>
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

      {/* Modal de login */}
      <AnimatePresence>
        {showLogin && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              background: 'rgba(0,0,0,0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 2000,
              backdropFilter: 'blur(4px)'
            }}
          >
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              style={{
                background: '#f9f5f1',
                borderRadius: 16,
                padding: 32,
                width: '100%',
                maxWidth: 400,
                boxShadow: '0 10px 30px -10px rgba(0,0,0,0.2)'
              }}
            >
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setShowLogin(false)}
                style={{
                  position: 'absolute',
                  top: 16,
                  right: 16,
                  background: 'none',
                  border: 'none',
                  fontSize: 24,
                  cursor: 'pointer',
                  color: '#8B5E3C'
                }}
              >
                &times;
              </motion.button>

              <motion.h2
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                style={{
                  fontSize: 24,
                  fontWeight: 'bold',
                  color: '#3E2C2C',
                  marginBottom: 24,
                  textAlign: 'center'
                }}
              >
                Iniciar sesión
              </motion.h2>

              <form onSubmit={handleLogin}>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  style={{ marginBottom: 20 }}
                >
                  <label style={{ display: 'block', color: '#3E2C2C', fontWeight: 'bold', marginBottom: 8, fontSize: 16 }}>Correo electrónico</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: 8,
                      border: '1px solid #8B5E3C',
                      fontSize: 16,
                      background: '#fff'
                    }}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  style={{ marginBottom: 24 }}
                >
                  <label style={{ display: 'block', color: '#3E2C2C', fontWeight: 'bold', marginBottom: 8, fontSize: 16 }}>Contraseña</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: 8,
                      border: '1px solid #8B5E3C',
                      fontSize: 16,
                      background: '#fff'
                    }}
                  />
                </motion.div>

                {loginError && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    style={{
                      background: '#ffebee',
                      color: '#c62828',
                      padding: 12,
                      borderRadius: 8,
                      marginBottom: 16,
                      textAlign: 'center',
                      fontSize: 14
                    }}
                  >
                    {loginError}
                  </motion.div>
                )}

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  style={{
                    width: '100%',
                    background: '#8B5E3C',
                    color: '#fff',
                    padding: '14px 0',
                    borderRadius: 8,
                    fontWeight: 'bold',
                    fontSize: 16,
                    border: 'none',
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(139, 94, 60, 0.2)'
                  }}
                >
                  Ingresar
                </motion.button>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  style={{ marginTop: 24, textAlign: 'center' }}
                >
                  <span style={{ color: '#3E2C2C', fontSize: 14 }}>¿No tienes cuenta? </span>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() => { setShowLogin(false); navigate('/Registro'); }}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#8B5E3C',
                      fontWeight: 'bold',
                      fontSize: 14,
                      cursor: 'pointer',
                      textDecoration: 'underline'
                    }}
                  >
                    Regístrate aquí
                  </motion.button>
                </motion.div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CarritoPage;