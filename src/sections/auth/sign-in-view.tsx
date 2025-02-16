/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react/display-name */
/* eslint-disable react/react-in-jsx-scope */
import { ChangeEvent } from 'react';
import { useFormik } from 'formik';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import { useRouter } from 'src/routes/hooks';
import { CustomInput } from 'src/components/shared/custom-input';
import { CustomPasswordInput } from 'src/components/shared/custom-password';
import { Checkbox, FormControlLabel, FormGroup, Stack } from '@mui/material';
import { pxToRem } from 'src/theme/styles';
import { NavLink } from 'react-router-dom';
import { loginSchema } from 'src/formik/validations';
import { useLoginUser } from 'src/hooks/api/use-login-user';
import { useDispatch } from 'react-redux';
import { setRememberMe } from 'src/redux/auth-slice';
// ----------------------------------------------------------------------
export function SignInView() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { mutate, isSuccess } = useLoginUser();
  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
      remember: false,
    },
    validationSchema: loginSchema,
    onSubmit: (values) => {
      dispatch(setRememberMe(values.remember));
      mutate({
        email: values.email,
        password: values.password,
        remember: values.remember,
      });
    },
  });
  if (isSuccess) {
    router.push('/');
  }
  

  const renderForm = (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="flex-end"
      gap={1}
      component="form"
      onSubmit={formik.handleSubmit}
    >
      <Stack gap={2} sx={{ width: '100%' }}>
        <CustomInput
          name="email"
          label="Email Address"
          handleChange={(e: string | ChangeEvent<any>) => formik.handleChange(e)}
          value={formik.values.email}
          error={Boolean(formik.touched.email && formik.errors.email)}
          helperText={formik.touched.email && formik.errors.email ? formik.errors.email : ''}
          onBlur={formik.handleBlur}
        />
        <CustomPasswordInput
          name="password"
          label="Password"
          handleChange={(e: string | ChangeEvent<any>) => formik.handleChange(e)}
          value={formik.values.password}
          error={Boolean(
            formik.touched.password && formik.errors.password ? formik.errors.password : ''
          )}
          helperText={
            formik.touched.password && formik.errors.password ? formik.errors.password : ''
          }
          onBlur={formik.handleBlur}
        />
      </Stack>
      <Box display="flex" justifyContent="space-between" alignItems="center" width="100%">
        <FormGroup>
          <FormControlLabel
            control={
              <Checkbox
                name="remember"
                value={formik.values.remember}
                onChange={(e) => formik.handleChange(e)}
                sx={{
                  color: 'primary.main',
                  fontWeight: '100',
                }}
                disableRipple
              />
            }
            label="Remember me"
          />
        </FormGroup>
        <Typography
          variant="body2"
          color="inherit"
          sx={{ color: 'primary.main', cursor: 'pointer', fontWeight: '300' }}
        >
          <Link
            component={NavLink}
            to="/forget-password"
            underline="none"
            sx={{ fontWeight: '300' }}
          >
            Forget password?
          </Link>
        </Typography>
      </Box>
      <span style={{ cursor: 'not-allowed', width: '100%' }}>
        <LoadingButton
          fullWidth
          size="large"
          type="submit"
          disabled={!(formik.isValid && formik.dirty)}
          variant="contained"
          sx={{
            fontSize: pxToRem(16),
          }}
        >
          Login
        </LoadingButton>
      </span>
    </Box>
  );
  return (
    <>
      <Box gap={1} display="flex" flexDirection="column" alignItems="center" sx={{ mb: 4 }}>
        <Typography variant="h1">Admin Login</Typography>
        <Typography
          variant="body1"
          sx={{ color: 'grey.primary', width: '250px', textAlign: 'center' }}
        >
          Enter your email address so you can login to your account
        </Typography>
      </Box>
      {renderForm}
    </>
  );
}
