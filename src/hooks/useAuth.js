// src/hooks/useAuth.js
import { useState, useEffect } from 'react';
import { authService } from '../services/authService';
import { sanitizeUserData } from '../utils/validation';

/**
 * Custom hook para manejar autenticación
 * @returns {Object} Estado y métodos de autenticación
 */
export const useAuth = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Cargar usuario al inicializar
  useEffect(() => {
    const user = authService.getCurrentUser();
    if (user) {
      setCurrentUser(user);
    }
  }, []);

  /**
   * Función para limpiar mensajes después de un tiempo
   * @param {number} delay - Tiempo en ms para limpiar mensaje
   */
  const clearMessage = (delay = 5000) => {
    setTimeout(() => {
      setMessage('');
    }, delay);
  };

  /**
   * Inicia sesión
   * @param {Object} credentials - Credenciales de usuario
   */
  const login = async (credentials) => {
    setIsLoading(true);
    setMessage('');

    try {
      const sanitizedData = sanitizeUserData(credentials);
      const result = await authService.login(sanitizedData);

      if (result.success) {
        setCurrentUser(result.user);
        setMessage('');
      } else {
        setMessage(result.message);
        clearMessage();
      }
    } catch (error) {
      console.error('Error en login:', error);
      setMessage('Error interno. Intenta nuevamente.');
      clearMessage();
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Registra un nuevo usuario
   * @param {Object} userData - Datos del usuario
   */
  const register = async (userData) => {
    setIsLoading(true);
    setMessage('');

    try {
      const sanitizedData = sanitizeUserData(userData);
      const result = await authService.register(sanitizedData);

      setMessage(result.message);
      
      if (result.success) {
        // Limpiar mensaje de éxito después de mostrar por 3 segundos
        setTimeout(() => {
          setMessage('');
        }, 3000);
        return true; // Indica éxito para cambiar vista
      } else {
        clearMessage();
        return false;
      }
    } catch (error) {
      console.error('Error en registro:', error);
      setMessage('Error interno. Intenta nuevamente.');
      clearMessage();
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Cierra sesión
   */
  const logout = async () => {
    setIsLoading(true);

    try {
      await authService.logout();
      setCurrentUser(null);
      setMessage('');
    } catch (error) {
      console.error('Error en logout:', error);
      setMessage('Error al cerrar sesión.');
      clearMessage();
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Limpia mensajes manualmente
   */
  const clearMessages = () => {
    setMessage('');
  };

  return {
    // Estado
    currentUser,
    isLoading,
    message,
    isAuthenticated: currentUser !== null,

    // Métodos
    login,
    register,
    logout,
    clearMessages
  };
};