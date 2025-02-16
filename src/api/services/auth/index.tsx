import { EmailOTPTypes, ForgetRequestTypes, LoginRequestTypes, ResetPasswordTypes, ResponseTypes, UserProfileTypes } from 'src/types';
import { callApi } from '../../base';

export const authLoginUser = async (vars: LoginRequestTypes): Promise<ResponseTypes> => {
  const response = await callApi(
    `/auth/login`,
    'POST',
    { email: vars?.email, password: vars?.password },
    {}
  );
 
  if (vars.remember) {
    localStorage.setItem('token', response.token);
  } else {
    sessionStorage.setItem('token', response.token);
  }

  return response;
};

export const authForgetPassowrd = async (vars: ForgetRequestTypes): Promise<ResponseTypes> => {
  const response = await callApi(`/auth/forgot-password`, 'POST', { email: vars?.email }, {});
  return response;
};
export const authActiveEmail = async (vars: ForgetRequestTypes): Promise<ResponseTypes> => {
  const response = await callApi(`/auth/activate-email`, 'POST', { ...vars }, {});

  return response;
};
export const authUserProfile = async (vars: UserProfileTypes): Promise<ResponseTypes> => {
  const response = await callApi(`/auth/update-profile`, 'POST', {...vars}, {}, {
    headers: {
      'Content-Type': 'multipart/form-data',
    }
  });
  return response;
};
export const authRestPassword = async (vars: ResetPasswordTypes): Promise<ResponseTypes> => {
  const response = await callApi(`/auth/reset-password`, 'POST', { ...vars }, {});
  return response;
};
export const authResendOTP = async (vars: EmailOTPTypes): Promise<ResponseTypes> => {
  const response = await callApi(`/auth/resend-email-otp`, 'POST', { ...vars }, {});
  return response;
};


