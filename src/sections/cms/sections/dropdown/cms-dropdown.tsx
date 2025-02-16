import * as React from 'react';
import { Dispatch, SetStateAction } from 'react';
import MenuItem from '@mui/material/MenuItem';
import { IconButton, Popover } from '@mui/material';

import { Iconify } from 'src/components/iconify';
import EditDialog from 'src/components/shared/custom-edit-dialog';
import CmsDeleteDialog from 'src/components/shared/custom-cms-delete-dialog';
import { useDispatch } from 'react-redux';
import { setCmsModelData } from 'src/redux/cms-slice';
import { dropDownData } from 'src/types';

type CMSDropDownProps = {
  setIsDropDown?: Dispatch<SetStateAction<boolean>>;
  data: dropDownData;
};

export const CMSDropDown: React.FC<CMSDropDownProps> = ({ setIsDropDown, data }) => {
  const [isBlockUser, setIsBlockUser] = React.useState(false);

  const [dropdownAnchorEl, setDropdownAnchorEl] = React.useState<null | HTMLElement>(null);
  const [IsEditOpen, setIsEditOpen] = React.useState(false);

  const openBlockDialog = () => {
    setIsBlockUser(true);
  };

  const dispatch = useDispatch();
  dispatch(setCmsModelData(data));

  const handleDropDown = (event: React.MouseEvent<HTMLButtonElement>) => {
    setDropdownAnchorEl(event.currentTarget);
  };

  const deleteValues = data?.modelName.replace(/ /g, '');

  return (
    <>
      <IconButton
        onClick={handleDropDown}
        sx={{ padding: '0px', position: 'relative' }}
        disableRipple
      >
        <Iconify icon="zondicons:dots-horizontal-triple" />
      </IconButton>

      <Popover
        id="demo-positioned-menu"
        open={Boolean(dropdownAnchorEl)}
        anchorEl={dropdownAnchorEl}
        onClose={() => setDropdownAnchorEl(null)}
        container={dropdownAnchorEl}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        disablePortal
        keepMounted
        slotProps={{
          root: {
            sx: {
              position: 'fixed !important',
              zIndex: 1300,
            },
          },
        }}
        PaperProps={{
          sx: {
            width: '145px',
            height: 'auto',
            maxHeight: '400px',
            overflowY: 'auto',
            padding: '5px',
          },
        }}
        disableScrollLock
      >
        <MenuItem
          sx={{
            ':hover': {
              backgroundColor: 'primary.main',

              color: 'common.white',

              borderRadius: '4px',
            },
            padding: '10px 10px',
            borderBottom: '1px solid',
            fontWeight: '500',
            color: 'common.black',
            borderColor: 'grey.light-fade',
          }}
          onClick={() => setIsEditOpen(true)}
        >
          Edit
        </MenuItem>

        <MenuItem
          sx={{
            ':hover': {
              backgroundColor: 'primary.main',

              color: 'common.white',

              borderRadius: '4px',
            },
            padding: '10px 10px',
            fontWeight: '500',
            color: 'common.black',
          }}
          onClick={openBlockDialog}
        >
          Delete
        </MenuItem>
      </Popover>

      {isBlockUser && (
        <CmsDeleteDialog
          userId={data?.id ?? ''}
          modelName={deleteValues ?? ''}
          open={isBlockUser}
          handleClose={() => {
            setIsDropDown?.(false);
            setIsBlockUser(false);
            setDropdownAnchorEl(null);
          }}
        />
      )}
      {IsEditOpen && data && (
        <EditDialog
          data={data}
          open={IsEditOpen}
          handleClose={() => {
            setIsDropDown?.(false);
            setIsEditOpen(false);
            setDropdownAnchorEl(null);
          }}
        />
      )}
    </>
  );
};
