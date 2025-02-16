import * as React from 'react';
import MenuItem from '@mui/material/MenuItem';
import { IconButton, Popover } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import BlocKDialog from 'src/components/shared/custom-block-dialog';
import { DrawerModel } from 'src/components/shared/custom-drawer';
import { Iconify } from 'src/components/iconify';
import { useReadReports } from 'src/hooks/api/use-read-reports';

type ReportDropDownProps = {
  userId: string[] | string;
};

export const ReportDropDown: React.FC<ReportDropDownProps> = ({ userId }) => {
  const navigate = useNavigate();
  const [isBlockUser, setIsBlockUser] = React.useState(false);
  const [isReportDetails, setIsReportDetails] = React.useState(false);
  const [dropdownAnchorEl, setDropdownAnchorEl] = React.useState<null | HTMLElement>(null);

  const openBlockDialog = () => {
    setIsBlockUser(true);
  };
  const openReportDetails = () => {
    setIsReportDetails(true);
  };
  const handleDropDown = (event: React.MouseEvent<HTMLButtonElement>) => {
    setDropdownAnchorEl(event.currentTarget);
  };
  const { mutate } = useReadReports();


  return (
    <>
      <IconButton onClick={handleDropDown} sx={{ padding: '0px' }} disableRipple>
        <Iconify icon="zondicons:dots-horizontal-triple" />
      </IconButton>
      <Popover
        id="demo-positioned-menu"
        open={Boolean(dropdownAnchorEl)}
        anchorEl={dropdownAnchorEl}
        onClose={() => setDropdownAnchorEl(null)}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        PaperProps={{
          sx: {
            width: '200px',
            height: 'auto',
            maxHeight: '400px',
            overflowY: 'auto',
            padding: '5px',
            zIndex: 1000,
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
          onClick={() => {
            openReportDetails();
            setDropdownAnchorEl(null);
            mutate((userId as string) ?? '');
          }}
        >
          Report Details
        </MenuItem>
        <MenuItem
          sx={{
            ':hover': {
              backgroundColor: 'primary.main',

              color: 'common.white',

              borderRadius: '4px',
            },
            borderBottom: '1px solid',
            borderColor: 'grey.light-fade',
            fontWeight: '500',
            color: 'common.black',
            padding: '10px 10px',
          }}
          onClick={() => {
            setDropdownAnchorEl(null);

            navigate(`user-details/${userId}`);
          }}
        >
          View Profile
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
          Block User
        </MenuItem>
      </Popover>

      {isBlockUser && (
        <BlocKDialog
          userIds={userId as string[]}
          title="Are you sure you want to block this user? "
          open={isBlockUser}
          handleClose={() => {
            setIsBlockUser(false);
            setDropdownAnchorEl(null);
          }}
        />
      )}
      {isReportDetails && (
        <DrawerModel
          userId={userId as string}
          title="Report Details"
          isDrawerOpen={isReportDetails}
          setIsDrawerOpen={setIsReportDetails}
        />
      )}
    </>
  );
};
