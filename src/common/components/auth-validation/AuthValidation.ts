// utils/validation.ts
// Regex patterns
// export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// export const emailRegex = /^[^\s@]+@[^\s@]+\.[A-Za-z]{3,}$/;
export const emailRegex =
  /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,63}(?:\.[A-Za-z]{2,63})*$/;

export const phoneRegex = /^[0-9]{10}$/;
export const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

// Validation functions
export const validateEmail = (value: string): boolean => {
  return emailRegex.test(value);
};

export const validatePhone = (value: string): boolean => {
  return phoneRegex.test(value);
};

export const validatePassword = (password: string): boolean => {
  // Minimum 8 characters, at least one letter and one number
  return passwordRegex.test(password) && password.length > 8;
};
