import type { ScreenRegistryConfig } from '../navigation/types';

import HomeScreen from './chat/HomeScreen';
import LoginScreen from './auth/LoginScreen';
import ProfileScreen from './chat/ProfileScreen';
import RegisterScreen from './auth/RegisterScreen';
import SessionsScreen from './chat/SessionsScreen';

export const screenRegistry: ScreenRegistryConfig = {
  auth: [
    {
      name: 'Login',
      component: LoginScreen,
    },
    {
      name: 'Register',
      component: RegisterScreen,
    },
  ],
  main: [
    {
      name: 'Home',
      component: HomeScreen,
    },
    {
      name: 'Profile',
      component: ProfileScreen,
    },
    {
      name: 'Sessions',
      component: SessionsScreen,
    },
  ],
};

export { LoginScreen, RegisterScreen, HomeScreen, ProfileScreen, SessionsScreen };

