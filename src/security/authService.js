import api from './apiClient';

export const validatePasswordStrength = (pwd) => {
    let score = 0;
    if (!pwd) return { score: 0, label: '', color: 'bg-slate-200', text: '' };
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[@$!%*?&#]/.test(pwd)) score++;

    if (score <= 1) return { score: 25, label: 'Weak', color: 'bg-rose-500', text: 'text-rose-500' };
    if (score === 2) return { score: 50, label: 'Fair', color: 'bg-amber-500', text: 'text-amber-500' };
    if (score === 3) return { score: 75, label: 'Good', color: 'bg-sky-500', text: 'text-sky-500' };
    return { score: 100, label: 'Strong', color: 'bg-teal-500', text: 'text-teal-500' };
};

export const authService = {
    getCurrentUser: () => api.get('/auth/me'),
    register: (data) => api.post('/auth/register', data),
    login: (data) => api.post('/auth/login', data),
    verify2FALogin: (tempToken, otp) => api.post('/auth/2fa/verify-login', { tempToken, otp }),
    setup2FA: () => api.post('/auth/2fa/setup'),
    enable2FA: (token) => api.post('/auth/2fa/enable', { token }),
    disable2FA: () => api.post('/auth/2fa/disable'),
    forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
    resetPassword: (token, newPassword) => api.post('/auth/reset-password', { token, newPassword }),
    logout: () => api.post('/auth/logout')
};