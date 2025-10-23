import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import axiosClient from "../api/axiosClient";


const colores = ['#fff', '#e3e3e3', '#f5e6e6', '#f9f6e7', '#d1e7dd', '#cfe2ff', '#f8d7da', '#fbeee6', '#212529', '#d90429'];
const categorias = [
  { nombre: 'Navideño', cantidad: 221 },
  { nombre: 'Graduaciones', cantidad: 13 },
  { nombre: 'Doodles', cantidad: 12 }
];

function PersonalizarLlaveros() {
  const [colorLlavero, setColorLlavero] = useState('#fff');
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

  const colorHoverVariants = {
    hover: { 
      scale: 1.1,
      boxShadow: "0 0 0 2px rgba(139, 94, 60, 0.5)",
      transition: { duration: 0.2 }
    }
  };

  const productHoverVariants = {
    hover: {
      scale: 1.03,
      boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
      transition: { duration: 0.3 }
    }
  };

  const buttonHoverVariants = {
    hover: {
      scale: 1.02,
      boxShadow: "0 5px 15px rgba(139, 94, 60, 0.4)",
      transition: { duration: 0.3 }
    },
    tap: {
      scale: 0.98,
      transition: { duration: 0.2 }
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
        {['✨ Tu creatividad es la mejor', '🎨 Diseña algo único', '🌟 Hazlo especial'].map((item, index) => (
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
  {/* Botón de iniciar sesión visible sin lógica */}
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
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

  {/* Ícono del carrito */}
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
        style={{ maxWidth: 1300, margin: '32px auto', padding: '0 16px' }}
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
            minHeight: 600,
            overflow: 'hidden'
          }}
        >
          {/* Panel izquierdo - Categorías */}
          <motion.div 
            variants={itemVariants}
            style={{ 
              width: 260, 
              background: '#f5f0e6', 
              padding: 32,
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <motion.button
              whileHover="hover"
              whileTap="tap"
              variants={buttonHoverVariants}
              style={{ 
                width: '100%', 
                background: '#4da6ff', 
                color: '#fff', 
                padding: '12px 0', 
                borderRadius: 8, 
                fontWeight: 'bold', 
                fontSize: 16, 
                border: 'none', 
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(77, 166, 255, 0.2)',
                marginBottom: 24,
                transition: 'all 0.3s ease'
              }}
            >
              Sube tus fotos
            </motion.button>
            
            {categorias.map((categoria, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                style={{ marginBottom: 24 }}
              >
                <h3 style={{ 
                  fontSize: 18, 
                  fontWeight: 'bold', 
                  color: '#3E2C2C', 
                  marginBottom: 12 
                }}>
                  {categoria.nombre}
                </h3>
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(2, 1fr)', 
                  gap: 12,
                  marginBottom: 8
                }}>
                  {[1, 2].map((item) => (
                    <motion.div
                      key={item}
                      whileHover={{ scale: 1.05 }}
                      style={{ 
                        width: '100%', 
                        aspectRatio: '1/1', 
                        background: '#fff', 
                        borderRadius: 8, 
                        border: '1px solid #ddd',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      <span style={{ color: '#8B5E3C', fontSize: 24 }}>+</span>
                    </motion.div>
                  ))}
                </div>
                <div style={{ 
                  fontSize: 14, 
                  color: '#8B5E3C',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}>
                  Mostrar todo {categoria.cantidad}
                </div>
              </motion.div>
            ))}

            {/* Botones en columna con animaciones consistentes */}
            <motion.div
              variants={itemVariants}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                marginTop: 'auto'
              }}
            >
              <motion.button
                whileHover="hover"
                whileTap="tap"
                variants={buttonHoverVariants}
                style={{ 
                  width: '100%', 
                  background: 'transparent', 
                  color: '#8B5E3C', 
                  padding: '14px 0', 
                  borderRadius: 8, 
                  fontWeight: 'bold', 
                  fontSize: 16, 
                  border: '2px solid #8B5E3C', 
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(139, 94, 60, 0.1)',
                  transition: 'all 0.3s ease'
                }}
              >
                Guardar diseño
              </motion.button>

              <motion.button
                whileHover="hover"
                whileTap="tap"
                variants={buttonHoverVariants}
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
                  boxShadow: '0 4px 12px rgba(139, 94, 60, 0.2)',
                  transition: 'all 0.3s ease'
                }}
              >
                Vista previa
              </motion.button>

              <motion.button
                whileHover="hover"
                whileTap="tap"
                variants={buttonHoverVariants}
                style={{ 
                  width: '100%', 
                  background: '#6d4a30', 
                  color: '#fff', 
                  padding: '14px 0', 
                  borderRadius: 8, 
                  fontWeight: 'bold', 
                  fontSize: 16, 
                  border: 'none', 
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(109, 74, 48, 0.3)',
                  transition: 'all 0.3s ease'
                }}
              >
                Añadir al carrito
              </motion.button>
            </motion.div>
          </motion.div>
          
          {/* Panel central - Área de diseño con silueta de llavero */}
          <motion.div 
            variants={itemVariants}
            style={{ 
              flex: 1, 
              background: '#f7f7f7', 
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative'
            }}
          >
            <motion.div
              whileHover="hover"
              variants={productHoverVariants}
              style={{ 
                width: 420, 
                height: 420, 
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                transition: 'all 0.3s ease'
              }}
            >
              <svg 
                width="320" 
                height="320" 
                viewBox="0 0 200 200"
                style={{
                  position: 'absolute',
                  pointerEvents: 'none'
                }}
              >
                {/* Silueta de llavero */}
                <circle 
                  cx="100" 
                  cy="100" 
                  r="80" 
                  fill="none" 
                  stroke="#8B5E3C" 
                  strokeWidth="2" 
                  strokeDasharray="5,5"
                />
                {/* Anillo del llavero */}
                <circle 
                  cx="100" 
                  cy="20" 
                  r="15" 
                  fill="none" 
                  stroke="#8B5E3C" 
                  strokeWidth="2"
                />
              </svg>
              
              <motion.div
                style={{ 
                  width: 300,
                  height: 300,
                  background: colorLlavero, 
                  borderRadius: '50%',
                  boxShadow: '0 10px 30px -10px rgba(0,0,0,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {/* Anillo del llavero */}
                <motion.div
                  style={{
                    position: 'absolute',
                    top: -15,
                    width: 60,
                    height: 60,
                    borderRadius: '50%',
                    border: '8px solid #8B5E3C',
                    backgroundColor: 'transparent'
                  }}
                />
                
                <motion.div
                  style={{ 
                    width: 240, 
                    height: 240, 
                    background: 'rgba(255,255,255,0.3)', 
                    borderRadius: '50%', 
                    border: '2px dashed #8B5E3C',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.3s ease',
                    position: 'relative'
                  }}
                >
                  <span style={{ 
                    color: '#8B5E3C', 
                    fontWeight: 'bold',
                    fontSize: 18,
                    position: 'absolute',
                    bottom: 40
                  }}>
                    Límite de diseño
                  </span>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
          
          {/* Panel derecho - Herramientas */}
          <motion.div 
            variants={itemVariants}
            style={{ 
              width: 260, 
              background: '#fff3e0', 
              padding: 32,
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <motion.h3
              variants={itemVariants}
              style={{ 
                fontSize: 18, 
                fontWeight: 'bold', 
                color: '#3E2C2C', 
                marginBottom: 16
              }}
            >
              Elige el color del llavero
            </motion.h3>
            
            <motion.div
              variants={itemVariants}
              style={{ 
                display: 'flex', 
                flexWrap: 'wrap', 
                gap: 8,
                marginBottom: 32
              }}
            >
              {colores.map((color, index) => (
                <motion.button
                  key={index}
                  whileHover="hover"
                  variants={colorHoverVariants}
                  onClick={() => setColorLlavero(color)}
                  style={{ 
                    width: 36, 
                    height: 36, 
                    background: color, 
                    border: `2px solid ${color === colorLlavero ? '#8B5E3C' : 'transparent'}`,
                    borderRadius: '50%', 
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                />
              ))}
            </motion.div>
            
            <motion.h3
              variants={itemVariants}
              style={{ 
                fontSize: 18, 
                fontWeight: 'bold', 
                color: '#3E2C2C', 
                marginBottom: 16
              }}
            >
              Herramientas
            </motion.h3>
            
            <motion.div
              variants={containerVariants}
              style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(2, 1fr)', 
                gap: 12,
                marginBottom: 24
              }}
            >
              {['Texto', 'Gráficos', 'Cargas', 'Favoritos'].map((herramienta, index) => (
                <motion.button
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, backgroundColor: '#8B5E3C', color: '#fff' }}
                  whileTap={{ scale: 0.95 }}
                  style={{ 
                    background: '#fff', 
                    border: '1px solid #8B5E3C', 
                    borderRadius: 8, 
                    padding: '12px 8px', 
                    fontWeight: 'bold', 
                    color: '#3E2C2C', 
                    cursor: 'pointer',
                    fontSize: 14,
                    transition: 'all 0.3s ease'
                  }}
                >
                  {herramienta}
                </motion.button>
              ))}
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
    </div>
  );
}

export default PersonalizarLlaveros;