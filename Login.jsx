import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { Container, Form, Button, Card, Alert } from 'react-bootstrap';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const loggedInUser = await login(username, password);
            if (loggedInUser.role === 'ADMIN') {
                navigate('/admin');
            } else if (loggedInUser.role === 'FARMER') {
                navigate('/farmer-dashboard');
            } else {
                navigate('/');
            }
        } catch (err) {
            console.error('Login error:', err.response?.data);
            const message = err.response?.data?.message || 'Invalid username or password';
            setError(message);
        }
    };

    return (
        <Container className="d-flex align-items-center justify-content-center" style={{ minHeight: '80vh' }}>
            <Card className="shadow-sm border-0" style={{ maxWidth: '400px', width: '100%' }}>
                <Card.Body className="p-4">
                    <h2 className="text-center mb-4 fw-bold text-success">Login</h2>
                    {error && <Alert variant="danger">{error}</Alert>}
                    <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-3">
                            <Form.Label>Username</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Enter username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-4">
                            <Form.Label>Password</Form.Label>
                            <Form.Control
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </Form.Group>
                        <Button variant="success" type="submit" className="w-100 fw-bold py-2">
                            Login
                        </Button>
                    </Form>
                    <div className="text-center mt-3 small text-muted">
                        Don't have an account? <Button variant="link" className="p-0 text-success" onClick={() => navigate('/register')}>Register</Button>
                    </div>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default Login;

