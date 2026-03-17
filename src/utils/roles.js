// src/utils/roles.js
export const getUserRole = () => {
  const token = localStorage.getItem('token');
  if (!token) return null;
  
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.data.UserRole;
  } catch (error) {
    return null;
  }
};

export const hasRole = (allowedRoles) => {
  const userRole = getUserRole();
  return allowedRoles.includes(userRole);
};

// Usage in components
import { hasRole } from '../utils/roles';

{hasRole(['manager']) && (
  <button>Manage Users</button>
)}