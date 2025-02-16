import * as Yup from 'yup';

export const loginSchema = Yup.object({
  email: Yup.string().email('Please provide a valid email').required('Email cannot be empty'),
  password: Yup.string()
    .matches(/\d/, 'Password must contain at least one numeric digit')
    .matches(/[\W_]/, 'Password must include at least one special character (e.g., @, #, $, etc.)')
    .matches(/[A-Z]/, 'One character should be uppercase')
    .min(8, 'Password must be at least 8 characters')
    .required('Password cannot be empty'),
});

export const forgetSchema = Yup.object({
  email: Yup.string().email('Please provide a valid email').required('Email cannot be empty'),
});

export const newSchema = Yup.object({
  newPassword: Yup.string()
    .matches(/[A-Z]/, 'One character should be uppercase')
    .matches(/\d/, 'Password must contain at least one numeric digit')
    .matches(/[\W_]/, 'Password must include at least one special character (e.g., @, #, $, etc.)')
    .min(8, 'Password must be at least 8 characters')
    .required('Password cannot be empty'),

  confirmPassword: Yup.string().required('Password cannot be empty'),
});

export const otpSchema = Yup.object({
  otp: Yup.string().min(6, 'OTP must be 6 digits').required('This Field cannot be empty'),
});

export const profileSchema = Yup.object({
  oldPassword: Yup.string()
    .min(8, 'Old Password must be at least 8 characters')
    .required('Old Password cannot be empty'),
  newPassword: Yup.string()
    .matches(/\d/, 'Password must contain at least one numeric digit')
    .matches(/[\W_]/, 'Password must include at least one special character (e.g., @, #, $, etc.)')
    .matches(/[A-Z]/, 'One character should be uppercase')
    .min(8, 'Password must be at least 8 characters'),

  confirmPassword: Yup.string()
    .oneOf([Yup.ref('newPassword')], 'Password must match')
    .matches(/\d/, 'Password must contain at least one numeric digit')
    .matches(/[\W_]/, 'Password must include at least one special character (e.g., @, #, $, etc.)')
    .min(8, 'Password must be at least 8 characters')
    .matches(/[A-Z]/, 'One character should be uppercase'),
});
