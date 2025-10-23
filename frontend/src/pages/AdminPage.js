import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HasRole } from '../auth/HasRole';
import { ROLES } from '../auth/roles';
import axiosClient from "../api/axiosClient";


const defaultRolesList = [
  { value: ROLES.ADMIN, label: 'Administrador' },
  { value: ROLES.EDITOR, label: 'Editor' },
  { value: ROLES.USER, label: 'Usuario' },
];

const initialUsers = [
  { id: 1, nombre: 'Admin', email: 'admin@tintadeluna.com', rol: ROLES.ADMIN },
  { id: 2, nombre: 'Editor', email: 'editor@tintadeluna.com', rol: ROLES.EDITOR },
  { id: 3, nombre: 'Usuario', email: 'usuario@tintadeluna.com', rol: ROLES.USER },
];

const AdminPage = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState(initialUsers);
  const [form, setForm] = useState({ nombre: '', email: '', password: '', rol: ROLES.USER });
  const [error, setError] = useState('');
  const [rolesList, setRolesList] = useState(defaultRolesList);
  const [newRole, setNewRole] = useState('');
  const [roleError, setRoleError] = useState('');

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddUser = e => {
    e.preventDefault();
    if (!form.nombre || !form.email || !form.password) {
      setError('Todos los campos son obligatorios');
      return;
    }
    if (users.some(u => u.email === form.email)) {
      setError('El correo ya está registrado');
      return;
    }
    setUsers([
      ...users,
      { id: Date.now(), nombre: form.nombre, email: form.email, rol: form.rol },
    ]);
    setForm({ nombre: '', email: '', password: '', rol: ROLES.USER });
    setError('');
  };

  const handleDelete = id => {
    setUsers(users.filter(u => u.id !== id));
  };

  return (
    <div style={{ background: '#f9f5f1', minHeight: '100vh', padding: '48px 0' }}>
      <div style={{ maxWidth: 700, margin: '0 auto', background: '#fff3e0', borderRadius: 16, boxShadow: '0 2px 8px rgba(0,0,0,0.06)', padding: 32, position: 'relative' }}>
        {/* Botón cerrar sesión en la esquina superior izquierda */}
        <button
          style={{
            position: 'absolute',
            top: 16,
            left: 16,
            background: '#8B5E3C',
            color: '#fff',
            border: 'none',
            borderRadius: 8,
            padding: '8px 22px',
            fontSize: 16,
            fontWeight: 'bold',
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
          }}
          onClick={() => {
            localStorage.removeItem('userLoggedIn');
            navigate('/');
          }}
        >
          Cerrar sesión
        </button>
        <h1 style={{ fontSize: 28, fontWeight: 'bold', color: '#3E2C2C', marginBottom: 32 }}>Panel de Administrador</h1>
        <HasRole allowedRoles={[ROLES.ADMIN]}>
          {/* Sección para ver y crear roles */}
          <div style={{ marginBottom: 32, background: '#fae3d9', borderRadius: 10, padding: 20, boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
            <h2 style={{ fontSize: 20, fontWeight: 500, color: '#3E2C2C', marginBottom: 12 }}>Roles existentes</h2>
            <ul style={{ marginBottom: 16, paddingLeft: 18 }}>
              {rolesList.map(r => (
                <li key={r.value} style={{ color: '#8B5E3C', fontWeight: 500, fontSize: 16 }}>{r.label}</li>
              ))}
            </ul>
            <form
              onSubmit={e => {
                e.preventDefault();
                if (!newRole.trim()) {
                  setRoleError('El nombre del rol es obligatorio');
                  return;
                }
                if (rolesList.some(r => r.label.toLowerCase() === newRole.trim().toLowerCase())) {
                  setRoleError('El rol ya existe');
                  return;
                }
                const value = newRole.trim().toUpperCase().replace(/\s+/g, '_');
                setRolesList([...rolesList, { value, label: newRole.trim() }]);
                setNewRole('');
                setRoleError('');
              }}
              style={{ display: 'flex', gap: 12, alignItems: 'center' }}
              autoComplete="off"
            >
              <input
                type="text"
                placeholder="Nuevo rol"
                value={newRole}
                onChange={e => setNewRole(e.target.value)}
                style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #8B5E3C', fontSize: 16 }}
              />
              <button
                type="submit"
                style={{ background: '#8B5E3C', color: '#fff', border: 'none', borderRadius: 6, padding: '8px 18px', fontWeight: 500, fontSize: 16, cursor: 'pointer' }}
              >
                Crear rol
              </button>
              {roleError && <span style={{ color: 'red', fontWeight: 500 }}>{roleError}</span>}
            </form>
          </div>
          <h2 style={{ fontSize: 20, fontWeight: 500, color: '#3E2C2C', marginBottom: 16 }}>Crear nuevo usuario</h2>
          <form onSubmit={handleAddUser} style={{ display: 'grid', gap: 16, marginBottom: 32 }} autoComplete="off">
            <input
              type="text"
              name="nombre"
              placeholder="Nombre completo"
              value={form.nombre}
              onChange={handleChange}
              style={{ padding: '10px 14px', border: '1px solid #8B5E3C', borderRadius: 6, fontSize: 16 }}
            />
            <input
              type="email"
              name="email"
              placeholder="Correo electrónico"
              value={form.email}
              onChange={handleChange}
              style={{ padding: '10px 14px', border: '1px solid #8B5E3C', borderRadius: 6, fontSize: 16 }}
            />
            <input
              type="password"
              name="password"
              placeholder="Contraseña"
              value={form.password}
              onChange={handleChange}
              style={{ padding: '10px 14px', border: '1px solid #8B5E3C', borderRadius: 6, fontSize: 16 }}
            />
            <select
              name="rol"
              value={form.rol}
              onChange={handleChange}
              style={{ padding: '10px 14px', border: '1px solid #8B5E3C', borderRadius: 6, fontSize: 16 }}
            >
              {rolesList.map(r => (
                <option key={r.value} value={r.value}>{r.label}</option>
              ))}
            </select>
            {error && <div style={{ color: 'red', fontWeight: 500 }}>{error}</div>}
            <button type="submit" style={{ background: '#8B5E3C', color: '#fff', padding: '12px 0', borderRadius: 6, fontWeight: 500, fontSize: 17, border: 'none', cursor: 'pointer', transition: 'background 0.2s' }}>Crear usuario</button>
          </form>

          <h2 style={{ fontSize: 20, fontWeight: 500, color: '#3E2C2C', marginBottom: 16 }}>Usuarios existentes</h2>
          <div style={{ border: '1px solid #fae3d9', borderRadius: 8, overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff' }}>
              <thead>
                <tr style={{ background: '#fae3d9', color: '#3E2C2C' }}>
                  <th style={{ padding: 12, fontWeight: 600 }}>Nombre</th>
                  <th style={{ padding: 12, fontWeight: 600 }}>Correo</th>
                  <th style={{ padding: 12, fontWeight: 600 }}>Rol</th>
                  <th style={{ padding: 12, fontWeight: 600 }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id} style={{ borderBottom: '1px solid #fae3d9' }}>
                    <td style={{ padding: 10 }}>{u.nombre}</td>
                    <td style={{ padding: 10 }}>{u.email}</td>
                    <td style={{ padding: 10 }}>{rolesList.find(r => r.value === u.rol)?.label || u.rol}</td>
                    <td style={{ padding: 10 }}>
                      <button onClick={() => handleDelete(u.id)} style={{ background: '#ff7f5a', color: '#fff', border: 'none', borderRadius: 6, padding: '6px 16px', fontWeight: 500, cursor: 'pointer' }}>Eliminar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </HasRole>
      </div>
    </div>
  );
};

export default AdminPage;