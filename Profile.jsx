import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Toast, ToastContainer } from 'react-bootstrap';
import api from './api';
import { useAuth } from './AuthContext';

const Profile = () => {
    const { user: authUser } = useAuth();
    const [profile, setProfile] = useState({
        fullName: '',
        email: '',
        phone: '',
        address: ''
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(null);
    const [showToast, setShowToast] = useState(false);

    useEffect(() => {
        api.get('/users/profile')
            .then(res => {
                setProfile({
                    fullName: res.data.fullName || '',
                    email: res.data.email || '',
                    phone: res.data.phone || '',
                    address: res.data.address || ''
                });
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching profile", err);
                setError("Failed to load profile data.");
                setLoading(false);
            });
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProfile(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError(null);
        try {
            await api.put('/users/profile', profile);
            setShowToast(true);
        } catch (err) {
            console.error("Error updating profile", err);
            setError("Failed to update profile. Please try again.");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <Container className="my-5 text-center">
                <div className="spinner-border text-success" role="status"></div>
                <p className="mt-2 text-muted">Loading your profile...</p>
            </Container>
        );
    }

    return (
        <Container className="my-5">
            <Row className="justify-content-center">
                <Col md={8} lg={6}>
                    <Card className="shadow-lg border-0 rounded-4 overflow-hidden animate__animated animate__fadeIn">
                        <div className="bg-success py-4 text-center text-white">
                            <div className="display-4 mb-2">👤</div>
                            <h3 className="fw-bold mb-0">My Profile</h3>
                            <p className="opacity-75 small">Update your personal information</p>
                        </div>
                        <Card.Body className="p-4 p-md-5">
                            {error && <Alert variant="danger" className="rounded-3 mb-4 small">{error}</Alert>}

                            <Form onSubmit={handleSubmit}>
                                <Form.Group className="mb-4">
                                    <Form.Label className="small fw-bold text-muted text-uppercase">Full Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="fullName"
                                        value={profile.fullName}
                                        onChange={handleChange}
                                        placeholder="Enter your full name"
                                        className="py-2 rounded-3"
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-4">
                                    <Form.Label className="small fw-bold text-muted text-uppercase">Email Address</Form.Label>
                                    <Form.Control
                                        type="email"
                                        name="email"
                                        value={profile.email}
                                        onChange={handleChange}
                                        placeholder="your@email.com"
                                        className="py-2 rounded-3"
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-4">
                                    <Form.Label className="small fw-bold text-muted text-uppercase">Phone Number</Form.Label>
                                    <Form.Control
                                        type="tel"
                                        name="phone"
                                        value={profile.phone}
                                        onChange={handleChange}
                                        placeholder="Your phone number"
                                        className="py-2 rounded-3"
                                    />
                                </Form.Group>

                                <Form.Group className="mb-5">
                                    <Form.Label className="small fw-bold text-muted text-uppercase">Primary Address</Form.Label>
                                    <Form.Control
                                        as="textarea"
                                        rows={3}
                                        name="address"
                                        value={profile.address}
                                        onChange={handleChange}
                                        placeholder="Enter your full delivery address"
                                        className="py-2 rounded-3"
                                    />
                                    <Form.Text className="text-muted small">
                                        This address will be used as default for deliveries and pickup.
                                    </Form.Text>
                                </Form.Group>

                                <Button
                                    variant="success"
                                    type="submit"
                                    className="w-100 py-3 fw-bold rounded-pill shadow-sm mt-2"
                                    disabled={saving}
                                >
                                    {saving ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                            Saving Changes...
                                        </>
                                    ) : "Save Profile Details"}
                                </Button>
                            </Form>
                        </Card.Body>
                    </Card>

                    <div className="mt-4 text-center text-muted small">
                        Logged in as <span className="fw-bold">{authUser.username}</span> ({authUser.role})
                    </div>
                </Col>
            </Row>

            <ToastContainer position="bottom-center" className="p-3">
                <Toast onClose={() => setShowToast(false)} show={showToast} delay={3000} autohide className="border-0 shadow-lg rounded-4 overflow-hidden">
                    <Toast.Header closeButton={false} className="bg-success text-white border-0 py-2">
                        <strong className="me-auto">Success!</strong>
                        <small>Just now</small>
                    </Toast.Header>
                    <Toast.Body className="bg-white py-3 fs-6">
                        Profile updated successfully! ✨
                    </Toast.Body>
                </Toast>
            </ToastContainer>
        </Container>
    );
};

export default Profile;
