export const emailRegex =
  /^(?!.*\.\.)[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/;

export const phoneRegex = /^[6-9]\d{9}$/;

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
