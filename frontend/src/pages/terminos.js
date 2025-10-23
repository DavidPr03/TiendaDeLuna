import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import axiosClient from "../api/axiosClient";


const TermsAndConditions = () => {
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
              <span style={{ fontSize: '28px' }}>📄</span>
            </motion.div>
            <div>
              <h1 style={{
                fontSize: '28px',
                fontWeight: 'bold',
                color: '#3E2C2C',
                margin: 0
              }}>
                Términos y Condiciones de Uso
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

          {/* Introducción */}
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
              Bienvenido a Tinta de Luna. Al acceder y utilizar nuestro sitio web o contratar nuestros servicios, usted acepta los siguientes <strong>Términos y Condiciones</strong>. Le recomendamos leerlos detenidamente antes de realizar cualquier compra.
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
              1. Información general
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
            <div style={{
              background: '#f9f5f1',
              padding: '16px',
              borderRadius: '8px',
              borderLeft: '4px solid #8B5E3C'
            }}>
              <p style={{
                fontSize: '16px',
                lineHeight: '1.6',
                color: '#3E2C2C',
                marginBottom: '8px'
              }}>
                <strong>Titular:</strong> Tinta de Luna
              </p>
              <p style={{
                fontSize: '16px',
                lineHeight: '1.6',
                color: '#3E2C2C',
                marginBottom: '8px'
              }}>
                <strong>Correo de contacto:</strong> <a href="mailto:tintadeluna@gmail.com" style={{ color: '#8B5E3C' }}>tintadeluna@gmail.com</a>
              </p>
              <p style={{
                fontSize: '16px',
                lineHeight: '1.6',
                color: '#3E2C2C'
              }}>
                <strong>Ubicación:</strong> Aguascalientes, México
              </p>
            </div>
            <p style={{
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#3E2C2C',
              marginTop: '16px'
            }}>
              Tinta de Luna es una imprenta digital especializada en productos personalizados, artículos de papelería, papelería para eventos y productos promocionales, distribuidos a través de nuestra tienda en línea.
            </p>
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
              2. Uso del sitio web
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
              El uso de nuestro sitio implica que:
            </p>
            <ul style={{
              listStyleType: 'none',
              padding: 0,
              margin: 0
            }}>
              {[
                "Usted declara tener al menos 18 años o estar bajo supervisión de un adulto.",
                "Se compromete a proporcionar información veraz, actual y completa durante el proceso de compra.",
                "No utilizará el sitio para actividades ilegales, fraudulentas o que violen derechos de terceros."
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
              3. Productos y servicios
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
              color: '#3E2C2C',
              marginBottom: '16px'
            }}>
              Todos los productos ofrecidos por Tinta de Luna son personalizados. Las imágenes exhibidas en el sitio son representativas y pueden variar ligeramente en tono, proporción o acabado final.
            </p>
            <p style={{
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#3E2C2C',
              marginBottom: '16px'
            }}>
              Nos reservamos el derecho de:
            </p>
            <ul style={{
              listStyleType: 'none',
              padding: 0,
              margin: '0 0 24px 0'
            }}>
              {[
                "Modificar o descontinuar productos sin previo aviso.",
                "Limitar las cantidades por cliente si se detecta acaparamiento o abuso.",
                "Rechazar pedidos con contenido ofensivo, ilegal o discriminatorio."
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
              4. Pedidos y personalización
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
              El cliente es responsable de proporcionar correctamente la información de personalización (colores, nombres, fechas, textos, etc.). Una vez confirmado el diseño y enviado a producción, <strong>no se aceptan cambios ni cancelaciones</strong>.
            </p>
            <p style={{
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#3E2C2C'
            }}>
              Para garantizar precisión:
            </p>
            <ul style={{
              listStyleType: 'none',
              padding: 0,
              margin: '16px 0'
            }}>
              {[
                "Se enviará una muestra digital (previa o mockup) para aprobación del cliente.",
                "La producción inicia únicamente tras la confirmación del diseño y el pago completo."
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
              5. Precios y pagos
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
              Todos los precios están expresados en pesos mexicanos (MXN) e incluyen IVA.
            </p>
            <p style={{
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#3E2C2C',
              marginBottom: '16px'
            }}>
              Formas de pago aceptadas:
            </p>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: '12px',
              marginBottom: '16px'
            }}>
              {['Transferencia bancaria', 'VISA', 'MasterCard', 'American Express'].map((method, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -3 }}
                  style={{
                    background: '#f9f5f1',
                    padding: '12px',
                    borderRadius: '6px',
                    textAlign: 'center',
                    border: '1px solid #e8d5c5'
                  }}
                >
                  <p style={{
                    fontSize: '14px',
                    fontWeight: '500',
                    color: '#8B5E3C',
                    margin: 0
                  }}>
                    {method}
                  </p>
                </motion.div>
              ))}
            </div>
            <p style={{
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#3E2C2C',
              padding: '16px',
              background: '#fff3e0',
              borderRadius: '8px',
              borderLeft: '4px solid #8B5E3C'
            }}>
              El pago completo es requerido antes de iniciar cualquier producción o envío. <strong>Tinta de Luna no almacena ni procesa directamente datos bancarios o de tarjetas de crédito.</strong>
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
              6. Tiempos de producción y entrega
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
            <ul style={{
              listStyleType: 'none',
              padding: 0,
              margin: '0 0 24px 0'
            }}>
              {[
                "El tiempo de producción estándar es de 3 a 5 días hábiles una vez aprobado el diseño.",
                "Los envíos se realizan a través de paqueterías externas (FedEx, Estafeta, Redpack u otras).",
                "El tiempo de entrega dependerá del destino y proveedor de mensajería.",
                "Tinta de Luna no se hace responsable por retrasos atribuibles a la paquetería o situaciones de fuerza mayor."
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
              7. Cambios, devoluciones y cancelaciones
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
              color: '#3E2C2C',
              marginBottom: '16px'
            }}>
              <strong>No se aceptan devoluciones ni cancelaciones</strong> en productos personalizados, salvo en los siguientes casos:
            </p>
            <ul style={{
              listStyleType: 'none',
              padding: 0,
              margin: '0 0 24px 0'
            }}>
              {[
                "El producto entregado no coincide con el diseño aprobado.",
                "El artículo presenta defectos de fabricación o impresión evidentes."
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
              color: '#3E2C2C'
            }}>
              Para solicitar un cambio por estos motivos:
            </p>
            <ul style={{
              listStyleType: 'none',
              padding: 0,
              margin: '16px 0'
            }}>
              {[
                "El cliente deberá enviar evidencia fotográfica en un plazo máximo de 48 horas tras la recepción del pedido.",
                "Tinta de Luna evaluará la situación y, de proceder, repondrá el producto sin costo adicional."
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
              8. Propiedad intelectual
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
              color: '#3E2C2C',
              marginBottom: '16px'
            }}>
              Todos los diseños, logotipos, textos, fotografías y materiales publicados en el sitio son propiedad de Tinta de Luna o de sus respectivos autores. <strong>Está prohibida su reproducción total o parcial sin autorización escrita.</strong>
            </p>
            <p style={{
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#3E2C2C'
            }}>
              El cliente declara que cualquier diseño o material que proporcione para impresión no infringe derechos de autor ni propiedad intelectual de terceros.
            </p>
          </motion.section>

          {/* Sección 9 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1.0 }}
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
              9. Privacidad y datos personales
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
                transition={{ duration: 0.6, delay: 1.1 }}
              />
            </h2>
            <p style={{
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#3E2C2C'
            }}>
              El uso del sitio y servicios está sujeto al <strong>Aviso de Privacidad</strong> disponible en nuestra web. Al utilizar nuestros servicios, usted autoriza el tratamiento de sus datos conforme a dicha política.
            </p>
          </motion.section>

          {/* Sección 10 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1.1 }}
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
              10. Limitación de responsabilidad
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
                transition={{ duration: 0.6, delay: 1.2 }}
              />
            </h2>
            <p style={{
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#3E2C2C',
              marginBottom: '16px'
            }}>
              Tinta de Luna no será responsable por:
            </p>
            <ul style={{
              listStyleType: 'none',
              padding: 0,
              margin: '0 0 24px 0'
            }}>
              {[
                "Daños derivados del mal uso de los productos por parte del cliente.",
                "Problemas derivados de errores de personalización proporcionados por el usuario.",
                "Retrasos en la entrega por causas externas (clima, paquetería, huelgas, etc.)."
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

          {/* Sección 11 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1.2 }}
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
              11. Legislación aplicable y jurisdicción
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
                transition={{ duration: 0.6, delay: 1.3 }}
              />
            </h2>
            <p style={{
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#3E2C2C'
            }}>
              Este contrato se rige por las leyes aplicables en los Estados Unidos Mexicanos. Para la resolución de cualquier conflicto, las partes se someten a los tribunales competentes de Aguascalientes, renunciando a cualquier otro fuero que pudiera corresponderles.
            </p>
          </motion.section>

          {/* Sección 12 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1.3 }}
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
              12. Modificaciones a los términos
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
                transition={{ duration: 0.6, delay: 1.4 }}
              />
            </h2>
            <p style={{
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#3E2C2C'
            }}>
              Tinta de Luna se reserva el derecho de modificar estos Términos y Condiciones en cualquier momento. Las modificaciones se publicarán en nuestro sitio web y entrarán en vigor de forma inmediata.
            </p>
          </motion.section>

          {/* Sección de contacto */}
          <motion.section
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.4 }}
            style={{
              background: '#f9f5f1',
              padding: '24px',
              borderRadius: '8px',
              textAlign: 'center',
              marginTop: '40px'
            }}
          >
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              style={{ marginBottom: '16px' }}
            >
              <span style={{ fontSize: '32px' }}>📬</span>
            </motion.div>
            <h3 style={{
              fontSize: '20px',
              fontWeight: 'bold',
              color: '#8B5E3C',
              marginBottom: '12px'
            }}>
              Contacto
            </h3>
            <p style={{
              fontSize: '16px',
              lineHeight: '1.6',
              color: '#3E2C2C',
              marginBottom: '16px'
            }}>
              Para dudas o reclamaciones, puedes escribirnos a:
            </p>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              marginBottom: '16px'
            }}>
              <a href="mailto:tintadeluna@gmail.com" style={{
                fontSize: '16px',
                color: '#8B5E3C',
                textDecoration: 'underline',
                fontWeight: '500'
              }}>
                Correo electrónico: tintadeluna@gmail.com
              </a>
              <p style={{
                fontSize: '16px',
                color: '#3E2C2C',
                fontWeight: '500'
              }}>
                WhatsApp: 1234567890
              </p>
            </div>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 1.5 }}
              style={{
                height: '1px',
                background: 'linear-gradient(90deg, transparent, #8B5E3C, transparent)',
                margin: '24px 0'
              }}
            />
            <Link to="/" style={{ textDecoration: 'none' }}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  background: '#8B5E3C',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  padding: '12px 24px',
                  fontSize: '16px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  marginTop: '8px'
                }}
              >
                Volver al inicio
              </motion.button>
            </Link>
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
                { label: 'Aviso de privacidad', to: '/avisoPrivacidad' },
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

export default TermsAndConditions;