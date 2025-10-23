import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import axiosClient from "../api/axiosClient";


const Registro = () => {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isHovering, setIsHovering] = useState(null);
  const [scrollY, setScrollY] = useState(0);
  const navigate = useNavigate();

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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nombre || !email || !password || !confirmPassword) {
      setError('Completa todos los campos.');
      setSuccess('');
      return;
    }
    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.');
      setSuccess('');
      return;
    }
    setError('');
    setSuccess('¡Registro exitoso! Ahora puedes iniciar sesión.');
    setTimeout(() => navigate('/carritosinsesion'), 1500);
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
        {['🚀 Envío exprés', '🎨 Diseño personalizado', '⭐ Calidad garantizada'].map((item, index) => (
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
                      color: index === 0 ? '#8B5E3C' : '#3E2C2C',
                      textDecoration: index === 0 ? 'underline' : 'none',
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
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/login"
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
                    textDecoration: 'none',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8B5E3C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
                    <polyline points="10 17 15 12 10 7"></polyline>
                    <line x1="15" y1="12" x2="3" y2="12"></line>
                  </svg>
                  Iniciar sesión
                </Link>
              </motion.div>
              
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
        style={{ 
          maxWidth: 1200,
          margin: '0 auto',
          padding: '48px 16px',
          minHeight: 'calc(100vh - 180px)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ 
            background: '#fff', 
            borderRadius: 16, 
            boxShadow: '0 10px 30px -10px rgba(139, 94, 60, 0.1)', 
            padding: 40,
            width: '100%',
            maxWidth: 450,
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
            variants={itemVariants}
            style={{ 
              fontSize: 28, 
              fontWeight: 'bold', 
              color: '#3E2C2C', 
              marginBottom: 32,
              textAlign: 'center',
              position: 'relative',
              zIndex: 1
            }}
          >
            Crear Cuenta
          </motion.h2>
          
          <form onSubmit={handleSubmit}>
            <motion.div
              variants={itemVariants}
              style={{ marginBottom: 24, position: 'relative', zIndex: 1 }}
            >
              <label style={{ 
                display: 'block', 
                color: '#3E2C2C', 
                fontWeight: 'bold', 
                marginBottom: 8, 
                fontSize: 16 
              }}>
                Nombre completo
              </label>
              <motion.input
                whileFocus={{ 
                  boxShadow: '0 0 0 2px rgba(139, 94, 60, 0.3)',
                  borderColor: '#8B5E3C'
                }}
                type="text" 
                value={nombre} 
                onChange={e => setNombre(e.target.value)} 
                required 
                style={{ 
                  width: '100%',
                  padding: '14px 16px',
                  borderRadius: 8,
                  border: '1px solid #ddd',
                  fontSize: 16,
                  background: '#f9f5f1',
                  transition: 'all 0.3s ease'
                }}
              />
            </motion.div>
            
            <motion.div
              variants={itemVariants}
              style={{ marginBottom: 24, position: 'relative', zIndex: 1 }}
            >
              <label style={{ 
                display: 'block', 
                color: '#3E2C2C', 
                fontWeight: 'bold', 
                marginBottom: 8, 
                fontSize: 16 
              }}>
                Correo electrónico
              </label>
              <motion.input
                whileFocus={{ 
                  boxShadow: '0 0 0 2px rgba(139, 94, 60, 0.3)',
                  borderColor: '#8B5E3C'
                }}
                type="email" 
                value={email} 
                onChange={e => setEmail(e.target.value)} 
                required 
                style={{ 
                  width: '100%',
                  padding: '14px 16px',
                  borderRadius: 8,
                  border: '1px solid #ddd',
                  fontSize: 16,
                  background: '#f9f5f1',
                  transition: 'all 0.3s ease'
                }}
              />
            </motion.div>
            
            <motion.div
              variants={itemVariants}
              style={{ marginBottom: 24, position: 'relative', zIndex: 1 }}
            >
              <label style={{ 
                display: 'block', 
                color: '#3E2C2C', 
                fontWeight: 'bold', 
                marginBottom: 8, 
                fontSize: 16 
              }}>
                Contraseña
              </label>
              <motion.input
                whileFocus={{ 
                  boxShadow: '0 0 0 2px rgba(139, 94, 60, 0.3)',
                  borderColor: '#8B5E3C'
                }}
                type="password" 
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                required 
                style={{ 
                  width: '100%',
                  padding: '14px 16px',
                  borderRadius: 8,
                  border: '1px solid #ddd',
                  fontSize: 16,
                  background: '#f9f5f1',
                  transition: 'all 0.3s ease'
                }}
              />
            </motion.div>
            
            <motion.div
              variants={itemVariants}
              style={{ marginBottom: 32, position: 'relative', zIndex: 1 }}
            >
              <label style={{ 
                display: 'block', 
                color: '#3E2C2C', 
                fontWeight: 'bold', 
                marginBottom: 8, 
                fontSize: 16 
              }}>
                Confirmar contraseña
              </label>
              <motion.input
                whileFocus={{ 
                  boxShadow: '0 0 0 2px rgba(139, 94, 60, 0.3)',
                  borderColor: '#8B5E3C'
                }}
                type="password" 
                value={confirmPassword} 
                onChange={e => setConfirmPassword(e.target.value)} 
                required 
                style={{ 
                  width: '100%',
                  padding: '14px 16px',
                  borderRadius: 8,
                  border: '1px solid #ddd',
                  fontSize: 16,
                  background: '#f9f5f1',
                  transition: 'all 0.3s ease'
                }}
              />
            </motion.div>
            
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  style={{ 
                    background: '#ffebee',
                    color: '#c62828',
                    padding: 16,
                    borderRadius: 8,
                    marginBottom: 24,
                    textAlign: 'center',
                    fontSize: 14,
                    position: 'relative',
                    zIndex: 1
                  }}
                >
                  {error}
                </motion.div>
              )}
              
              {success && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  style={{ 
                    background: '#e8f5e9',
                    color: '#2e7d32',
                    padding: 16,
                    borderRadius: 8,
                    marginBottom: 24,
                    textAlign: 'center',
                    fontSize: 14,
                    position: 'relative',
                    zIndex: 1
                  }}
                >
                  {success}
                </motion.div>
              )}
            </AnimatePresence>
            
            <motion.button
              variants={itemVariants}
              whileHover={{ 
                scale: 1.02,
                backgroundColor: '#6d4a30',
                boxShadow: "0 5px 15px -5px rgba(139, 94, 60, 0.4)"
              }}
              whileTap={{ scale: 0.98 }}
              type="submit"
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
                boxShadow: '0 4px 12px rgba(139, 94, 60, 0.2)',
                transition: 'all 0.3s ease',
                position: 'relative',
                zIndex: 1
              }}
            >
              Registrarse
            </motion.button>
          </form>
          
          <motion.div
            variants={itemVariants}
            style={{ 
              marginTop: 24, 
              textAlign: 'center',
              color: '#3E2C2C',
              position: 'relative',
              zIndex: 1
            }}
          >
            <span>¿Ya tienes una cuenta? </span>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/login')}
              style={{
                background: 'none',
                border: 'none',
                color: '#8B5E3C',
                fontWeight: 'bold',
                cursor: 'pointer',
                textDecoration: 'underline',
                fontSize: 16
              }}
            >
              Inicia sesión
            </motion.button>
          </motion.div>
          
          <motion.div
            variants={itemVariants}
            style={{ 
              marginTop: 40,
              background: '#fff3e0', 
              borderRadius: 12, 
              padding: 24,
              borderLeft: '4px solid #8B5E3C',
              position: 'relative',
              zIndex: 1
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#8B5E3C">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
              </svg>
              <h3 style={{ fontSize: 18, fontWeight: 'bold', color: '#3E2C2C' }}>Aviso de privacidad</h3>
            </div>
            <p style={{ color: '#3E2C2C', fontSize: 14, marginBottom: 16 }}>
              La información que nos proporcionas es totalmente privada y no será compartida ni utilizada con fines de lucro. Solo se usará para brindarte una mejor experiencia en TINTA DE LUNA, CONSULTA NUESTRO <span style={{ color: '#8B5E3C' }}>AVISO DE PRIVACIDAD</span> COMPLETO DESDE NUESTRA PAGINA principal.
            </p>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#8B5E3C">
                <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
              </svg>
              <h3 style={{ fontSize: 18, fontWeight: 'bold', color: '#3E2C2C' }}>Política y formalización</h3>
            </div>
            <p style={{ color: '#3E2C2C', fontSize: 14 }}>
              Somos un negocio formalmente establecido bajo el nombre <b>TINTA DE LUNA</b>, comprometido con la transparencia y el cumplimiento de las políticas legales y comerciales. CONSULTA NUESTRO <span style={{ color: '#8B5E3C' }}>ACUERDO DE TERMINOS Y CONDICIONES </span> COMPLETO DESDE NUESTRA PAGINA principal.
            </p>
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
    </div>
  );
};

export default Registro;