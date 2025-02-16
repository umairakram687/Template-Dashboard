import { useDispatch } from 'react-redux';
import { setAuthUser } from 'src/redux/auth-slice';
import { useRouter } from 'src/routes/hooks';
import { notify } from './toaster';

export const LogoutUser = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  localStorage.removeItem('token');
  sessionStorage.removeItem('token');
  dispatch(setAuthUser(false));
  notify('success', 'Logout successfull');
  router.push('/sign-in');
};
