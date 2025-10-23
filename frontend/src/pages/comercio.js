import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import axiosClient from "../api/axiosClient";


const ComercioPage = () => {
  const { login } = useAuth();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isHovering, setIsHovering] = useState(null);
  const [showCookies, setShowCookies] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [showLogin, setShowLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const navigate = useNavigate();
  // Use react-router-dom's useNavigate
  // If not already imported, add: import { useNavigate } from 'react-router-dom';
  // Then:
  // const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);

    const cookiesAccepted = localStorage.getItem('cookiesAccepted');
    const userLoggedIn = localStorage.getItem('userLoggedIn');

    if (!cookiesAccepted) {
      setTimeout(() => setShowCookies(true), 2000);
    }

    if (userLoggedIn === 'true') {
      setIsLoggedIn(true);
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
    setShowLogin(true);
  };

  // ...existing code...

  // Example button for login (add this to your JSX where the login button appears):
  // <button onClick={handleLogin}>Iniciar sesión</button>

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('userLoggedIn');
  };

  // Modal login logic (copied from carritosinsesion.js)
  const users = [
    { email: 'admin@demo.com', password: 'admin', role: 'admin' },
    { email: 'editor@demo.com', password: 'editor', role: 'editor' },
    { email: 'user@demo.com', password: 'user', role: 'user' },
  ];

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const foundUser = users.find(u => u.email === email && u.password === password);
    if (foundUser) {
      setLoginError('');
      localStorage.setItem('userLoggedIn', 'true');
      localStorage.setItem('userRole', foundUser.role);
      localStorage.setItem('userEmail', foundUser.email);
      setIsLoggedIn(true);
      login({ email: foundUser.email, role: foundUser.role });
      setShowLogin(false);
      if (foundUser.role === 'admin') navigate('/admin');
      else if (foundUser.role === 'editor') navigate('/editor');
      else if (foundUser.role === 'user') navigate('/user');
    } else {
      setLoginError('Credenciales inválidas');
    }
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

  const products = [
    {
      id: 1,
      title: "Playeras Estampadas",
      description: "Personaliza playeras para tu equipo, evento o negocio con diseños únicos y de alta calidad.",
      price: "Desde $120 MXN",
      image: "/files/playeras_personal.jpg",
      link: "/camisas",
      bgColor: "#fae3d9"
    },
    {
      id: 2,
      title: "Vasos Térmicos",
      description: "Vasos personalizados para bebidas frías y calientes, ideales para promociones y regalos corporativos.",
      price: "Desde $150 MXN",
      image: "/files/vasos_termicos.jpg",
      link: "/vasos",
      bgColor: "#ffe5b4"
    },
    {
      id: 3,
      title: "Tazas de Cerámica",
      description: "Tazas personalizadas perfectas para regalos empresariales o promocionales con tu logo o diseño.",
      price: "Desde $90 MXN",
      image: "/files/tazas_personalizables.jpg",
      link: "/tazas",
      bgColor: "#fddbb0"
    },
    {
      id: 4,
      title: "Llaveros Personalizados",
      description: "Promociona tu marca con nuestros llaveros de alta calidad y durabilidad en diversos materiales.",
      price: "Desde $30 MXN",
      image: "/files/Llaveros.jpg",
      link: "/llaveros",
      bgColor: "#fae3d9"
    },
    {
      id: 5,
      title: "Gorras Bordadas",
      description: "Gorras de alta calidad con bordado profesional de tu diseño o logo para equipos o promociones.",
      price: "Desde $180 MXN",
      image: "/files/gorra.jpeg",
      link: "/gorras",
      bgColor: "#ffe5b4"
    },
    {
      id: 6,
      title: "Otros Productos",
      description: "Consulta por nuestra variedad de productos adicionales disponibles para personalización.",
      price: "Variados",
      image: "/files/Mas_productos.jpeg",
      link: "/contacto",
      bgColor: "#fddbb0"
    }
  ];

  return (
    <div style={{
      background: '#f9f5f1',
      minHeight: '100vh',
      position: 'relative',
      overflowX: 'hidden'
    }}>
      {/* Nueva Barra superior animada mejorada */}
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
          initial={{ scale: 0.8, opacity: 0, transform: 'translateX(-100%)' }}
          animate={{
            scale: 1,
            opacity: 1,
            transform: scrollY > 10 ? 'none' : 'translateX(100%)',
          }}
          transition={{ delay: 0.3, duration: 2, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)'
          }}
        />
        {['🚚 Envío rápido 24/48h', '🎁 Empaque premium', '🖌️ Diseños personalizados'].map((item, index) => (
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
              padding: '4px 12px',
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
                repeatType: 'loop'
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
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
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
                      color: index === 1 ? '#8B5E3C' : '#3E2C2C',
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
      {/* Login Modal */}
      <AnimatePresence>
        {showLogin && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300 }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              background: 'rgba(0,0,0,0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 9999
            }}
          >
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              style={{
                background: '#fff3e0',
                borderRadius: 16,
                padding: 32,
                minWidth: 340,
                boxShadow: '0 10px 30px -10px rgba(139, 94, 60, 0.2)',
                position: 'relative',
                textAlign: 'center'
              }}
            >
              <h2 style={{ color: '#8B5E3C', fontWeight: 'bold', marginBottom: 18 }}>Iniciar sesión</h2>
              <form onSubmit={handleLoginSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <input
                  type="email"
                  placeholder="Correo electrónico"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  style={{ padding: 10, borderRadius: 8, border: '1px solid #8B5E3C', fontSize: 16 }}
                  required
                />
                <input
                  type="password"
                  placeholder="Contraseña"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  style={{ padding: 10, borderRadius: 8, border: '1px solid #8B5E3C', fontSize: 16 }}
                  required
                />
                {loginError && <div style={{ color: 'red', fontSize: 15 }}>{loginError}</div>}
                <button
                  type="submit"
                  style={{
                    background: '#8B5E3C',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 8,
                    padding: '10px 0',
                    fontWeight: 600,
                    fontSize: 17,
                    cursor: 'pointer',
                    marginTop: 8
                  }}
                >
                  Ingresar
                </button>
              </form>
              <button
                onClick={() => { setShowLogin(false); setLoginError(''); setEmail(''); setPassword(''); }}
                style={{
                  background: 'transparent',
                  color: '#8B5E3C',
                  border: 'none',
                  fontSize: 16,
                  marginTop: 18,
                  cursor: 'pointer',
                  textDecoration: 'underline'
                }}
              >
                Cancelar
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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

      <main style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 16px' }}>
        {/* Sección de bienvenida */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            textAlign: 'center',
            marginBottom: 64,
            background: '#fff3e0',
            padding: 40,
            borderRadius: 16,
            boxShadow: '0 10px 30px -10px rgba(139, 94, 60, 0.1)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.1 }}
            transition={{ duration: 1.5 }}
            style={{
              position: 'absolute',
              top: -50,
              right: -50,
              width: 200,
              height: 200,
              background: '#8B5E3C',
              borderRadius: '50%',
              zIndex: 0
            }}
          />
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.1 }}
            transition={{ duration: 1.5, delay: 0.3 }}
            style={{
              position: 'absolute',
              bottom: -50,
              left: -50,
              width: 200,
              height: 200,
              background: '#8B5E3C',
              borderRadius: '50%',
              zIndex: 0
            }}
          />
          <motion.h2
            style={{
              fontSize: 28,
              fontWeight: 'bold',
              color: '#3E2C2C',
              marginBottom: 16,
              position: 'relative',
              zIndex: 1
            }}
          >
            Nuestros <span style={{ color: '#8B5E3C' }}>Productos Comerciales</span>
          </motion.h2>
          <motion.p
            style={{
              fontSize: 20,
              color: '#3E2C2C',
              maxWidth: 600,
              margin: '0 auto',
              lineHeight: 1.6,
              position: 'relative',
              zIndex: 1
            }}
          >
            Descubre nuestra amplia gama de productos personalizados para tu negocio o evento especial.
          </motion.p>
        </motion.section>

        {/* Productos */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ marginBottom: 64 }}
        >
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 32
          }}>
            {products.map((product) => (
              <motion.div
                key={product.id}
                variants={{ ...itemVariants, ...productHoverVariants }}
                whileHover="hover"
                style={{
                  background: product.bgColor,
                  borderRadius: 12,
                  overflow: 'hidden',
                  minHeight: 420,
                  cursor: 'pointer',
                  position: 'relative',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
                }}
                onClick={() => window.location.href = product.link}
              >
                <div style={{
                  height: 256,
                  background: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden'
                }}>
                  <motion.img
                    src={product.image}
                    alt={product.title}
                    style={{
                      width: '100%',
                      height: 192,
                      objectFit: 'contain',
                      transition: 'transform 0.5s ease'
                    }}
                    whileHover={{ scale: 1.05 }}
                  />
                </div>
                <div style={{
                  padding: 24,
                  textAlign: 'left'
                }}>
                  <h3 style={{
                    fontSize: 20,
                    fontWeight: 'bold',
                    color: '#3E2C2C',
                    marginBottom: 12,
                    lineHeight: 1.3
                  }}>
                    {product.title}
                  </h3>
                  <p style={{
                    color: '#3E2C2C',
                    marginBottom: 20,
                    lineHeight: 1.5
                  }}>
                    {product.description}
                  </p>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <span style={{
                      fontSize: 18,
                      fontWeight: 'bold',
                      color: '#8B5E3C'
                    }}>
                      {product.price}
                    </span>
                    <motion.button
                      whileHover={{
                        scale: 1.05,
                        backgroundColor: '#8B5E3C',
                        color: '#fff'
                      }}
                      whileTap={{ scale: 0.95 }}
                      style={{
                        padding: '8px 16px',
                        borderRadius: 8,
                        border: '1px solid #8B5E3C',
                        background: 'transparent',
                        color: '#8B5E3C',
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      Ver más
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Sección de contacto */}
        <motion.section
          style={{
            background: '#fff3e0',
            borderRadius: 16,
            padding: 40,
            textAlign: 'center',
            boxShadow: '0 10px 30px -10px rgba(139, 94, 60, 0.1)',
            position: 'relative',
            overflow: 'hidden'
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            style={{
              position: 'absolute',
              top: -50,
              right: -50,
              width: 100,
              height: 100,
              background: 'rgba(139, 94, 60, 0.05)',
              borderRadius: '50%',
              zIndex: 0
            }}
          />
          <h3 style={{
            fontSize: 22,
            fontWeight: 'bold',
            color: '#3E2C2C',
            marginBottom: 16,
            position: 'relative',
            zIndex: 1
          }}>
            ¿Necesitas algo especial?
          </h3>
          <p style={{
            color: '#3E2C2C',
            marginBottom: 24,
            lineHeight: 1.6,
            maxWidth: 600,
            marginLeft: 'auto',
            marginRight: 'auto',
            position: 'relative',
            zIndex: 1
          }}>
            Contáctanos para productos personalizados o pedidos al mayoreo. Nuestro equipo estará encantado de ayudarte.
          </p>
          <motion.div
            style={{ position: 'relative', zIndex: 1, display: 'inline-block' }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 5px 15px -5px rgba(139, 94, 60, 0.4)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              to="/contacto"
              style={{
                display: 'inline-block',
                background: '#8B5E3C',
                color: '#fff',
                padding: '12px 32px',
                borderRadius: 6,
                fontWeight: 700,
                fontSize: 18,
                textDecoration: 'none',
                boxShadow: '0 4px 12px rgba(139, 94, 60, 0.2)'
              }}
            >
              Solicitar Cotización
            </Link>
          </motion.div>
        </motion.section>
      </main>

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
          textDecoration: 
            item.label === 'Comercio' || item.label === 'Términos y Condiciones'
              ? 'underline'
              : 'none',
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
};

export default ComercioPage;