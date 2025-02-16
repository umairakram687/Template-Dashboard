import React from 'react';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputAdornment from '@mui/material/InputAdornment';

import { Iconify } from 'src/components/iconify';
import { useDispatch } from 'react-redux';
import { setFilterName } from 'src/redux/app-slice';

// ----------------------------------------------------------------------

type UserTableToolbarProps = {
  numSelected: number;
  filterName: string;
  // eslint-disable-next-line react/no-unused-prop-types
  onFilterName?: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

export function UserTableToolbar({ numSelected, filterName }: UserTableToolbarProps) {
  const dispatch = useDispatch();
  return (
    <Toolbar
      sx={{
        height: 0,
        paddingLeft: '0 !important',
        paddingRight: '0 !important',
        display: 'flex',
        justifyContent: 'justify-between',
        ...(numSelected > 0 && {
          color: 'common.black',
        }),
      }}
    >
      {numSelected > 0 ? (
        <Typography component="div" variant="subtitle1">
          {numSelected} selected
        </Typography>
      ) : (
        <OutlinedInput
          fullWidth
          value={filterName}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            dispatch(setFilterName(e.target.value))
          }
          placeholder="Search"
          startAdornment={
            <InputAdornment position="start">
              <Iconify width={20} icon="eva:search-fill" sx={{ color: 'grey.lighter' }} />
            </InputAdornment>
          }
          sx={{
            height: 40,
            color: 'grey.primary',
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: 'grey.lighter',
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: 'grey.lighter',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: 'grey.lighter',
            },
          }}
        />
      )}
    </Toolbar>
  );
}
