import React, { useState, useEffect } from 'react';
import { initCsrf } from './security/apiClient';
import { authService } from './security/authService';
import { dashboardService } from './security/dashboardService';
import AuthPortal from './ui/AuthPortal';
import DashboardUI from './ui/DashboardUI';

function App() {
    const [view, setView] = useState('login');
    const [user, setUser] = useState(null);
    const [checkingSession, setCheckingSession] = useState(true);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({ username: '', email: '', password: '', token: '', newPassword: '' });
    const [tempToken, setTempToken] = useState('');
    const [otp, setOtp] = useState('');

    const [records, setRecords] = useState([]);
    const [logs, setLogs] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [newRecord, setNewRecord] = useState({ title: '', category: '', description: '' });
    const [qrData, setQrData] = useState(null);
    const [setupOtp, setSetupOtp] = useState('');

    useEffect(() => {
        const initApp = async () => {
            await initCsrf();
            try {
                const res = await authService.getCurrentUser();
                setUser(res.data.user);
                setView('dashboard');
                loadDashboardData('');
            } catch {
                setView('login');
            } finally {
                setCheckingSession(false);
            }
        };
        initApp();
    }, []);

    const showMsg = (type, text) => {
        setMessage({ type, text });
        setTimeout(() => setMessage({ type: '', text: '' }), 6000);
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await authService.register({
                username: formData.username,
                email: formData.email,
                password: formData.password
            });
            showMsg('success', res.data.message);
            setView('login');
        } catch (err) {
            const errMsg = err.response?.data?.errors?.[0]?.msg || err.response?.data?.message || 'Registration failed';
            showMsg('error', errMsg);
        } finally {
            setLoading(false);
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await authService.login({
                username: formData.username,
                password: formData.password
            });
            if (res.data.requires2FA) {
                setTempToken(res.data.tempToken);
                setView('2fa');
                showMsg('info', res.data.message);
            } else {
                setUser(res.data.user);
                setView('dashboard');
                loadDashboardData('');
            }
        } catch (err) {
            showMsg('error', err.response?.data?.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    const handleVerify2FA = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await authService.verify2FALogin(tempToken, otp);
            setUser(res.data.user);
            setView('dashboard');
            loadDashboardData('');
        } catch (err) {
            showMsg('error', err.response?.data?.message || 'Invalid OTP');
        } finally {
            setLoading(false);
        }
    };

    const handleForgot = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await authService.forgotPassword(formData.email);
            showMsg('success', `${res.data.message} (Demo Token: ${res.data.demoToken})`);
            setFormData({ ...formData, token: res.data.demoToken });
            setView('reset');
        } catch (err) {
            showMsg('error', err.response?.data?.message || 'Error');
        } finally {
            setLoading(false);
        }
    };

    const handleReset = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await authService.resetPassword(formData.token, formData.newPassword);
            showMsg('success', res.data.message);
            setView('login');
        } catch (err) {
            showMsg('error', err.response?.data?.message || 'Reset failed');
        } finally {
            setLoading(false);
        }
    };

    const loadDashboardData = async (search = '') => {
        try {
            const [recRes, logRes] = await Promise.all([
                dashboardService.searchRecords(search),
                dashboardService.getAuditLogs()
            ]);
            setRecords(recRes.data);
            setLogs(logRes.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSearch = (e) => {
        const val = e.target.value;
        setSearchQuery(val);
        loadDashboardData(val);
    };

    const handleAddRecord = async (e) => {
        e.preventDefault();
        try {
            await dashboardService.addRecord(newRecord);
            setNewRecord({ title: '', category: '', description: '' });
            loadDashboardData(searchQuery);
            showMsg('success', 'Record sanitized and saved!');
        } catch (err) {
            showMsg('error', 'Failed to add record');
        }
    };

    const handleSetup2FA = async () => {
        try {
            const res = await authService.setup2FA();
            setQrData(res.data);
        } catch (err) {
            showMsg('error', 'Could not generate QR');
        }
    };

    const handleEnable2FA = async (e) => {
        e.preventDefault();
        try {
            const res = await authService.enable2FA(setupOtp);
            showMsg('success', res.data.message);
            setUser({ ...user, is2FAEnabled: true });
            setQrData(null);
            setSetupOtp('');
        } catch (err) {
            showMsg('error', err.response?.data?.message || 'Invalid OTP');
        }
    };

    const handleDisable2FA = async () => {
        try {
            const res = await authService.disable2FA();
            showMsg('success', res.data.message);
            setUser({ ...user, is2FAEnabled: false });
        } catch (err) {
            showMsg('error', err.response?.data?.message || 'Failed to disable 2FA');
        }
    };

    const handleLogout = async () => {
        await authService.logout();
        setUser(null);
        setView('login');
    };

    if (checkingSession) {
        return (
            <div className="min-h-screen bg-[#020c1b] flex items-center justify-center text-cyan-400 font-semibold">
                Verifying Secure Session...
            </div>
        );
    }

    if (view !== 'dashboard') {
        return (
            <AuthPortal
                view={view}
                setView={setView}
                message={message}
                loading={loading}
                formData={formData}
                setFormData={setFormData}
                otp={otp}
                setOtp={setOtp}
                handleLogin={handleLogin}
                handleRegister={handleRegister}
                handleVerify2FA={handleVerify2FA}
                handleForgot={handleForgot}
                handleReset={handleReset}
            />
        );
    }

    return (
        <DashboardUI
            user={user}
            message={message}
            records={records}
            logs={logs}
            searchQuery={searchQuery}
            handleSearch={handleSearch}
            newRecord={newRecord}
            setNewRecord={setNewRecord}
            handleAddRecord={handleAddRecord}
            qrData={qrData}
            handleSetup2FA={handleSetup2FA}
            setupOtp={setupOtp}
            setSetupOtp={setSetupOtp}
            handleEnable2FA={handleEnable2FA}
            handleDisable2FA={handleDisable2FA}
            handleLogout={handleLogout}
            loadDashboardData={loadDashboardData}
        />
    );
}

export default App;