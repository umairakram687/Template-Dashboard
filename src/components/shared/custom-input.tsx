/* eslint-disable @typescript-eslint/no-wrapper-object-types */
import React from 'react';
import { TextField } from '@mui/material';
import { InputType } from 'src/types';


export const CustomInput: React.FC<InputType> = ({
  handleChange,
  name,
  label,
  value,
  error,
  helperText,
  onBlur,
}) => (
  <TextField
    fullWidth
    label={label}
    name={name}
    onChange={handleChange}
    value={value}
    onBlur={onBlur}
    error={error}
    helperText={helperText}
    autoComplete="off"
    sx={{
      '& .MuiInputLabel-root': {
        color: 'grey.secondary',
        paddingLeft: '5px',
      },
      '& .MuiOutlinedInput-root': {
        borderRadius: '12px',

        '&:hover fieldset': {
          borderColor: 'primary.main',
        },
        '&.Mui-focused fieldset': {
          borderColor: 'primary.main',
        },
        '&.Mui-error fieldset': {
          borderColor: 'primary.main',
        },
      },
      '& .MuiFormHelperText-root': {
        color: error ? 'primary.main' : 'grey.secondary',
       
      },
    }}
  />
);
