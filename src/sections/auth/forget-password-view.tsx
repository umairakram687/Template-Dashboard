/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react/display-name */
/* eslint-disable react/react-in-jsx-scope */
import { ChangeEvent } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { CustomInput } from 'src/components/shared/custom-input';
import { Button, Stack } from '@mui/material';
import { pxToRem } from 'src/theme/styles';
import { useFormik } from 'formik';
import { forgetSchema } from 'src/formik/validations';
import { useForgetPassword } from 'src/hooks/api/use-forget-password';
import { useRouter } from 'src/routes/hooks';

// ----------------------------------------------------------------------
export function ForgetPasswordView() {
  const { mutate } = useForgetPassword();
  const router = useRouter();
  const formik = useFormik({
    initialValues: {
      email: '',
    },
    validationSchema: forgetSchema,
    onSubmit: (values) => {
      mutate({ email: values.email });
    },
  });

  const handleNavigate = () => {
    router.push('/sign-in');
  };

  const renderForm = (
    <Box
      component="form"
      onSubmit={formik.handleSubmit}
      display="flex"
      flexDirection="column"
      alignItems="flex-end"
      gap={2}
    >
      <Stack gap={2} sx={{ width: '100%' }}>
        <CustomInput
          label="Email Address"
          name="email"
          handleChange={(e: string | ChangeEvent<any>) => {
            formik.handleChange(e);
          }}
          value={formik.values.email}
          error={Boolean(formik.touched.email && formik.errors.email)}
          helperText={formik.touched.email && formik.errors.email ? formik.errors.email : ''}
          onBlur={formik.handleBlur}
        />
      </Stack>
      <span style={{ cursor: 'not-allowed', width: '100%' }}>
        <Button
          fullWidth
          size="large"
          type="submit"
          disabled={!(formik.isValid && formik.dirty)}
          variant="contained"
          sx={{
            fontSize: pxToRem(16),
          }}
        >
          Submit
        </Button>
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
        <Typography variant="h1" sx={{ textTransform: 'capitalize' }}>
          Forget password
        </Typography>
        <Typography
          variant="body1"
          sx={{ color: 'grey.primary', width: '280px', textAlign: 'center' }}
        >
          Enter your email address we will send you a link to reset your password
        </Typography>
      </Box>

      {renderForm}
    </>
  );
}
