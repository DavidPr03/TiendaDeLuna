import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosClient from "../api/axiosClient";


const productosIniciales = [
  {
    id: '565622485',
    nombre: 'Estampado P',
    descripcion: 'Estampado personalizado en playera blanca',
    precio: 300,
    imagen: 'https://i.imgur.com/0y8Ftya.jpg',
  },
  {
    id: '987465498',
    nombre: 'Estampado G',
    descripcion: 'Estampado personalizado en gorra',
    precio: 200,
    imagen: 'https://i.imgur.com/8Q1Q2Qw.jpg',
  },
  {
    id: '986518646',
    nombre: 'Estampado T',
    descripcion: 'Estampado personalizado en taza',
    precio: 150,
    imagen: 'https://i.imgur.com/1Q9Z1Zm.jpg',
  },
];

const EditorPage = () => {
  const [productos, setProductos] = useState(productosIniciales);
  const [selectedId, setSelectedId] = useState(null);
  const [editData, setEditData] = useState(null);
  const navigate = useNavigate();

  const handleSelect = (id) => {
    setSelectedId(id);
    const prod = productos.find(p => p.id === id);
    setEditData({ ...prod });
  };

  const handleEditChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    setProductos(productos.map(p => p.id === editData.id ? { ...editData, precio: parseInt(editData.precio) } : p));
    setSelectedId(null);
    setEditData(null);
  };

  const handleCerrarSesion = () => navigate('/login');

  return (
    <div style={{ background: '#f9f5f1', minHeight: '100vh', padding: '48px 0', position: 'relative' }}>
      {/* Botón cerrar sesión */}
      <button
        onClick={handleCerrarSesion}
        style={{
          position: 'absolute',
          top: 32,
          right: 60,
          background: '#d32f2f',
          color: '#fff',
          border: 'none',
          borderRadius: 6,
          padding: '10px 22px',
          fontWeight: 600,
          fontSize: 15,
          cursor: 'pointer',
          zIndex: 10
        }}
      >
        Cerrar sesión
      </button>
      <div style={{ maxWidth: 1000, margin: '0 auto', background: '#fff3e0', borderRadius: 16, boxShadow: '0 2px 8px rgba(0,0,0,0.06)', padding: 32 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <h1 style={{ fontSize: 32, fontWeight: 'bold', color: '#3E2C2C' }}>Tinta de Luna</h1>
          <span style={{ color: '#d77b2b', fontWeight: 600, fontSize: 20 }}>Administrador de productos (Editor)</span>
        </div>
        <div style={{ display: 'flex', gap: 0, marginBottom: 24 }}>
          <button style={{ flex: 1, background: '#f7c9a6', color: '#3E2C2C', fontWeight: 600, fontSize: 18, border: 'none', borderRadius: '10px 0 0 10px', padding: 12 }}>Modificar productos</button>
          <button style={{ flex: 1, background: '#fff3e0', color: '#3E2C2C', fontWeight: 600, fontSize: 18, border: 'none', borderRadius: '0 10px 10px 0', padding: 12 }}>Agregar productos</button>
        </div>
        {/* Vista de tabla o edición */}
        {!selectedId ? (
          <div style={{ background: '#f7c9a6', borderRadius: 18, padding: 24 }}>
            <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: 0 }}>
              <thead>
                <tr style={{ background: '#f7c9a6', color: '#3E2C2C', fontWeight: 600, fontSize: 17 }}>
                  <th style={{ padding: 10, borderRadius: '10px 0 0 0' }}>Selección</th>
                  <th>ID del producto</th>
                  <th>Imagen</th>
                  <th>Nombre</th>
                  <th>Descripción</th>
                  <th style={{ borderRadius: '0 10px 0 0' }}>Precio</th>
                </tr>
              </thead>
              <tbody>
                {productos.map((p, idx) => (
                  <tr key={p.id} style={{ background: '#fff', borderRadius: 10 }}>
                    <td style={{ textAlign: 'center', padding: 10 }}>
                      <input
                        type="checkbox"
                        checked={selectedId === p.id}
                        onChange={() => handleSelect(p.id)}
                        style={{ width: 22, height: 22, accentColor: selectedId === p.id ? '#f7a06a' : '#fff' }}
                      />
                    </td>
                    <td style={{ textAlign: 'center' }}>{p.id}</td>
                    <td style={{ textAlign: 'center' }}>
                      <img src={p.imagen} alt={p.nombre} style={{ width: 54, height: 54, objectFit: 'cover', borderRadius: 8 }} />
                    </td>
                    <td style={{ textAlign: 'center' }}>{p.nombre}</td>
                    <td style={{ textAlign: 'center' }}>{p.descripcion}</td>
                    <td style={{ textAlign: 'center', fontWeight: 600 }}>${p.precio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ display: 'flex', gap: 16, marginTop: 24, justifyContent: 'center' }}>
              <button style={{ background: '#f7a06a', color: '#fff', fontWeight: 600, fontSize: 16, border: 'none', borderRadius: 8, padding: '12px 32px', cursor: 'pointer' }}>Modificar seleccionados</button>
              <button style={{ background: '#d32f2f', color: '#fff', fontWeight: 600, fontSize: 16, border: 'none', borderRadius: 8, padding: '12px 32px', cursor: 'pointer' }}>Eliminar seleccionados</button>
            </div>
          </div>
        ) : (
          <div style={{ background: '#f7c9a6', borderRadius: 18, padding: 24, display: 'flex', gap: 32 }}>
            {/* Imagen y cargar */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ background: '#fff', borderRadius: 12, padding: 18, marginBottom: 18, width: 200, height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img src={editData.imagen} alt={editData.nombre} style={{ maxWidth: '100%', maxHeight: '100%', borderRadius: 8 }} />
              </div>
              <button style={{ background: '#f7a06a', color: '#fff', fontWeight: 600, fontSize: 16, border: 'none', borderRadius: 8, padding: '10px 24px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
                Cargar imagen <span role="img" aria-label="folder">📁</span>
              </button>
            </div>
            {/* Formulario de edición */}
            <div style={{ flex: 2 }}>
              <div style={{ display: 'flex', gap: 24, marginBottom: 18 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ color: '#3E2C2C', fontWeight: 500, marginBottom: 6 }}>ID del producto (No se puede modificar el ID)</div>
                  <input value={editData.id} disabled style={{ width: '100%', background: '#fff3e0', border: 'none', borderRadius: 6, padding: 10, fontSize: 16, color: '#d77b2b', fontWeight: 600 }} />
                </div>
              </div>
              <div style={{ marginBottom: 12 }}>
                <div style={{ color: '#3E2C2C', fontWeight: 500, marginBottom: 6 }}>Nombre</div>
                <input name="nombre" value={editData.nombre} onChange={handleEditChange} style={{ width: '100%', padding: 10, border: '1px solid #f7a06a', borderRadius: 6, fontSize: 16 }} />
              </div>
              <div style={{ marginBottom: 12 }}>
                <div style={{ color: '#3E2C2C', fontWeight: 500, marginBottom: 6 }}>Descripción</div>
                <input name="descripcion" value={editData.descripcion} onChange={handleEditChange} style={{ width: '100%', padding: 10, border: '1px solid #f7a06a', borderRadius: 6, fontSize: 16 }} />
              </div>
              <div style={{ marginBottom: 24 }}>
                <div style={{ color: '#3E2C2C', fontWeight: 500, marginBottom: 6 }}>Precio</div>
                <input name="precio" value={editData.precio} onChange={handleEditChange} style={{ width: '100%', padding: 10, border: '1px solid #f7a06a', borderRadius: 6, fontSize: 16 }} />
              </div>
              <button onClick={handleSave} style={{ background: '#f7a06a', color: '#fff', fontWeight: 600, fontSize: 18, border: 'none', borderRadius: 8, padding: '14px 0', width: '100%', cursor: 'pointer' }}>Guardar cambio</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EditorPage;
