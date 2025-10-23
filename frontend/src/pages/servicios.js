import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import axiosClient from "../api/axiosClient";


const ServiciosPage = () => {
  // Estado y lógica de login y cookies
  const { login } = useAuth();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isHovering, setIsHovering] = useState(null);
  const [showCookies, setShowCookies] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);

    // Cookies modal
    const cookiesAccepted = localStorage.getItem('cookiesAccepted');
    if (!cookiesAccepted) {
      setShowCookies(true);
    }

    // Restore session and role
    const userLoggedIn = localStorage.getItem('userLoggedIn');
    const userRole = localStorage.getItem('userRole');
    setIsLoggedIn(userLoggedIn === 'true' && !!userRole);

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

  // Usuarios demo
  const users = [
    { email: 'admin@demo.com', password: 'admin', role: 'admin' },
    { email: 'editor@demo.com', password: 'editor', role: 'editor' },
    { email: 'user@demo.com', password: 'user', role: 'user' },
  ];

  const handleLogin = () => {
    setShowLogin(true);
    setLoginError('');
    setEmail('');
    setPassword('');
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const foundUser = users.find(u => u.email === email && u.password === password);
    if (foundUser) {
      setLoginError('');
      localStorage.setItem('userLoggedIn', 'true');
      localStorage.setItem('userRole', foundUser.role);
      localStorage.setItem('userEmail', foundUser.email);
      setIsLoggedIn(true);
      setShowLogin(false);
      login({ email: foundUser.email, role: foundUser.role });
      // Redirección por rol
      if (foundUser.role === 'admin') {
        navigate('/admin', { replace: true });
      } else if (foundUser.role === 'editor') {
        navigate('/editor', { replace: true });
      } else if (foundUser.role === 'user') {
        navigate('/user', { replace: true });
      } else {
        navigate('/', { replace: true });
      }
    } else {
      setLoginError('Credenciales inválidas');
    }
  };

  // Solo cerrar sesión, no redirigir
  const handleLogout = () => {
    localStorage.removeItem('userLoggedIn');
    localStorage.removeItem('userRole');
    setIsLoggedIn(false);
    // No navegar a /login, solo cerrar sesión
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

  const services = [
    {
      id: 1,
      title: "Estampado Textil",
      description: "Estampado profesional en playeras, sudaderas, gorras y más. Usamos técnicas de serigrafía y transfer.",
      features: [
        "👕 Playeras de algodón y poliéster",
        "🧥 Sudaderas con capucha",
        "🧢 Gorras bordadas"
      ],
      image: "/files/estampado.jpg",
      link: "/comercio",
      bgColor: "#fae3d9"
    },
    {
      id: 2,
      title: "Diseño Personalizado",
      description: "Creación de diseños exclusivos para tus productos. Nuestro equipo de diseñadores te ayudará a materializar tus ideas.",
      features: [
        "🎨 Logotipos y branding",
        "🖌 Diseño vectorial",
        "📦 Arte para sublimación"
      ],
      image: "/files/diseno.jpg",
      link: "/contacto",
      bgColor: "#ffe5b4"
    },
    {
      id: 3,
      title: "Impresión Digital",
      description: "Impresión de alta calidad en diversos materiales y formatos. Ideal para pequeñas y medianas tiradas.",
      features: [
        "💳 Tarjetas de presentación",
        "📄 Flyers y folletos",
        "🏷 Etiquetas y adhesivos"
      ],
      image: "/files/impresion.jpeg",
      link: "/contacto",
      bgColor: "#fddbb0"
    }
  ];

  const policies = [
    {
      icon: "🔄",
      title: "Devoluciones fáciles",
      description: "Puedes devolver productos no personalizados en un plazo de 15 días naturales tras la entrega, siempre que estén en perfecto estado.",
      color: "#7b6eea"
    },
    {
      icon: "🔒",
      title: "Privacidad garantizada",
      description: "Tu información personal es confidencial y solo se usa para procesar tu pedido y mejorar tu experiencia.",
      color: "#d77b2b"
    },
    {
      icon: "🚚",
      title: "Envíos rápidos",
      description: "Procesamos y enviamos tu pedido en un máximo de 3 días hábiles. Recibirás notificaciones de cada etapa.",
      color: "#388e3c"
    },
    {
      icon: "💳",
      title: "Pagos seguros",
      description: "Todos los pagos se realizan mediante plataformas seguras y encriptadas.",
      color: "#e53935"
    },
    {
      icon: "📦",
      title: "Productos personalizados",
      description: "Los productos personalizados no tienen devolución, salvo defecto de fabricación o error por parte de TINTA DE LUNA.",
      color: "#8B5E3C"
    },
    {
      icon: "📞",
      title: "Atención al cliente",
      description: "Nuestro equipo está disponible para ayudarte antes, durante y después de tu compra.",
      color: "#3E2C2C"
    }
  ];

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
        {['📦 Guía de envío', '💥 Variedad de estilos', '🛒 Rastreo de envío'].map((item, index) => (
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
                      color: index === 2 ? '#8B5E3C' : '#3E2C2C',
                      textDecoration: index === 2 ? 'underline' : 'none',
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
                <>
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
                </>
              )}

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

      <main style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 16px' }}>
        {/* Sección de bienvenida con animación */}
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
            Nuestros <span style={{ color: '#8B5E3C' }}>Servicios de Impresión</span>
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
            Ofrecemos soluciones personalizadas de impresión y diseño para todos tus proyectos creativos.
          </motion.p>
        </motion.section>

        {/* Servicios */}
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
            {services.map((service) => (
              <motion.div
                key={service.id}
                variants={itemVariants}
                whileHover="hover"
                transition={{ duration: 0.3 }}
                onClick={() => window.location.href = service.link}
                style={{
                  background: service.bgColor,
                  borderRadius: 12,
                  overflow: 'hidden',
                  cursor: 'pointer',
                  position: 'relative',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
                }}
              >
                <div style={{
                  height: 192,
                  background: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden'
                }}>
                  <motion.img
                    src={service.image}
                    alt={service.title}
                    style={{
                      width: '100%',
                      height: '100%',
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
                    {service.title}
                  </h3>
                  <p style={{
                    color: '#3E2C2C',
                    marginBottom: 16,
                    lineHeight: 1.5
                  }}>
                    {service.description}
                  </p>
                  <ul style={{
                    color: '#3E2C2C',
                    marginBottom: 20,
                    paddingLeft: 18,
                    lineHeight: 1.6
                  }}>
                    {service.features.map((feature, index) => (
                      <motion.li 
                        key={index} 
                        style={{ marginBottom: 8 }}
                        whileHover={{ x: 5 }}
                      >
                        {feature}
                      </motion.li>
                    ))}
                  </ul>
                  <motion.div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      color: '#8B5E3C',
                      fontWeight: 500
                    }}
                    whileHover={{ x: 5 }}
                  >
                    <span>Ver más detalles</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ marginLeft: 4 }}>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.div>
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
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              repeat: Infinity,
              duration: 20,
              ease: "linear"
            }}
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
            ¿Necesitas un servicio personalizado?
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
            Contáctanos para discutir tus necesidades específicas de impresión y diseño.
          </p>

          <Link
            to="/contacto"
            style={{
              display: 'inline-block',
              position: 'relative',
              zIndex: 1
            }}
          >
            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0 5px 15px -5px rgba(139, 94, 60, 0.4)"
              }}
              whileTap={{ scale: 0.95 }}
              style={{
                background: '#8B5E3C',
                color: '#fff',
                border: 'none',
                borderRadius: 8,
                padding: '12px 32px',
                fontWeight: 'bold',
                fontSize: 16,
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(139, 94, 60, 0.2)'
              }}
            >
              Contactar Ahora
            </motion.button>
          </Link>
        </motion.section>

        {/* Sección de políticas */}
        <motion.section
          style={{
            background: '#fff3e0',
            borderRadius: 16,
            padding: 40,
            marginTop: 40,
            boxShadow: '0 10px 30px -10px rgba(139, 94, 60, 0.1)',
            position: 'relative',
            overflow: 'hidden'
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <motion.h3
            style={{
              fontSize: 22,
              fontWeight: 'bold',
              color: '#3E2C2C',
              marginBottom: 24,
              textAlign: 'center',
              position: 'relative',
              zIndex: 1
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Nuestras Políticas
          </motion.h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 24,
            maxWidth: 1000,
            margin: '0 auto'
          }}>
            {policies.map((policy, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                style={{
                  background: '#f9f5f1',
                  borderRadius: 12,
                  padding: 20,
                  textAlign: 'left',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                initial="hidden"
                animate="visible"
                transition={{ delay: index * 0.1 }}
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
                    bottom: -20,
                    right: -20,
                    width: 80,
                    height: 80,
                    background: 'rgba(139, 94, 60, 0.05)',
                    borderRadius: '50%',
                    zIndex: 0
                  }}
                />
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: 12,
                  position: 'relative',
                  zIndex: 1
                }}>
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
                    style={{
                      fontSize: 24,
                      marginRight: 12,
                      color: policy.color
                    }}
                  >
                    {policy.icon}
                  </motion.span>
                  <h4 style={{
                    fontSize: 18,
                    fontWeight: 600,
                    color: policy.color,
                    margin: 0
                  }}>
                    {policy.title}
                  </h4>
                </div>
                <p style={{
                  color: '#3E2C2C',
                  lineHeight: 1.6,
                  margin: 0,
                  position: 'relative',
                  zIndex: 1
                }}>
                  {policy.description}
                </p>
              </motion.div>
            ))}
          </div>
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
                  item.label === 'Servicios' || item.label === 'Términos y Condiciones'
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

export default ServiciosPage;