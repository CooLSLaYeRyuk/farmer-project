import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import api from './api';
import './Auth.css';

const EmailVerification = () => {
    const [searchParams] = useSearchParams();
    const [status, setStatus] = useState('Verifying your email...');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const token = searchParams.get('token');

    useEffect(() => {
        const verify = async () => {
            if (!token) {
                setError('No verification token found.');
                return;
            }
            try {
                await api.post(`/auth/verify-email?token=${token}`);
                setStatus('Email verified successfully! Redirecting to login...');
                setTimeout(() => navigate('/login'), 3000);
            } catch (err) {
                const msg = err.response?.data?.message || err.response?.data || 'Verification failed. The link may be expired or invalid.';
                setError(msg);
            }
        };
        verify();
    }, [token, navigate]);

    return (
        <div className="auth-container">
            <h2>Email Verification</h2>
            {!error ? (
                <div className="status-badge confirmed" style={{ padding: '20px', display: 'block' }}>
                    {status}
                </div>
            ) : (
                <div className="error" style={{ padding: '20px' }}>
                    {error}
                </div>
            )}
            <div style={{ marginTop: '20px', textAlign: 'center' }}>
                <button onClick={() => navigate('/login')} className="btn-secondary">Go to Login</button>
            </div>
        </div>
    );
};

export default EmailVerification;
