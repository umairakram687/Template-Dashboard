/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react/display-name */
/* eslint-disable react/react-in-jsx-scope */
import { ChangeEvent } from 'react';

import Box from '@mui/material/Box';

import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import { useRouter } from 'src/routes/hooks';

import { CustomPasswordInput } from 'src/components/shared/custom-password';
import { Button, Stack } from '@mui/material';
import { pxToRem } from 'src/theme/styles';
import { newSchema } from 'src/formik/validations';
import { useFormik } from 'formik';
import { useSelector } from 'react-redux';
import { useResetPassword } from 'src/hooks/api/use-reset-password';

// ----------------------------------------------------------------------

export function NewPasswordView() {
  const router = useRouter();
  const { getUserInfo } = useSelector((state: any) => state.authUser);
  const { mutate, isSuccess } = useResetPassword();
  const handleNavigate = () => {
    router.push('/sign-in');
  };
  const formik = useFormik({
    initialValues: {
      newPassword: '',
      confirmPassword: '',
    },
    validationSchema: newSchema,
    onSubmit: (values) => {
      mutate({
        password: values.newPassword,
        confirmPassword: values.confirmPassword,

        token: getUserInfo?.token,
      });
    },
  });

  if (isSuccess) {
    router.push('/sign-in');
  }

  const renderForm = (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="flex-end"
      gap={3}
      component="form"
      onSubmit={formik.handleSubmit}
    >
      <Stack gap={2} sx={{ width: '100%' }}>
        <CustomPasswordInput
          name="newPassword"
          label="New Password"
          handleChange={(e: string | ChangeEvent<any>) => formik.handleChange(e)}
          value={formik.values.newPassword}
          error={Boolean(formik.touched.newPassword && formik.errors.newPassword)}
          helperText={
            formik.touched.newPassword && formik.errors.newPassword ? formik.errors.newPassword : ''
          }
          onBlur={formik.handleBlur}
        />
        <CustomPasswordInput
          label="Confirm Password "
          name="confirmPassword"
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
      <span style={{ cursor: 'not-allowed', width: '100%' }}>
        <LoadingButton
          fullWidth
          size="large"
          type="submit"
          variant="contained"
          disabled={!(formik.dirty && formik.isValid)}
          sx={{
            fontSize: pxToRem(16),
          }}
        >
          Save
        </LoadingButton>
      </span>
      <span style={{ width: '100%' }}>
        <Button
          fullWidth
          type="submit"
          sx={{
            fontSize: pxToRem(14),
          }}
          onClick={handleNavigate}
        >
          Back to login
        </Button>
      </span>
    </Box>
  );

  return (
    <>
      <Box gap={1} display="flex" flexDirection="column" alignItems="center" sx={{ mb: 4 }}>
        <Typography variant="h1">Enter New Password</Typography>
        <Typography
          variant="body1"
          sx={{ color: 'grey.primary', width: '250px', textAlign: 'center' }}
        >
          Set the new password so you can login to your account
        </Typography>
      </Box>

      {renderForm}
    </>
  );
}
