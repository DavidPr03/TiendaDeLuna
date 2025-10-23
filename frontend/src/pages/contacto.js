import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import axiosClient from "../api/axiosClient";


const ContactoPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [showLogin, setShowLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [form, setForm] = useState({
    nombre: '',
    email: '',
    telefono: '',
    asunto: '',
    mensaje: '',
  });
  const [enviado, setEnviado] = useState(false);
  const [showCookies, setShowCookies] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isHovering, setIsHovering] = useState(null);
  const [scrollY, setScrollY] = useState(0);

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

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setEnviado(true);
    // Aquí iría la lógica de envío real
  };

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

  // Modal login logic (copied from comercio.js)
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

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('userLoggedIn');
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

  const contactInfo = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="#8B5E3C">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: "Dirección",
      content: "Av. Principal #123, Col. Centro\nCiudad de México, CDMX 06000"
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="#8B5E3C">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      title: "Teléfonos",
      content: "+52 55 1234 5678\n+52 55 8765 4321"
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="#8B5E3C">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: "Correo electrónico",
      content: "contacto@tintadeluna.com\nventas@tintadeluna.com"
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="#8B5E3C">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Horario de atención",
      content: "Lunes a Viernes: 9:00 am - 6:00 pm\nSábados: 10:00 am - 2:00 pm"
    }
  ];

  const socialMedia = [
    {
      name: "Facebook",
      icon: (
        <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
          <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
        </svg>
      ),
      link: "#",
      color: "#1877f2"
    },
    {
      name: "Instagram",
      icon: (
        <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
          <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06-4.123 0-2.43-.013-2.784-.06-3.808-.049-1.064-.218-1.791-.465-2.427a4.902 4.902 0 01-1.153-1.772 4.902 4.902 0 01-1.772-1.153c-.636-.247-1.363-.416-2.427-.465-1.024-.047-1.379-.06-3.807-.06-2.43 0-2.784.013-3.808.06-1.064.049-1.791.218-2.427.465a4.902 4.902 0 01-1.772 1.153 4.902 4.902 0 01-1.153 1.772c-.247.636-.416 1.363-.465 2.427-.047 1.024-.06 1.379-.06 3.808 0 2.43.013 2.784.06 3.808.049 1.064.218 1.791.465 2.427a4.902 4.902 0 011.153 1.772 4.902 4.902 0 011.772 1.153c.636.247 1.363.416 2.427.465 1.067.048 1.407.06 4.123.06h.08c2.643 0 2.987-.012 4.043-.06 1.064-.049 1.791-.218 2.427-.465a4.902 4.902 0 011.772-1.153 4.902 4.902 0 011.153-1.772c.247-.636.416-1.363.465-2.427.048-1.067.06-1.407.06-4.123.06-4.123 0-2.43-.013-2.784-.06-3.808-.049-1.064-.218-1.791-.465-2.427a4.902 4.902 0 01-1.153-1.772 4.902 4.902 0 01-1.772-1.153c-.636-.247-1.363-.416-2.427-.465-1.024-.047-1.379-.06-3.807-.06zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
        </svg>
      ),
      link: "#",
      color: "linear-gradient(45deg,#f9ce34,#ee2a7b,#6228d7)"
    },
    {
      name: "WhatsApp",
      icon: (
        <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
          <path fillRule="evenodd" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335 .157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" clipRule="evenodd" />
        </svg>
      ),
      link: "#",
      color: "#25D366"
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
        {['📩 Información segura', '🧑🏻‍💻 Trato directo', '📨 Respuesta inmediata'].map((item, index) => (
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
                      color: index === 3 ? '#8B5E3C' : '#3E2C2C',
                      textDecoration: index === 3 ? 'underline' : 'none',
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
            Contácta<span style={{ color: '#8B5E3C' }}>nos</span>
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
            Estamos aquí para ayudarte. Envíanos un mensaje y te responderemos lo antes posible.
          </motion.p>
        </motion.section>

        {/* Sección de contacto */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ marginBottom: 64 }}
        >
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: 48,
            maxWidth: 1000,
            margin: '0 auto'
          }}>
            {/* Formulario de contacto */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -5 }}
              style={{
                background: '#f9f5f1',
                borderRadius: 16,
                boxShadow: '0 10px 30px -10px rgba(0,0,0,0.1)',
                padding: 40,
                position: 'relative',
                overflow: 'hidden'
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
                  bottom: -50,
                  right: -50,
                  width: 150,
                  height: 150,
                  background: 'rgba(139, 94, 60, 0.05)',
                  borderRadius: '50%',
                  zIndex: 0
                }}
              />
              <div style={{ position: 'relative', zIndex: 1 }}>
                <h3 style={{
                  fontSize: 22,
                  fontWeight: 'bold',
                  color: '#3E2C2C',
                  marginBottom: 24
                }}>
                  Envíanos un mensaje
                </h3>
                {enviado ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    style={{
                      color: '#8B5E3C',
                      fontWeight: 500,
                      fontSize: 18,
                      textAlign: 'center',
                      margin: '32px 0',
                      padding: 20,
                      background: 'rgba(139, 94, 60, 0.1)',
                      borderRadius: 8
                    }}
                  >
                    ¡Gracias por contactarnos! Te responderemos pronto.
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} autoComplete="off">
                    <div style={{ marginBottom: 20 }}>
                      <label htmlFor="nombre" style={{
                        display: 'block',
                        fontWeight: 500,
                        color: '#3E2C2C',
                        marginBottom: 8
                      }}>
                        Nombre completo
                      </label>
                      <motion.input
                        whileFocus={{ scale: 1.01 }}
                        type="text"
                        id="nombre"
                        name="nombre"
                        required
                        value={form.nombre}
                        onChange={handleChange}
                        style={{
                          width: '100%',
                          padding: '12px 16px',
                          border: '1px solid #8B5E3C',
                          borderRadius: 8,
                          outline: 'none',
                          fontSize: 16,
                          background: '#fff',
                          transition: 'all 0.3s ease',
                          boxSizing: 'border-box', // Igual que el input
                          appearance: 'none'
                        }}
                      />
                    </div>
                    <div style={{ marginBottom: 20 }}>
                      <label htmlFor="email" style={{
                        display: 'block',
                        fontWeight: 500,
                        color: '#3E2C2C',
                        marginBottom: 8
                      }}>
                        Correo electrónico
                      </label>
                      <motion.input
                        whileFocus={{ scale: 1.01 }}
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        style={{
                          width: '100%',
                          padding: '12px 16px',
                          border: '1px solid #8B5E3C',
                          borderRadius: 8,
                          outline: 'none',
                          fontSize: 16,
                          background: '#fff',
                          transition: 'all 0.3s ease',
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>
                    <div style={{ marginBottom: 20 }}>
                      <label htmlFor="telefono" style={{
                        display: 'block',
                        fontWeight: 500,
                        color: '#3E2C2C',
                        marginBottom: 8
                      }}>
                        Teléfono (opcional)
                      </label>
                      <motion.input
                        whileFocus={{ scale: 1.01 }}
                        type="tel"
                        id="telefono"
                        name="telefono"
                        value={form.telefono}
                        onChange={handleChange}
                        style={{
                          width: '100%',
                          padding: '12px 16px',
                          border: '1px solid #8B5E3C',
                          borderRadius: 8,
                          outline: 'none',
                          fontSize: 16,
                          background: '#fff',
                          transition: 'all 0.3s ease',
                          boxSizing: 'border-box', // Igual que el input
                          appearance: 'none'
                        }}
                      />
                    </div>
                    <div style={{ marginBottom: 20 }}>
                      <label htmlFor="asunto" style={{
                        display: 'block',
                        fontWeight: 500,
                        color: '#3E2C2C',
                        marginBottom: 8
                      }}>
                        Asunto
                      </label>
                      <motion.select
                        whileFocus={{ scale: 1.01 }}
                        id="asunto"
                        name="asunto"
                        required
                        value={form.asunto}
                        onChange={handleChange}
                        style={{
                          width: '100%',
                          padding: '12px 16px',
                          border: '1px solid #8B5E3C',
                          borderRadius: 8,
                          outline: 'none',
                          fontSize: 16,
                          background: '#fff',
                          transition: 'all 0.3s ease',
                          boxSizing: 'border-box', // Igual que el input
                          appearance: 'none'
                        }}
                      >
                        <option value="" disabled>Selecciona una opción</option>
                        <option value="cotizacion">Solicitud de cotización</option>
                        <option value="diseno">Consulta sobre diseño</option>
                        <option value="pedido">Información sobre pedido</option>
                        <option value="general">Consulta general</option>
                      </motion.select>
                    </div>
                    <div style={{ marginBottom: 24 }}>
                      <label htmlFor="mensaje" style={{
                        display: 'block',
                        fontWeight: 500,
                        color: '#3E2C2C',
                        marginBottom: 8
                      }}>
                        Mensaje
                      </label>
                      <motion.textarea
                        whileFocus={{ scale: 1.01 }}
                        id="mensaje"
                        name="mensaje"
                        rows={4}
                        required
                        value={form.mensaje}
                        onChange={handleChange}
                        style={{
                          width: '100%',
                          padding: '12px 16px',
                          border: '1px solid #8B5E3C',
                          borderRadius: 8,
                          outline: 'none',
                          fontSize: 16,
                          background: '#fff',
                          transition: 'all 0.3s ease',
                          boxSizing: 'border-box', // Igual que el input
                          appearance: 'none'
                        }}
                      />
                    </div>
                    <motion.button
                      type="submit"
                      whileHover={{
                        scale: 1.02,
                        boxShadow: '0 5px 15px -5px rgba(139, 94, 60, 0.4)'
                      }}
                      whileTap={{ scale: 0.98 }}
                      style={{
                        width: '100%',
                        background: '#8B5E3C',
                        color: '#fff',
                        padding: '16px 0',
                        borderRadius: 8,
                        fontWeight: 700,
                        fontSize: 18,
                        border: 'none',
                        cursor: 'pointer',
                        boxShadow: '0 4px 12px rgba(139, 94, 60, 0.2)'
                      }}
                    >
                      Enviar mensaje
                    </motion.button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Información de contacto */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
              <motion.div
                variants={itemVariants}
                whileHover={{ y: -5 }}
                style={{
                  background: '#fff3e0',
                  borderRadius: 16,
                  padding: 32,
                  boxShadow: '0 10px 30px -10px rgba(0,0,0,0.1)',
                  position: 'relative',
                  overflow: 'hidden'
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
                    left: -50,
                    width: 150,
                    height: 150,
                    background: 'rgba(139, 94, 60, 0.05)',
                    borderRadius: '50%',
                    zIndex: 0
                  }}
                />
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <h3 style={{
                    fontSize: 22,
                    fontWeight: 'bold',
                    color: '#3E2C2C',
                    marginBottom: 24
                  }}>
                    Información de contacto
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                    {contactInfo.map((item, index) => (
                      <motion.div
                        key={index}
                        whileHover={{ x: 5 }}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 16
                        }}
                      >
                        <div style={{ marginTop: 4 }}>
                          {item.icon}
                        </div>
                        <div>
                          <div style={{
                            fontWeight: 500,
                            color: '#3E2C2C',
                            marginBottom: 4
                          }}>
                            {item.title}
                          </div>
                          <div style={{
                            color: '#3E2C2C',
                            whiteSpace: 'pre-line'
                          }}>
                            {item.content}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Mapa */}
              <motion.div
                variants={itemVariants}
                whileHover={{ y: -5 }}
                style={{
                  background: '#fff3e0',
                  borderRadius: 16,
                  overflow: 'hidden',
                  boxShadow: '0 10px 30px -10px rgba(0,0,0,0.1)'
                }}
              >
                <h3 style={{
                  fontSize: 22,
                  fontWeight: 'bold',
                  color: '#3E2C2C',
                  marginBottom: 16,
                  padding: '24px 24px 0 24px'
                }}>
                  Ubicación
                </h3>
                <div style={{
                  background: '#f9f5f1',
                  borderRadius: 12,
                  overflow: 'hidden',
                  height: 300,
                  margin: '0 24px 24px 24px'
                }}>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.888244552543!2d-99.1697676845266!3d19.42702074620239!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1ff35f5bd1563%3A0x6c366f0e2de02ff7!2sEl%20%C3%81ngel%20de%20la%20Independencia!5e0!3m2!1ses-419!2smx!4v1620000000000!5m2!1ses-419!2smx"
                    width="100%"
                    height="300"
                    style={{ border: 0, width: '100%', height: 300 }}
                    allowFullScreen=""
                    loading="lazy"
                    title="Ubicación Tinta de Luna"
                  ></iframe>
                </div>
              </motion.div>

              {/* Redes sociales */}
              <motion.div
                variants={itemVariants}
                whileHover={{ y: -5 }}
                style={{
                  background: '#fff3e0',
                  borderRadius: 16,
                  padding: 32,
                  boxShadow: '0 10px 30px -10px rgba(0,0,0,0.1)'
                }}
              >
                <h3 style={{
                  fontSize: 18,
                  fontWeight: 'bold',
                  color: '#3E2C2C',
                  marginBottom: 16
                }}>
                  Redes sociales
                </h3>
                <p style={{
                  color: '#3E2C2C',
                  marginBottom: 24,
                  lineHeight: 1.6
                }}>
                  Síguenos para ver nuestros trabajos y promociones especiales.
                </p>
                <div style={{
                  display: 'flex',
                  gap: 24,
                  justifyContent: 'center'
                }}>
                  {socialMedia.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.link}
                      whileHover={{
                        scale: 1.2,
                        y: -5
                      }}
                      whileTap={{ scale: 0.9 }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 44,
                        height: 44,
                        borderRadius: '50%',
                        background: social.color,
                        color: 'white'
                      }}
                      aria-label={social.name}
                    >
                      {social.icon}
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </div>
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
            item.label === 'Contacto' || item.label === 'Términos y Condiciones'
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
    </div>
  );
};

export default ContactoPage;