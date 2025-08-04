module.exports = {
  root: true,
  extends: '@react-native',
  rules: {
    // ...other rules
    '@typescript-eslint/no-unused-vars': 'off', // Disables the unused variables rule
    'react-native/no-inline-styles': 'off', // Disables the inline styles warning
    'eqeqeq': 'off', // Disables the === warning
  },
};
