import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import axiosClient from "../api/axiosClient";


const AvisoDePrivacidad = () => {
  return (
    <div style={{
      background: '#f9f5f1',
      minHeight: '100vh',
      position: 'relative',
      overflowX: 'hidden'
    }}>
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          background: '#f9f5f1',
          position: 'sticky',
          top: 0,
          zIndex: 100,
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
        }}
      >
        <div style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '16px'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <Link to="/" style={{ textDecoration: 'none' }}>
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
                <motion.h1
                  style={{
                    fontSize: 28,
                    fontWeight: 'bold',
                    color: '#3E2C2C',
                    textShadow: '1px 1px 2px rgba(0,0,0,0.05)',
                    cursor: 'pointer'
                  }}
                >
                  TINTA DE LUNA
                </motion.h1>
              </motion.div>
            </Link>
          </div>
        </div>
      </motion.header>

      {/* Contenido principal */}
      <main style={{ maxWidth: 1000, margin: '0 auto', padding: '40px 16px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            background: 'white',
            padding: '40px',
            borderRadius: '12px',
            boxShadow: '0 10px 30px -10px rgba(139, 94, 60, 0.1)'
          }}
        >
          {/* Título */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '24px'
            }}
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <span style={{ fontSize: '28px' }}>🛡️</span>
            </motion.div>
            <div>
              <h1 style={{
                fontSize: '28px',
                fontWeight: 'bold',
                color: '#3E2C2C',
                margin: 0
              }}>
                Aviso de Privacidad/Seguridad Integral
              </h1>
              <p style={{
                fontSize: '16px',
                color: '#8B5E3C',
                margin: '4px 0 0 0',
                fontWeight: '500'
              }}>
                Tinta de Luna · Última actualización: 29 de julio de 2025
              </p>
            </div>
          </motion.div>

          {/* Responsable */}
          <motion.section
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            style={{ marginBottom: '32px' }}
          >
            <p style={{
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#3E2C2C'
            }}>
              <strong>Responsable del tratamiento de los datos personales:</strong><br />
              Tinta de Luna, con domicilio en Aguascalientes, México, y correo
              electrónico de contacto: <a href="mailto:tintadeluna@gmail.com" style={{ color: '#8B5E3C' }}>tintadeluna@gmail.com</a>, es responsable del uso
              y protección de sus datos personales.
            </p>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              style={{
                height: '1px',
                background: 'linear-gradient(90deg, #8B5E3C, transparent)',
                marginTop: '24px'
              }}
            />
          </motion.section>

          {/* Sección 1 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            style={{ marginBottom: '32px' }}
          >
            <h2 style={{
              fontSize: '22px',
              fontWeight: 'bold',
              color: '#8B5E3C',
              marginBottom: '16px',
              position: 'relative',
              display: 'inline-block'
            }}>
              1. Datos personales que recabamos
              <motion.div
                style={{
                  position: 'absolute',
                  bottom: '-4px',
                  left: 0,
                  width: '100%',
                  height: '2px',
                  background: '#8B5E3C',
                  borderRadius: '2px'
                }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              />
            </h2>
            <p style={{
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#3E2C2C',
              marginBottom: '16px'
            }}>
              Podremos recopilar las siguientes categorías de datos personales cuando
              usted utiliza nuestros servicios:
            </p>
            <ul style={{
              listStyleType: 'none',
              padding: 0,
              margin: 0
            }}>
              {[
                "Datos de identificación: nombre, apellidos, número telefónico, dirección de envío, correo electrónico.",
                "Datos fiscales: RFC (en caso de requerir factura).",
                "Datos de pago: únicamente se usan plataformas intermediarias (VISA, Mastercard, American express), por lo que Tinta de Luna no almacena datos bancarios ni de tarjetas directamente.",
                "Preferencias de diseño o personalización de productos."
              ].map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    marginBottom: '12px',
                    fontSize: '16px',
                    color: '#3E2C2C'
                  }}
                >
                  <span style={{
                    display: 'inline-block',
                    width: '24px',
                    height: '24px',
                    background: '#f5e6d8',
                    color: '#8B5E3C',
                    borderRadius: '50%',
                    textAlign: 'center',
                    lineHeight: '24px',
                    marginRight: '12px',
                    flexShrink: 0
                  }}>
                    {index + 1}
                  </span>
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.section>

          {/* Sección 2 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            style={{ marginBottom: '32px' }}
          >
            <h2 style={{
              fontSize: '22px',
              fontWeight: 'bold',
              color: '#8B5E3C',
              marginBottom: '16px',
              position: 'relative',
              display: 'inline-block'
            }}>
              2. Finalidades del tratamiento
              <motion.div
                style={{
                  position: 'absolute',
                  bottom: '-4px',
                  left: 0,
                  width: '100%',
                  height: '2px',
                  background: '#8B5E3C',
                  borderRadius: '2px'
                }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              />
            </h2>
            <p style={{
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#3E2C2C',
              marginBottom: '16px'
            }}>
              Sus datos personales serán utilizados para las siguientes finalidades primarias:
            </p>
            <ul style={{
              listStyleType: 'none',
              padding: 0,
              margin: '0 0 24px 0'
            }}>
              {[
                "Procesar y dar seguimiento a sus pedidos realizados en nuestra tienda en línea.",
                "Enviar notificaciones sobre el estado del pedido (producción, envío, entrega).",
                "Emitir facturas electrónicas en caso de ser requeridas.",
                "Brindar atención al cliente vía correo o WhatsApp.",
                "Mejorar la experiencia de usuario a través de herramientas de análisis."
              ].map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    marginBottom: '8px',
                    fontSize: '16px',
                    color: '#3E2C2C'
                  }}
                >
                  <span style={{
                    display: 'inline-block',
                    width: '20px',
                    height: '20px',
                    marginRight: '12px',
                    flexShrink: 0,
                    color: '#8B5E3C'
                  }}>
                    •
                  </span>
                  {item}
                </motion.li>
              ))}
            </ul>
            <p style={{
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#3E2C2C',
              marginBottom: '16px'
            }}>
              <strong>Finalidades secundarias (opcionalmente, con su consentimiento):</strong>
            </p>
            <ul style={{
              listStyleType: 'none',
              padding: 0,
              margin: '0 0 24px 0'
            }}>
              {[
                "Envío de promociones y campañas de marketing personalizadas.",
                "Participación en encuestas de satisfacción.",
                "Notificaciones sobre nuevos productos, servicios o cambios en términos."
              ].map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    marginBottom: '8px',
                    fontSize: '16px',
                    color: '#3E2C2C'
                  }}
                >
                  <span style={{
                    display: 'inline-block',
                    width: '20px',
                    height: '20px',
                    marginRight: '12px',
                    flexShrink: 0,
                    color: '#8B5E3C'
                  }}>
                    •
                  </span>
                  {item}
                </motion.li>
              ))}
            </ul>
            <p style={{
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#3E2C2C',
              padding: '16px',
              background: '#fff3e0',
              borderRadius: '8px',
              borderLeft: '4px solid #8B5E3C'
            }}>
              Si usted no desea que sus datos sean utilizados para finalidades secundarias, puede notificarlo enviando un correo a <a href="mailto:tintadeluna@gmail.com" style={{ color: '#8B5E3C', fontWeight: '500' }}>tintadeluna@gmail.com</a> con el asunto "No marketing".
            </p>
          </motion.section>

          {/* Sección 3 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            style={{ marginBottom: '32px' }}
          >
            <h2 style={{
              fontSize: '22px',
              fontWeight: 'bold',
              color: '#8B5E3C',
              marginBottom: '16px',
              position: 'relative',
              display: 'inline-block'
            }}>
              3. Transferencia de datos personales
              <motion.div
                style={{
                  position: 'absolute',
                  bottom: '-4px',
                  left: 0,
                  width: '100%',
                  height: '2px',
                  background: '#8B5E3C',
                  borderRadius: '2px'
                }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
              />
            </h2>
            <p style={{
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#3E2C2C'
            }}>
              Tinta de Luna <strong>no vende, alquila ni comparte sus datos personales con terceros</strong>, salvo en los siguientes casos:
            </p>
            <ul style={{
              listStyleType: 'none',
              padding: 0,
              margin: '16px 0'
            }}>
              {[
                "Autoridades fiscales (SAT) en caso de emisión de facturas.",
                "Proveedores de servicios digitales (plataformas de pago, hosting, mensajería), siempre bajo acuerdos que garantizan la protección de datos conforme a la ley."
              ].map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    marginBottom: '8px',
                    fontSize: '16px',
                    color: '#3E2C2C'
                  }}
                >
                  <span style={{
                    display: 'inline-block',
                    width: '20px',
                    height: '20px',
                    marginRight: '12px',
                    flexShrink: 0,
                    color: '#8B5E3C'
                  }}>
                    •
                  </span>
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.section>

          {/* Sección 4 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            style={{ marginBottom: '32px' }}
          >
            <h2 style={{
              fontSize: '22px',
              fontWeight: 'bold',
              color: '#8B5E3C',
              marginBottom: '16px',
              position: 'relative',
              display: 'inline-block'
            }}>
              4. Medidas de seguridad
              <motion.div
                style={{
                  position: 'absolute',
                  bottom: '-4px',
                  left: 0,
                  width: '100%',
                  height: '2px',
                  background: '#8B5E3C',
                  borderRadius: '2px'
                }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6 }}
              />
            </h2>
            <p style={{
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#3E2C2C',
              marginBottom: '16px'
            }}>
              Adoptamos medidas técnicas, administrativas y físicas para proteger sus datos personales contra daño, pérdida, alteración, destrucción o el uso, acceso o tratamiento no autorizado.
            </p>
            <p style={{
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#3E2C2C',
              marginBottom: '16px'
            }}>
              Entre ellas se encuentran:
            </p>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '16px',
              marginBottom: '24px'
            }}>
              {[
                { icon: '🔒', title: 'Encriptación SSL', description: 'Para transacciones digitales seguras.' },
                { icon: '🖥️', title: 'Hosting seguro', description: 'Con respaldo y firewall de protección.' },
                { icon: '👤', title: 'Acceso restringido', description: 'A la información sensible.' }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                  whileHover={{ y: -5 }}
                  style={{
                    background: '#f9f5f1',
                    padding: '20px',
                    borderRadius: '8px',
                    border: '1px solid #e8d5c5',
                    textAlign: 'center'
                  }}
                >
                  <div style={{
                    fontSize: '32px',
                    marginBottom: '12px'
                  }}>
                    {item.icon}
                  </div>
                  <h3 style={{
                    fontSize: '18px',
                    fontWeight: 'bold',
                    color: '#8B5E3C',
                    margin: '0 0 8px 0'
                  }}>
                    {item.title}
                  </h3>
                  <p style={{
                    fontSize: '14px',
                    color: '#3E2C2C',
                    margin: 0
                  }}>
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Sección 5 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            style={{ marginBottom: '32px' }}
          >
            <h2 style={{
              fontSize: '22px',
              fontWeight: 'bold',
              color: '#8B5E3C',
              marginBottom: '16px',
              position: 'relative',
              display: 'inline-block'
            }}>
              5. Derechos ARCO
              <motion.div
                style={{
                  position: 'absolute',
                  bottom: '-4px',
                  left: 0,
                  width: '100%',
                  height: '2px',
                  background: '#8B5E3C',
                  borderRadius: '2px'
                }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.7 }}
              />
            </h2>
            <p style={{
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#3E2C2C',
              marginBottom: '16px'
            }}>
              Usted tiene derecho de <strong>Acceder</strong>, <strong>Rectificar</strong>, <strong>Cancelar</strong> u <strong>Oponerse</strong> al tratamiento de sus datos personales (derechos ARCO), así como revocar el consentimiento otorgado para su uso.
            </p>
            <p style={{
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#3E2C2C',
              marginBottom: '16px'
            }}>
              Para ello, debe enviar una solicitud al correo <a href="mailto:tintadeluna@gmail.com" style={{ color: '#8B5E3C', fontWeight: '500' }}>tintadeluna@gmail.com</a>, incluyendo:
            </p>
            <ul style={{
              listStyleType: 'none',
              padding: 0,
              margin: '0 0 24px 0'
            }}>
              {[
                "Nombre completo.",
                "Descripción clara del derecho que desea ejercer.",
                "Copia de una identificación oficial (escaneada).",
                "En su caso, documentación que sustente la solicitud."
              ].map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    marginBottom: '8px',
                    fontSize: '16px',
                    color: '#3E2C2C'
                  }}
                >
                  <span style={{
                    display: 'inline-block',
                    width: '24px',
                    height: '24px',
                    background: '#f5e6d8',
                    color: '#8B5E3C',
                    borderRadius: '4px',
                    textAlign: 'center',
                    lineHeight: '24px',
                    marginRight: '12px',
                    flexShrink: 0,
                    fontSize: '14px'
                  }}>
                    {index + 1}
                  </span>
                  {item}
                </motion.li>
              ))}
            </ul>
            <p style={{
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#3E2C2C',
              fontStyle: 'italic'
            }}>
              Plazo de respuesta: máximo 20 días hábiles.
            </p>
          </motion.section>

          {/* Sección 6 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7 }}
            style={{ marginBottom: '32px' }}
          >
            <h2 style={{
              fontSize: '22px',
              fontWeight: 'bold',
              color: '#8B5E3C',
              marginBottom: '16px',
              position: 'relative',
              display: 'inline-block'
            }}>
              6. Uso de cookies y tecnologías de seguimiento
              <motion.div
                style={{
                  position: 'absolute',
                  bottom: '-4px',
                  left: 0,
                  width: '100%',
                  height: '2px',
                  background: '#8B5E3C',
                  borderRadius: '2px'
                }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.8 }}
              />
            </h2>
            <p style={{
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#3E2C2C',
              marginBottom: '16px'
            }}>
              En nuestro sitio web utilizamos cookies y tecnologías similares para mejorar la experiencia del usuario. Estas permiten:
            </p>
            <ul style={{
              listStyleType: 'none',
              padding: 0,
              margin: '0 0 24px 0'
            }}>
              {[
                "Recordar preferencias de navegación.",
                "Analizar comportamiento de compra.",
                "Medir efectividad de nuestras campañas."
              ].map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    marginBottom: '8px',
                    fontSize: '16px',
                    color: '#3E2C2C'
                  }}
                >
                  <span style={{
                    display: 'inline-block',
                    width: '20px',
                    height: '20px',
                    marginRight: '12px',
                    flexShrink: 0,
                    color: '#8B5E3C'
                  }}>
                    •
                  </span>
                  {item}
                </motion.li>
              ))}
            </ul>
            <p style={{
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#3E2C2C'
            }}>
              Puede deshabilitar el uso de cookies desde la configuración de su navegador, sin embargo, algunas funciones del sitio podrían verse afectadas.
            </p>
          </motion.section>

          {/* Sección 7 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            style={{ marginBottom: '32px' }}
          >
            <h2 style={{
              fontSize: '22px',
              fontWeight: 'bold',
              color: '#8B5E3C',
              marginBottom: '16px',
              position: 'relative',
              display: 'inline-block'
            }}>
              7. Cambios al aviso de privacidad
              <motion.div
                style={{
                  position: 'absolute',
                  bottom: '-4px',
                  left: 0,
                  width: '100%',
                  height: '2px',
                  background: '#8B5E3C',
                  borderRadius: '2px'
                }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.9 }}
              />
            </h2>
            <p style={{
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#3E2C2C'
            }}>
              Tinta de Luna se reserva el derecho de modificar este aviso en cualquier momento. Cualquier cambio será publicado en nuestro sitio web y, en su caso, se le notificará por los medios de contacto registrados.
            </p>
          </motion.section>

          {/* Sección 8 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.9 }}
            style={{ marginBottom: '32px' }}
          >
            <h2 style={{
              fontSize: '22px',
              fontWeight: 'bold',
              color: '#8B5E3C',
              marginBottom: '16px',
              position: 'relative',
              display: 'inline-block'
            }}>
              8. Aceptación del aviso
              <motion.div
                style={{
                  position: 'absolute',
                  bottom: '-4px',
                  left: 0,
                  width: '100%',
                  height: '2px',
                  background: '#8B5E3C',
                  borderRadius: '2px'
                }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 1.0 }}
              />
            </h2>
            <p style={{
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#3E2C2C'
            }}>
              Al utilizar nuestra plataforma, usted reconoce haber leído y aceptado los términos del presente Aviso de Privacidad.
            </p>
          </motion.section>

          {/* Contacto */}
          <motion.section
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.0 }}
            style={{
              background: '#fff3e0',
              padding: '24px',
              borderRadius: '8px',
              textAlign: 'center',
              marginTop: '40px'
            }}
          >
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              marginBottom: '16px'
            }}>
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                <span style={{ fontSize: '28px' }}>📬</span>
              </motion.div>
              <h3 style={{
                fontSize: '20px',
                fontWeight: 'bold',
                color: '#3E2C2C',
                margin: 0
              }}>
                Contacto
              </h3>
            </div>
            <p style={{
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#3E2C2C',
              marginBottom: '16px'
            }}>
              Para cualquier duda relacionada con el uso de sus datos personales, puede contactarnos en:
            </p>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              alignItems: 'center'
            }}>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="mailto:tintadeluna@gmail.com"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: '#8B5E3C',
                  textDecoration: 'none',
                  fontWeight: '500'
                }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8B5E3C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                tintadeluna@gmail.com
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://wa.me/521234567890"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: '#8B5E3C',
                  textDecoration: 'none',
                  fontWeight: '500'
                }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8B5E3C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                </svg>
                WhatsApp: 1234567890
              </motion.a>
            </div>
          </motion.section>
        </motion.div>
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

export default AvisoDePrivacidad;