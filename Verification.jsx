import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from './api';
import './Auth.css';

const Verification = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [otp, setOtp] = useState('');
    const [status, setStatus] = useState('');
    const [error, setError] = useState('');

    // Fallback if accessed without state
    const username = location.state?.username || '';
    const email = location.state?.email || '';

    return (
        <div className="auth-container">
            <h2>Verify Your Email</h2>
            <div className="dashboard-section fade-in" style={{ textAlign: 'center' }}>
                <p>
                    We've sent a verification link to <strong>{email || 'your email'}</strong>.
                </p>
                <p style={{ marginTop: '15px', color: '#666' }}>
                    Please click the link in your email to enable your account.
                </p>
                <button
                    onClick={() => navigate('/login')}
                    className="btn-primary"
                    style={{ marginTop: '20px' }}
                >
                    Back to Login
                </button>
            </div>
        </div>
    );
};

export default Verification;
