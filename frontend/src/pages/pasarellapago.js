import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import axiosClient from "../api/axiosClient";


const initialForm = {
  tipo: 'particular',
  nombre: '',
  apellido: '',
  direccion: '',
  localidad: '',
  cp: '',
  pais: 'México',
  tarjeta: '',
  expiracion: '',
  cvc: '',
  nombreTarjeta: '',
  razonSocial: '',
  rfc: '',
  puesto: ''
};

const PasarelaPagoPage = () => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);
  const navigate = useNavigate();

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleNext = async () => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      setIsSubmitting(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 1500));
        setShowSuccessPopup(true);
        setTimeout(() => {
          navigate('/user', { state: { fromPayment: true } });
        }, 3000);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleCancel = () => {
    setShowCancelConfirm(true);
  };

  const confirmCancel = () => {
    navigate('/user');
  };

  const closePopup = () => {
    setShowSuccessPopup(false);
    navigate('/user', { state: { fromPayment: true } });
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

  const cardHoverVariants = {
    hover: {
      scale: 1.02,
      boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
      transition: { duration: 0.3 }
    }
  };

  return (
    <div style={{
      background: '#f9f5f1',
      minHeight: '100vh',
      padding: '48px 0',
      position: 'relative'
    }}>
      {/* Popup de confirmación de éxito */}
      <AnimatePresence>
        {showSuccessPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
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
            }}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 300 }}
              style={{
                background: 'white',
                padding: '32px',
                borderRadius: '12px',
                maxWidth: '500px',
                textAlign: 'center',
                boxShadow: '0 4px 20px rgba(0,0,0,0.15)'
              }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 }}
                style={{
                  fontSize: '72px',
                  color: '#388e3c',
                  marginBottom: '16px'
                }}
              >
                ✓
              </motion.div>
              <h2 style={{
                fontSize: '24px',
                fontWeight: 'bold',
                color: '#3E2C2C',
                marginBottom: '16px'
              }}>
                ¡Pago exitoso!
              </h2>
              <p style={{
                fontSize: '16px',
                color: '#3E2C2C',
                marginBottom: '24px'
              }}>
                Estamos procesando tu pedido. Serás redirigido automáticamente...
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={closePopup}
                style={{
                  background: '#8B5E3C',
                  color: 'white',
                  border: 'none',
                  padding: '12px 24px',
                  borderRadius: '6px',
                  fontSize: '16px',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}
              >
                Ir ahora
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Popup de confirmación para cancelar */}
      <AnimatePresence>
        {showCancelConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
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
            }}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 300 }}
              style={{
                background: 'white',
                padding: '32px',
                borderRadius: '12px',
                maxWidth: '500px',
                textAlign: 'center',
                boxShadow: '0 4px 20px rgba(0,0,0,0.15)'
              }}
            >
              <div style={{
                fontSize: '48px',
                color: '#d32f2f',
                marginBottom: '16px'
              }}>
                ❗
              </div>
              <h2 style={{
                fontSize: '24px',
                fontWeight: 'bold',
                color: '#3E2C2C',
                marginBottom: '16px'
              }}>
                ¿Cancelar compra?
              </h2>
              <p style={{
                fontSize: '16px',
                color: '#3E2C2C',
                marginBottom: '24px'
              }}>
                ¿Estás seguro de que deseas cancelar esta compra? Todos los datos ingresados se perderán.
              </p>
              <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowCancelConfirm(false)}
                  style={{
                    background: '#f5f5f5',
                    color: '#3E2C2C',
                    border: '1px solid #ddd',
                    padding: '12px 24px',
                    borderRadius: '6px',
                    fontSize: '16px',
                    fontWeight: '500',
                    cursor: 'pointer'
                  }}
                >
                  Continuar compra
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate('/user')}
                  style={{
                    background: '#d32f2f',
                    color: 'white',
                    border: 'none',
                    padding: '12px 24px',
                    borderRadius: '6px',
                    fontSize: '16px',
                    fontWeight: '500',
                    cursor: 'pointer'
                  }}
                >
                  Sí, cancelar
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contenedor principal centrado */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          maxWidth: 1000,
          margin: '0 auto',
          position: 'relative',
          padding: '0 16px'
        }}
      >
        {/* Contenedor del formulario */}
        <div style={{
          display: 'flex',
          gap: 24,
          alignItems: 'flex-start'
        }}>
          {/* Formulario principal */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            style={{
              background: '#fff',
              borderRadius: 16,
              boxShadow: '0 10px 30px -10px rgba(0,0,0,0.08)',
              padding: 32,
              flex: 1,
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {/* Decoración superior */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 6,
              background: 'linear-gradient(90deg, #8B5E3C 0%, #d77b2b 100%)'
            }}></div>

            <motion.h1
              variants={itemVariants}
              style={{
                fontSize: 28,
                fontWeight: 'bold',
                color: '#3E2C2C',
                marginBottom: 8,
                textAlign: 'center'
              }}
            >
              Completa tu compra
            </motion.h1>

            <motion.div
              variants={itemVariants}
              style={{
                color: '#3E2C2C',
                fontWeight: 500,
                marginBottom: 24,
                textAlign: 'center',
                fontSize: 15
              }}
            >
              Webador Pro por tintadeluna.com
            </motion.div>

            {/* Barra de pasos */}
            <motion.div
              variants={itemVariants}
              style={{
                display: 'flex',
                gap: 0,
                marginBottom: 32,
                borderRadius: 8,
                overflow: 'hidden',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
              }}
            >
              {[1, 2].map(n => (
                <div key={n} style={{
                  flex: 1,
                  background: step === n ? '#8B5E3C' : n < step ? '#388e3c' : '#f5f5f5',
                  color: step === n || n < step ? '#fff' : '#3E2C2C',
                  fontWeight: 600,
                  padding: '12px 0',
                  textAlign: 'center',
                  fontSize: 15,
                  position: 'relative',
                  transition: 'all 0.3s ease'
                }}>
                  {n === 1 && 'Detalles'}
                  {n === 2 && 'Pago'}
                  {step === n && (
                    <motion.div
                      layoutId="stepIndicator"
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: 3,
                        background: '#fff',
                        opacity: 0.8
                      }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    />
                  )}
                </div>
              ))}
            </motion.div>

            {/* Paso 1: Detalles */}
            {step === 1 && (
              <motion.form
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                onSubmit={e => { e.preventDefault(); handleNext(); }}
              >
                <motion.div
                  variants={itemVariants}
                  style={{
                    display: 'flex',
                    gap: 24,
                    marginBottom: 18,
                    justifyContent: 'center'
                  }}
                >
                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    color: '#3E2C2C',
                    fontWeight: 500,
                    cursor: 'pointer'
                  }}>
                    <input
                      type="radio"
                      name="tipo"
                      value="empresa"
                      checked={form.tipo === 'empresa'}
                      onChange={handleChange}
                      style={{ cursor: 'pointer' }}
                    />
                    Empresa
                  </label>
                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    color: '#3E2C2C',
                    fontWeight: 500,
                    cursor: 'pointer'
                  }}>
                    <input
                      type="radio"
                      name="tipo"
                      value="particular"
                      checked={form.tipo === 'particular'}
                      onChange={handleChange}
                      style={{ cursor: 'pointer' }}
                    />
                    Particular
                  </label>
                </motion.div>

                {form.tipo === 'particular' ? (
                  <>
                    <motion.div
                      variants={itemVariants}
                      style={{
                        display: 'flex',
                        gap: 12,
                        marginBottom: 12
                      }}
                    >
                      <div style={{ flex: 1 }}>
                        <input
                          name="nombre"
                          placeholder="Nombre"
                          value={form.nombre}
                          onChange={handleChange}
                          style={{
                            width: '100%',
                            padding: 12,
                            border: '1px solid #ddd',
                            borderRadius: 6,
                            fontSize: 16,
                            transition: 'all 0.2s'
                          }}
                        />
                      </div>
                      <div style={{ flex: 1 }}>
                        <input
                          name="apellido"
                          placeholder="Apellido"
                          value={form.apellido}
                          onChange={handleChange}
                          style={{
                            width: '100%',
                            padding: 12,
                            border: '1px solid #ddd',
                            borderRadius: 6,
                            fontSize: 16,
                            transition: 'all 0.2s'
                          }}
                        />
                      </div>
                    </motion.div>
                  </>
                ) : (
                  <>
                    <motion.div
                      variants={itemVariants}
                      style={{ marginBottom: 12 }}
                    >
                      <input
                        name="razonSocial"
                        placeholder="Razón Social"
                        value={form.razonSocial}
                        onChange={handleChange}
                        style={{
                          width: '100%',
                          padding: 12,
                          border: '1px solid #ddd',
                          borderRadius: 6,
                          fontSize: 16,
                          transition: 'all 0.2s'
                        }}
                      />
                    </motion.div>

                    <motion.div
                      variants={itemVariants}
                      style={{
                        display: 'flex',
                        gap: 12,
                        marginBottom: 12
                      }}
                    >
                      <div style={{ flex: 1 }}>
                        <input
                          name="rfc"
                          placeholder="RFC"
                          value={form.rfc}
                          onChange={handleChange}
                          style={{
                            width: '100%',
                            padding: 12,
                            border: '1px solid #ddd',
                            borderRadius: 6,
                            fontSize: 16,
                            transition: 'all 0.2s'
                          }}
                        />
                      </div>
                      <div style={{ flex: 1 }}>
                        <input
                          name="puesto"
                          placeholder="Puesto"
                          value={form.puesto}
                          onChange={handleChange}
                          style={{
                            width: '100%',
                            padding: 12,
                            border: '1px solid #ddd',
                            borderRadius: 6,
                            fontSize: 16,
                            transition: 'all 0.2s'
                          }}
                        />
                      </div>
                    </motion.div>
                  </>
                )}

                <motion.div
                  variants={itemVariants}
                  style={{ marginBottom: 12 }}
                >
                  <input
                    name="direccion"
                    placeholder="Dirección"
                    value={form.direccion}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: 12,
                      border: '1px solid #ddd',
                      borderRadius: 6,
                      fontSize: 16,
                      transition: 'all 0.2s'
                    }}
                  />
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  style={{
                    display: 'flex',
                    gap: 12,
                    marginBottom: 12
                  }}
                >
                  <div style={{ flex: 2 }}>
                    <input
                      name="localidad"
                      placeholder="Localidad"
                      value={form.localidad}
                      onChange={handleChange}
                      style={{
                        width: '100%',
                        padding: 12,
                        border: '1px solid #ddd',
                        borderRadius: 6,
                        fontSize: 16,
                        transition: 'all 0.2s'
                      }}
                    />
                  </div>
                  <div style={{ flex: 1 }}>
                    <input
                      name="cp"
                      placeholder="Código postal"
                      value={form.cp}
                      onChange={handleChange}
                      style={{
                        width: '100%',
                        padding: 12,
                        border: '1px solid #ddd',
                        borderRadius: 6,
                        fontSize: 16,
                        transition: 'all 0.2s'
                      }}
                    />
                  </div>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <input
                    name="pais"
                    value={form.pais}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: 12,
                      border: '1px solid #ddd',
                      borderRadius: 6,
                      fontSize: 16,
                      marginBottom: 24,
                      appearance: 'none',
                      backgroundImage: 'url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%238B5E3C%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E")',
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'right 12px top 50%',
                      backgroundSize: '12px auto',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                    }}
                    list="paises"
                  />
                  <datalist id="paises">
                    <option value="México" />
                    <option value="Estados Unidos" />
                    <option value="Canadá" />
                  </datalist>
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginTop: 24,
                    gap: 16
                  }}
                >
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                  onClick={() => navigate('/user')}
                    style={{
                      background: 'transparent',
                      color: '#d32f2f',
                      border: '1px solid #d32f2f',
                      borderRadius: 6,
                      fontWeight: 500,
                      fontSize: 16,
                      padding: '12px 24px',
                      cursor: 'pointer',
                      flex: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 8
                    }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                    Cancelar
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    style={{
                      background: '#8B5E3C',
                      color: '#fff',
                      padding: '12px 24px',
                      borderRadius: 6,
                      fontWeight: 500,
                      fontSize: 16,
                      border: 'none',
                      cursor: 'pointer',
                      flex: 1
                    }}
                  >
                    Siguiente paso
                  </motion.button>
                </motion.div>
              </motion.form>
            )}

            {/* Paso 2: Pago */}
            {step === 2 && (
              <motion.form
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                onSubmit={e => { e.preventDefault(); handleNext(); }}
              >
                <motion.div
                  variants={cardHoverVariants}
                  whileHover="hover"
                  style={{
                    background: '#fff',
                    borderRadius: 10,
                    padding: 24,
                    marginBottom: 18,
                    border: '1px solid #eee',
                    position: 'relative'
                  }}
                >
                  <div style={{
                    color: '#3E2C2C',
                    fontWeight: 500,
                    marginBottom: 12,
                    fontSize: 18
                  }}>
                    Pago con tarjeta
                  </div>

                  <div style={{ marginBottom: 12 }}>
                    <input
                      name="tarjeta"
                      placeholder="Número de tarjeta"
                      value={form.tarjeta}
                      onChange={handleChange}
                      style={{
                        width: '100%',
                        padding: 12,
                        border: '1px solid #ddd',
                        borderRadius: 6,
                        fontSize: 16,
                        transition: 'all 0.2s'
                      }}
                    />
                  </div>

                  <div style={{ marginBottom: 12 }}>
                    <input
                      name="nombreTarjeta"
                      placeholder="Nombre como aparece en la tarjeta"
                      value={form.nombreTarjeta}
                      onChange={handleChange}
                      style={{
                        width: '100%',
                        padding: 12,
                        border: '1px solid #ddd',
                        borderRadius: 6,
                        fontSize: 16,
                        transition: 'all 0.2s'
                      }}
                    />
                  </div>

                  <div style={{
                    display: 'flex',
                    gap: 12,
                    marginBottom: 12
                  }}>
                    <div style={{ flex: 1 }}>
                      <input
                        name="expiracion"
                        placeholder="MM/AA"
                        value={form.expiracion}
                        onChange={handleChange}
                        style={{
                          width: '100%',
                          padding: 12,
                          border: '1px solid #ddd',
                          borderRadius: 6,
                          fontSize: 16,
                          transition: 'all 0.2s'
                        }}
                      />
                    </div>
                    <div style={{ flex: 1 }}>
                      <input
                        name="cvc"
                        placeholder="CVC (3 dígitos)"
                        value={form.cvc}
                        onChange={handleChange}
                        style={{
                          width: '100%',
                          padding: 12,
                          border: '1px solid #ddd',
                          borderRadius: 6,
                          fontSize: 16,
                          transition: 'all 0.2s'
                        }}
                      />
                    </div>
                  </div>

                  <div style={{ marginBottom: '16px' }}>
                    <p style={{ color: '#666', fontSize: '13px', marginBottom: '8px' }}>
                      Todos los campos son obligatorios
                    </p>

                    <div style={{
                      display: 'flex',
                      gap: '12px',
                      alignItems: 'center',
                      marginBottom: '12px'
                    }}>
                      {/* Visa */}
                      <img
                        src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png"
                        alt="Visa"
                        style={{
                          width: '60px',
                          height: 'auto',
                          maxHeight: '40px',
                          objectFit: 'contain'
                        }}
                        onError={(e) => e.target.style.display = 'none'}
                      />

                      {/* Mastercard */}
                      <img
                        src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png"
                        alt="Mastercard"
                        style={{
                          width: '60px',
                          height: 'auto',
                          maxHeight: '40px',
                          objectFit: 'contain'
                        }}
                        onError={(e) => e.target.style.display = 'none'}
                      />

                      {/* American Express */}
                      <img
                        src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/American_Express_logo.svg/1200px-American_Express_logo.svg.png"
                        alt="American Express"
                        style={{
                          width: '60px',
                          height: 'auto',
                          maxHeight: '40px',
                          objectFit: 'contain'
                        }}
                        onError={(e) => e.target.style.display = 'none'}
                      />

                      {/* Discover */}
                      <img
                        src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Discover_Card_logo.svg/1200px-Discover_Card_logo.svg.png"
                        alt="Discover"
                        style={{
                          width: '60px',
                          height: 'auto',
                          maxHeight: '40px',
                          objectFit: 'contain'
                        }}
                        onError={(e) => e.target.style.display = 'none'}
                      />
                    </div>
                  </div>

                  
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  whileHover="hover"
                  style={{
                    background: '#fff',
                    borderRadius: 10,
                    padding: 18,
                    marginBottom: 18,
                    border: '1px solid #eee',
                    position: 'relative'
                  }}
                >
                  <div style={{
                    color: '#3E2C2C',
                    fontWeight: 500,
                    marginBottom: 8,
                    fontSize: 18
                  }}>
                    Resumen
                  </div>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 6,
                    fontSize: 14
                  }}>
                    <span>Plan Pro (MXN 125.00 × 12 meses)</span>
                    <span>MXN 1,500.00</span>
                  </div>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 6,
                    fontSize: 14
                  }}>
                    <span>Descuento (6 meses gratis)</span>
                    <span style={{ color: '#388e3c' }}>- MXN 750.00</span>
                  </div>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 6,
                    fontSize: 14
                  }}>
                    <span>tintadeluna.com gratis 1 año</span>
                    <span style={{ color: '#388e3c' }}>MXN 0.00</span>
                  </div>
                  <div style={{
                    borderTop: '1px solid #eee',
                    margin: '10px 0'
                  }}></div>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontWeight: 600,
                    fontSize: 18
                  }}>
                    <span>Total</span>
                    <span>MXN 750.00</span>
                  </div>
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginTop: 24,
                    gap: 16
                  }}
                >
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={handleBack}
                    style={{
                      background: '#fff',
                      color: '#8B5E3C',
                      border: '1px solid #8B5E3C',
                      borderRadius: 6,
                      fontWeight: 500,
                      fontSize: 16,
                      padding: '12px 24px',
                      cursor: 'pointer',
                      flex: 1
                    }}
                  >
                    Atrás
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={handleCancel}
                    style={{
                      background: 'transparent',
                      color: '#d32f2f',
                      border: '1px solid #d32f2f',
                      borderRadius: 6,
                      fontWeight: 500,
                      fontSize: 16,
                      padding: '12px 24px',
                      cursor: 'pointer',
                      flex: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 8
                    }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                    Cancelar
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  type="submit"
                  style={{
                    background: '#8B5E3C',
                    color: '#fff',
                    padding: '12px 24px',
                    borderRadius: 6,
                    fontWeight: 500,
                    fontSize: 16,
                    border: 'none',
                    cursor: 'pointer',
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8
                  }}
                >
                  Pagar
                </motion.button>
                </motion.div>
              </motion.form>
            )}
          </motion.div>

          {/* Aviso de privacidad y formalización - ahora al lado del formulario */}
          <motion.div
            variants={itemVariants}
            style={{
              background: '#fff',
              borderRadius: 16,
              padding: 24,
              boxShadow: '0 10px 30px -10px rgba(0,0,0,0.08)',
              width: 300,
              position: 'sticky',
              top: 20
            }}
          >
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              marginBottom: 12
            }}>
              <div style={{
                background: '#7b6eea',
                width: 40,
                height: 40,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: 20
              }}>
                🔒
              </div>
              <span style={{ color: '#3E2C2C', fontWeight: 500, fontSize: 18 }}>Aviso de privacidad</span>
            </div>
            <div style={{
              color: '#3E2C2C',
              fontSize: 15,
              marginBottom: 16,
              lineHeight: 1.6
            }}>
              La información que nos proporcionas es totalmente privada y no será compartida ni utilizada con fines de lucro. Solo se usará para brindarte una mejor experiencia en TINTA DE LUNA, CONSULTA NUESTRO <span style={{ color: '#8B5E3C' }}>AVISO DE PRIVACIDAD</span> COMPLETO DESDE NUESTRA PAGINA principal.
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              marginBottom: 12
            }}>
              <div style={{
                background: '#d77b2b',
                width: 40,
                height: 40,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: 20
              }}>
                🏛️
              </div>
              <span style={{ color: '#3E2C2C', fontWeight: 500, fontSize: 18 }}>Política y formalización</span>
            </div>
            <div style={{
              color: '#3E2C2C',
              fontSize: 15,
              lineHeight: 1.6
            }}>
              Somos un negocio formalmente establecido bajo el nombre <b>TINTA DE LUNA</b>, comprometido con la transparencia y el cumplimiento de las políticas legales y comerciales. CONSULTA NUESTRO <span style={{ color: '#8B5E3C' }}>ACUERDO DE TERMINOS Y CONDICIONES </span> COMPLETO DESDE NUESTRA PAGINA principal.
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default PasarelaPagoPage;