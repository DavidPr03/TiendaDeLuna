import React from 'react';
import { useAuth } from './AuthContext';  // Importa useAuth desde el contexto

export const HasRole = ({ children, allowedRoles }) => {
  const { user } = useAuth();  // Ahora useAuth está definido

  if (!user || !allowedRoles.includes(user.role)) {
    return null;
  }

  return children;
};