/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react/react-in-jsx-scope */
import { ChangeEvent, useState } from 'react';
import Box from '@mui/material/Box';
import LoadingButton from '@mui/lab/LoadingButton';
import { CustomInput } from 'src/components/shared/custom-input';
import { CustomPasswordInput } from 'src/components/shared/custom-password';
import { Avatar, Input, Stack, TextField } from '@mui/material';
import { pxToRem } from 'src/theme/styles';
import { profileSchema } from 'src/formik/validations';
import { useFormik } from 'formik';
import Header from 'src/layouts/components/header';
import { DashboardContent } from 'src/layouts/dashboard';
import PencilIcon from '../../../public/assets/icons/profile/Group 518.svg';
import { useSelector } from 'react-redux';
import { useProfile } from 'src/hooks/api/use-profile';
import { UserProfileTypes } from 'src/types';
import { useRouter } from 'src/routes/hooks';

// ----------------------------------------------------------------------

export const Security = () => {
  const { getUserInfo } = useSelector((state: any) => state.authUser);
  const [getUserImage, setUserImage] = useState<File | null>(null);
  const [isEdit, setIsEdit] = useState(false);

  const data = getUserInfo?.data;

  const { mutate } = useProfile();
  const router = useRouter();

  const formik = useFormik({
    initialValues: {
      
      username: data?.userName || '',
      oldPassword: '',
      newPassword: '',
      confirmPassword: '',
      profileImage: data?.ProfileImage || '',
    },
    enableReinitialize: true,

    validationSchema: profileSchema,
    onSubmit: (values, { resetForm }) => {
      const plainObject: UserProfileTypes = {
        userName: values.username,
        currentPassword: values.oldPassword,
        newPassword: values.newPassword,
        confirmPassword: values.confirmPassword,
        profileImage: getUserImage || null,
      };
      if (plainObject) {
        mutate(plainObject);
      }
      resetForm();
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUserImage(file);
      formik.setFieldValue('profileImage', file, false);
      formik.setTouched({ profileImage: true }, false);
      setIsEdit(true);
    }
  };

  return (
    <>
      <DashboardContent>
        <Stack sx={{ pb: { xs: '40px', sm: '40px', md: '40px', lg: '40px' } }}>
          <Header title="Security" subTitle="Edit your profile and password here" />
        </Stack>

        <Box
          component="form"
          method="POST"
          encType="multipart/form-data"
          width="100%"
          display="flex"
          pb={2}
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
          onSubmit={(e) => {
            e.preventDefault();
            formik.handleSubmit(e);
          }}
        >
          <Box
            gap={4}
            sx={{ backgroundColor: 'common.white' }}
            display="flex"
            alignItems="center"
            flexDirection="column"
            justifyContent="center"
            border="1px solid"
            borderColor="grey.light-fade"
            padding="20px"
            borderRadius="20px"
          >
            <Box
              onClick={() => document.getElementById('file_upload_id')?.click()}
              sx={{
                border: '2px solid',
                borderColor: 'primary.main',
                borderRadius: '80px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                position: 'relative',
                padding: '2px',
                cursor: 'pointer',
              }}
            >
              <Input
                type="file"
                id="file_upload_id"
                name="profileImage"
                inputProps={{ accept: 'image/*' }}
                sx={{ display: 'none' }}
                onChange={handleFileChange}
              />
              <Avatar
                sx={{
                  width: { xs: 80, sm: 100, lg: 140 },
                  height: { xs: 80, sm: 100, lg: 140 },
                  m: 0.3,
                }}
                src={isEdit ? URL.createObjectURL(getUserImage!) : data?.profileImage}
              />
              <Box sx={{ position: 'absolute', bottom: 0, mb: -2 }}>
                <img src={PencilIcon} alt="pencil-icon" />
              </Box>
            </Box>

            <Box
              display="flex"
              flexDirection="column"
              alignItems="flex-end"
              gap={3}
              sx={{ width: { sm: '480px', xs: '260px' } }}
            >
              <Stack gap={2} sx={{ width: '100%' }}>
                <Stack gap={1} height="90px">
                  <Box component="label" sx={{ fontWeight: 600 }}>
                    Username{' '}
                    <Box component="span" sx={{ color: 'primary.main' }}>
                      *
                    </Box>
                  </Box>
                  <CustomInput
                    name="username"
                    handleChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      formik.handleChange(e)
                    }
                    value={formik.values.username ? formik.values.username : ''}
                    error={Boolean(formik.touched.username && formik.errors.username)}
                    helperText={formik.errors.username ? (formik.errors.username as string) : ''}
                    onBlur={formik.handleBlur}
                  />
                </Stack>
                <Stack gap={1} height="90px">
                  <Box component="label" sx={{ fontWeight: 600 }}>
                    Email{' '}
                    <Box component="span" sx={{ color: 'primary.main' }}>
                      *
                    </Box>
                  </Box>
                  <TextField
                    sx={{
                      backgroundColor: 'grey.fade',
                      borderRadius: '8px',
                      '& .MuiOutlinedInput-root': {
                        '& fieldset': {
                          color: '#B2B4BF',
                          border: '0px',
                        },
                        '&:hover fieldset': {
                          borderColor: 'grey.light-fade',
                        },
                        '&:focus fieldset': {
                          borderColor: 'primary.main',
                        },
                      },
                    }}
                    disabled
                    name="email"
                    value={data?.email}
                  />
                </Stack>
                <Stack gap={1} height="90px">
                  <Box component="label" sx={{ fontWeight: 600 }}>
                    Old Password{' '}
                    <Box component="span" sx={{ color: 'primary.main' }}>
                      *
                    </Box>
                  </Box>
                  <CustomPasswordInput
                    name="oldPassword"
                    Placeholder="Old Password"
                    handleChange={(e: string | ChangeEvent<any>) => {
                      formik.handleChange(e);
                    }}
                    value={formik.values.oldPassword}
                    error={Boolean(formik.touched.oldPassword && formik.errors.oldPassword)}
                    helperText={
                      formik.touched.oldPassword && formik.errors.oldPassword
                        ? formik.errors.oldPassword
                        : ''
                    }
                    onBlur={formik.handleBlur}
                  />
                </Stack>
                <Stack gap={1} height="90px">
                  <Box component="label" sx={{ fontWeight: 600 }}>
                    New Password
                  </Box>
                  <CustomPasswordInput
                    name="newPassword"
                    Placeholder="New Password"
                    handleChange={(e: string | ChangeEvent<any>) => formik.handleChange(e)}
                    value={formik.values.newPassword}
                    error={Boolean(formik.touched.newPassword && formik.errors.newPassword)}
                    helperText={
                      formik.touched.newPassword && formik.errors.newPassword
                        ? formik.errors.newPassword
                        : ''
                    }
                    onBlur={formik.handleBlur}
                  />
                </Stack>
                <Stack gap={1} height="90px">
                  <Box component="label" sx={{ fontWeight: 600 }}>
                    Confirm Password
                  </Box>
                  <CustomPasswordInput
                    name="confirmPassword"
                    Placeholder="Confirm Password"
                    value={formik.values.confirmPassword}
                    helperText={
                      formik.touched.confirmPassword && formik.errors.confirmPassword
                        ? formik.errors.confirmPassword
                        : ''
                    }
                    error={Boolean(formik.touched.confirmPassword && formik.errors.confirmPassword)}
                    onBlur={formik.handleBlur}
                    handleChange={(e: string | ChangeEvent<any>) => formik.handleChange(e)}
                  />
                </Stack>
              </Stack>
              <span style={{ cursor: 'not-allowed', width: '100%', display: 'flex', gap: '20px' }}>
                <Box width="50%">
                  <LoadingButton
                    fullWidth
                    size="large"
                    variant="contained"
                    onClick={() => {
                      setUserImage(null);
                      formik.resetForm();
                      router.push('/');
                    }}
                    sx={{
                      backgroundColor: 'grey.fade',
                      color: 'grey.primary',
                      width: '100%',
                      py: 1,
                      ':hover': {
                        backgroundColor: 'primary.lighter',
                      },
                    }}
                  >
                    Cancel
                  </LoadingButton>
                </Box>
                <Box width="50%">
                  <LoadingButton
                    fullWidth
                    size="large"
                    type="submit"
                    variant="contained"
                    disabled={Boolean(
                      !formik.dirty ||
                        !formik.isValid ||
                        !(
                          /* case1: button should not enable on old and previous username */
                          (
                            ((formik.values.username !== data?.userName &&
                              formik.values.oldPassword) ||
                              /* case2: button should enable on username, newPassword, old passowrd, confirm password and image */
                              (formik.values.username === data?.userName &&
                                formik.values.oldPassword &&
                                !formik.values.newPassword &&
                                formik.values.profileImage === data?.ProfileImage) ||
                              /* case3: button should enable on newPassword, old passowrd, confirm password , confirm password should match with new password  */
                              (formik.values.oldPassword &&
                                formik.values.newPassword &&
                                formik.values.newPassword === formik.values.confirmPassword) ||
                              /* CASE: username and image and old password  */
                              (formik.values.oldPassword &&
                                isEdit &&
                                formik.values.username === data?.userName) ||
                              /* case4: button should enable on newPassword, old passowrd, confirm password , confirm password should match with new password, no username updated */
                              (formik.values.username === data?.userName &&
                                formik.values.oldPassword &&
                                formik.values.newPassword &&
                                formik.values.newPassword === formik.values.confirmPassword)) &&
                            /* Case 5: Prevent enabling when username is updated and new password is entered */
                            !(
                              formik.values.username !== data?.userName &&
                              formik.values.newPassword &&
                              !formik.values.confirmPassword
                            )
                          )
                        )
                    )}
                    sx={{ fontSize: pxToRem(16) }}
                  >
                    Save
                  </LoadingButton>
                </Box>
              </span>
            </Box>
          </Box>
        </Box>
      </DashboardContent>
    </>
  );
};
