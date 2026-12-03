import type { Module } from '@/core/types/module';
import LoginPage from './LoginPage';
import SignupPage from './SignupPage';
import ForgotPasswordPage from './ForgotPasswordPage';
import LandingPage from './LandingPage';

const authModule: Module = {
  id: 'auth',
  routes: [
    { path: '/', element: <LandingPage /> },
    { path: '/login', element: <LoginPage /> },
    { path: '/signup', element: <SignupPage /> },
    { path: '/forgot-password', element: <ForgotPasswordPage /> },
  ],
};

export default authModule;
