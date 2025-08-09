// src/hooks/useForm.js
import { useState } from 'react';

/**
 * Custom hook para manejar formularios
 * @param {Object} initialValues - Valores iniciales del formulario
 * @returns {Object} Estado y métodos del formulario
 */
export const useForm = (initialValues = {}) => {
  const [values, setValues] = useState(initialValues);

  /**
   * Maneja cambios en los inputs
   * @param {Event} event - Evento del input
   */
  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues(prevValues => ({
      ...prevValues,
      [name]: value
    }));
  };

  /**
   * Establece un valor específico
   * @param {string} name - Nombre del campo
   * @param {*} value - Valor a establecer
   */
  const setValue = (name, value) => {
    setValues(prevValues => ({
      ...prevValues,
      [name]: value
    }));
  };

  /**
   * Establece múltiples valores
   * @param {Object} newValues - Objeto con los nuevos valores
   */
  const updateValues = (newValues) => {
    setValues(prevValues => ({
      ...prevValues,
      ...newValues
    }));
  };

  /**
   * Resetea el formulario a los valores iniciales
   */
  const reset = () => {
    setValues(initialValues);
  };

  /**
   * Limpia todos los valores del formulario
   */
  const clear = () => {
    const clearedValues = {};
    Object.keys(values).forEach(key => {
      clearedValues[key] = '';
    });
    setValues(clearedValues);
  };

  /**
   * Obtiene un valor específico
   * @param {string} name - Nombre del campo
   * @returns {*} Valor del campo
   */
  const getValue = (name) => {
    return values[name];
  };

  /**
   * Verifica si todos los campos requeridos están llenos
   * @param {Array} requiredFields - Array con nombres de campos requeridos
   * @returns {boolean} true si todos los campos están llenos
   */
  const isValid = (requiredFields = []) => {
    return requiredFields.every(field => {
      const value = values[field];
      return value && value.toString().trim().length > 0;
    });
  };

  return {
    values,
    handleChange,
    setValue,
    updateValues,
    reset,
    clear,
    getValue,
    isValid
  };
};