/* eslint-disable @typescript-eslint/no-wrapper-object-types */
import React, {  useState } from 'react';
import { IconButton, TextField } from '@mui/material';
import { Iconify } from 'src/components/iconify';
import InputAdornment from '@mui/material/InputAdornment';
import { InputType } from 'src/types';


export const CustomPasswordInput: React.FC<InputType> = ({
  label,
  handleChange,
  value,
  name,
  helperText,
  onBlur,
  Placeholder,
  error,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      <TextField
        fullWidth
        name={name}
        onChange={handleChange}
        value={value}
        label={label}
        placeholder={Placeholder}
        error={error}
        helperText={helperText}
        onBlur={onBlur}
        autoComplete="off"
        type={showPassword ? 'text' : 'Password'}
        sx={{
          '& .MuiOutlinedInput-notchedOutline': {
            borderRadius: '12px',
            paddingLeft: '5px',
          },

          '& .MuiInputLabel-root': {
            color: 'grey.secondary',
            paddingLeft: '5px',
          },

          '& .MuiOutlinedInput-root': {
            '& fieldset': {
              borderColor: 'grey.light-fade',
            },
            '&:hover fieldset': {
              borderColor: 'primary.main',
            },
            '&.Mui-focused fieldset': {
              borderColor: 'primary.main',
            },
            '&.Mui-error fieldset': {
              borderColor: 'primary.main',
            },
            '& .MuiFormHelperText-root ': {
              color: error ? 'primary.main' : 'grey.secondary',
              marginLeft: 0,
            },
          },
        }}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                onClick={() => setShowPassword(!showPassword)}
                edge="end"
                sx={{
                  p: '15px',
                }}
              >
                <Iconify
                  color="black"
                  icon={showPassword ? 'flowbite:eye-solid' : 'el:eye-close'}
                />
              </IconButton>
            </InputAdornment>
          ),
        }}
      />
    </>
  );
};
