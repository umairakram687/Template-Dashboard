/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react/display-name */
/* eslint-disable react/react-in-jsx-scope */
import { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import { useRouter } from 'src/routes/hooks';
import { pxToRem } from 'src/theme/styles';
import { NavLink } from 'react-router-dom';
import OtpInput from 'react-otp-input';
import { useFormik } from 'formik';
import { otpSchema } from 'src/formik/validations';
import { useDispatch, useSelector } from 'react-redux';
import { useOTP } from 'src/hooks/api/use-otp';
import { useResendEmailOTP } from 'src/hooks/api/use-resend-email-otp';
import { setForgetEmail } from 'src/redux/forget-email-slice';

// ----------------------------------------------------------------------

export function OTP() {
  const handleTimer = () => {
    const startTime = sessionStorage.getItem('startTime');
    const duration = sessionStorage.getItem('duration');

    if (startTime && duration) {
      const elapsed = Math.floor((Date.now() - Number(startTime)) / 1000);
      return Math.max(Number(duration) - elapsed, 0);
    }
    if (startTime) {
      return 59;
    }
    return 0;
  };

  const [timer, setTimer] = useState<number>(handleTimer);
  const [isDisable, setDisable] = useState(true);
  const { getforgetEmail } = useSelector((state: any) => state.PasswordReset);
  const { mutate, isSuccess } = useOTP();
  const { mutate: mutateResendOTP } = useResendEmailOTP();

  const router = useRouter();
  const dispatch = useDispatch();
  const formatTime = (secounds: number) => {
    const minutes = Math.floor(secounds / 60);
    const remainingSeconds = secounds % 60;
    return `${minutes}:${remainingSeconds < 10 ? `0${remainingSeconds}` : remainingSeconds}`;
  };

  const formik = useFormik({
    initialValues: {
      otp: '',
    },
    validationSchema: otpSchema,
    onSubmit: (values) => {
      mutate({ email: getforgetEmail, emailOtp: Number(values.otp) });
    },
  });
  if (isSuccess) {
    router.push('/new-password');
    dispatch(setForgetEmail(''));
  }

  function resendOTP() {
    mutateResendOTP(
      { email: getforgetEmail },
      {
        onSuccess: () => {
          setDisable(true);
          sessionStorage.setItem('startTime', Date.now().toString());
          setTimer(59);
        },
        onError: (error) => {
          console.error('Failed to resend OTP:', error);
          setDisable(false);
          setTimer(0);
        },
      }
    );
  }

  useEffect(() => {
    if (timer <= 0) {
      sessionStorage.removeItem('startTime');
      sessionStorage.removeItem('duration');
      setDisable(false);
      return () => null;
    }

    const duration = sessionStorage.getItem('duration');
    if (!duration) {
      sessionStorage.setItem('duration', timer.toString());
    }

    const interval = setInterval(() => {
      setTimer((prev) => Math.max(prev - 1, 0));
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, [timer]);

  const renderForm = (
    <Box
      display="flex"
      flexDirection="column"
      gap={2}
      component="form"
      onSubmit={formik.handleSubmit}
    >
      <OtpInput
        value={formik.values.otp}
        onChange={(value: string) => formik.setFieldValue('otp', value)}
        numInputs={6}
        inputType="number"
        inputStyle={{
          color: '#ddddd',
          borderRadius: '12px',
          border: `1px solid ${formik.errors.otp && formik.touched.otp ? '#D50133' : '#DBDBDB'}`,
          fontSize: pxToRem(22),
          fontFamily: 'lexend',
        }}
        renderInput={(props) => (
          <input
            {...props}
            className="otp-input"
            onBlur={() => {
              formik.setFieldTouched('otp', true);
              formik.validateForm();
            }}
          />
        )}
      />

      {formik.touched.otp && formik.errors.otp ? (
        <Typography variant="body1" color="primary.main">
          {formik.errors.otp}
        </Typography>
      ) : (
        <span>
          {' '}
          <br />
        </span>
      )}

      <span style={{ cursor: 'not-allowed', width: '100%' }}>
        <LoadingButton
          fullWidth
          size="large"
          type="submit"
          variant="contained"
          sx={{
            fontSize: pxToRem(16),
          }}
          disabled={!(formik.isValid && formik.dirty)}
        >
          Submit
        </LoadingButton>
      </span>
      <Box display="flex" justifyContent="center" alignItems="center" textAlign="center">
        <Typography variant="body1" fontWeight="400" sx={{ color: 'grey.primary' }}>
          Want to change email?{' '}
          <Link component={NavLink} to="/forget-password" underline="none">
            Click Here
          </Link>
        </Typography>
      </Box>
    </Box>
  );

  return (
    <>
      <Box gap={1} display="flex" flexDirection="column" sx={{ mb: 6 }}>
        <Typography variant="h1">My Code Is</Typography>
        <Box display="flex" justifyContent="space-between">
          <Box>
            <Typography variant="body1" sx={{ color: 'common.black' }}>
              {getforgetEmail || '----'}
            </Typography>
          </Box>
          <Box>
            <Box display="flex" gap="6px">
              <Typography
                component="p"
                id="timer"
                variant="body1"
                fontWeight="600"
                sx={{ color: 'primary.main' }}
              >
                {formatTime(timer)}
              </Typography>

              <Typography
                variant="body1"
                id="resendBtn"
                fontWeight="600"
                sx={{
                  color: !isDisable ? 'grey.primary' : '#C2C2C2',
                  pointer: 'cursor',
                  background: 'none',
                  border: 0,
                  cursor: !isDisable ? 'pointer' : 'not-allowed',
                }}
                onClick={!isDisable ? resendOTP : undefined}
                component="button"
              >
                Resend
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>

      {renderForm}
    </>
  );
}
