import { useState } from 'react';

/**
 * Custom hook for form validation and input state tracking.
 * @param {Object} initialState 
 * @param {Function} validateFn 
 */
export default function useFormValidation(initialState, validateFn) {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSelectChange = (name, value) => {
    setValues((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const validate = () => {
    const validationErrors = validateFn ? validateFn(values) : {};
    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  };

  const resetForm = () => {
    setValues(initialState);
    setErrors({});
  };

  return {
    values,
    setValues,
    errors,
    setErrors,
    handleChange,
    handleSelectChange,
    validate,
    resetForm
  };
}
