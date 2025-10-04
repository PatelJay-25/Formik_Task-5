import * as Yup from 'yup';

// Common validation schemas
export const validationSchemas = {
  // Basic text validation
  required: Yup.string().required('This field is required'),
  
  // Email validation
  email: Yup.string()
    .email('Please enter a valid email address')
    .required('Email is required'),
  
  // Password validation
  password: Yup.string()
    .min(8, 'Password must be at least 8 characters')
    .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .matches(/[a-z]/, 'Password must contain at least one lowercase letter')
    .matches(/[0-9]/, 'Password must contain at least one number')
    .matches(/[^A-Za-z0-9]/, 'Password must contain at least one special character')
    .required('Password is required'),
  
  // Confirm password validation
  confirmPassword: (passwordField) => Yup.string()
    .oneOf([Yup.ref(passwordField)], 'Passwords must match')
    .required('Please confirm your password'),
  
  // Phone number validation
  phone: Yup.string()
    .matches(/^[\+]?[1-9][\d]{0,15}$/, 'Please enter a valid phone number')
    .required('Phone number is required'),
  
  // Name validation
  name: Yup.string()
    .min(2, 'Name must be at least 2 characters')
    .matches(/^[a-zA-Z\s]+$/, 'Name can only contain letters and spaces')
    .required('Name is required'),
  
  // Username validation
  username: Yup.string()
    .min(3, 'Username must be at least 3 characters')
    .max(20, 'Username must be less than 20 characters')
    .matches(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores')
    .required('Username is required'),
  
  // URL validation
  url: Yup.string()
    .url('Please enter a valid URL')
    .required('URL is required'),
  
  // Age validation
  age: Yup.number()
    .min(13, 'You must be at least 13 years old')
    .max(120, 'Please enter a valid age')
    .required('Age is required'),
  
  // Credit card validation
  creditCard: Yup.string()
    .matches(/^[0-9]{13,19}$/, 'Please enter a valid credit card number')
    .required('Credit card number is required'),
  
  // CVV validation
  cvv: Yup.string()
    .matches(/^[0-9]{3,4}$/, 'Please enter a valid CVV')
    .required('CVV is required'),
  
  // ZIP code validation
  zipCode: Yup.string()
    .matches(/^[0-9]{5}(-[0-9]{4})?$/, 'Please enter a valid ZIP code')
    .required('ZIP code is required'),
  
  // Date validation
  date: Yup.date()
    .max(new Date(), 'Date cannot be in the future')
    .required('Date is required'),
  
  // Future date validation
  futureDate: Yup.date()
    .min(new Date(), 'Date must be in the future')
    .required('Date is required'),
  
  // Number validation
  number: Yup.number()
    .typeError('Please enter a valid number')
    .required('Number is required'),
  
  // Positive number validation
  positiveNumber: Yup.number()
    .typeError('Please enter a valid number')
    .positive('Number must be positive')
    .required('Number is required'),
  
  // Text area validation
  textArea: Yup.string()
    .min(10, 'Please enter at least 10 characters')
    .max(500, 'Text must be less than 500 characters')
    .required('This field is required'),
  
  // Optional email validation
  optionalEmail: Yup.string()
    .email('Please enter a valid email address')
    .nullable(),
  
  // Optional phone validation
  optionalPhone: Yup.string()
    .matches(/^[\+]?[1-9][\d]{0,15}$/, 'Please enter a valid phone number')
    .nullable(),
};

// Combined validation schemas for forms
export const formValidationSchemas = {
  // Registration form
  registration: Yup.object().shape({
    firstName: validationSchemas.name,
    lastName: validationSchemas.name,
    email: validationSchemas.email,
    username: validationSchemas.username,
    password: validationSchemas.password,
    confirmPassword: validationSchemas.confirmPassword('password'),
    phone: validationSchemas.phone,
    age: validationSchemas.age,
    country: validationSchemas.required,
    terms: Yup.boolean()
      .oneOf([true], 'You must accept the terms and conditions')
      .required('You must accept the terms and conditions'),
  }),
  
  // Login form
  login: Yup.object().shape({
    email: validationSchemas.email,
    password: Yup.string().required('Password is required'),
  }),
  
  // Contact form
  contact: Yup.object().shape({
    name: validationSchemas.name,
    email: validationSchemas.email,
    phone: validationSchemas.optionalPhone,
    subject: validationSchemas.required,
    message: validationSchemas.textArea,
  }),
  
  // Profile form
  profile: Yup.object().shape({
    firstName: validationSchemas.name,
    lastName: validationSchemas.name,
    email: validationSchemas.email,
    phone: validationSchemas.optionalPhone,
    bio: Yup.string().max(500, 'Bio must be less than 500 characters'),
    website: validationSchemas.optionalEmail,
  }),
  
  // Payment form
  payment: Yup.object().shape({
    cardNumber: validationSchemas.creditCard,
    expiryDate: Yup.string()
      .matches(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Please enter a valid expiry date (MM/YY)')
      .required('Expiry date is required'),
    cvv: validationSchemas.cvv,
    cardholderName: validationSchemas.name,
    zipCode: validationSchemas.zipCode,
  }),
};
