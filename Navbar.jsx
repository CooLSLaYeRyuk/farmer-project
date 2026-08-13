import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { useCart } from './CartContext';
import { Navbar, Nav, Container, Button, NavDropdown, Badge } from 'react-bootstrap';

const NavigationBar = () => {
    const { user, logout } = useAuth();
    const { cart } = useCart();
    const navigate = useNavigate();
    const [pulse, setPulse] = React.useState(false);

    const cartCount = cart.reduce((total, item) => total + item.cartQuantity, 0);

    React.useEffect(() => {
        if (cartCount > 0) {
            setPulse(true);
            const timer = setTimeout(() => setPulse(false), 500);
            return () => clearTimeout(timer);
        }
    }, [cartCount]);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <Navbar bg="dark" variant="dark" expand="lg" sticky="top" className="shadow-sm">
            <Container>
                <Navbar.Brand as={Link} to="/" className="fw-bold">
                    🌾 FarmerMarket
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link as={Link} to="/">Home</Nav.Link>
                        {user && user.role === 'FARMER' && (
                            <Nav.Link as={Link} to="/farmer-dashboard">Farmer Dashboard</Nav.Link>
                        )}
                        {user && user.role === 'ADMIN' && (
                            <Nav.Link as={Link} to="/admin">Admin Panel</Nav.Link>
                        )}
                    </Nav>
                    <Nav>
                        {user ? (
                            <>
                                {user.role === 'CONSUMER' && (
                                    <>
                                        <Nav.Link as={Link} to="/cart" className={`position-relative me-3 cart-link ${pulse ? 'pulse-cart' : ''}`}>
                                            🛒 Cart
                                            {cartCount > 0 && (
                                                <Badge bg="danger" pill className="position-absolute top-0 start-100 translate-middle" style={{ fontSize: '0.65rem' }}>
                                                    {cartCount}
                                                </Badge>
                                            )}
                                        </Nav.Link>
                                        <Nav.Link as={Link} to="/my-orders" className="me-3">My Orders</Nav.Link>
                                    </>
                                )}
                                <NavDropdown title={`Hi, ${user.username}`} id="user-dropdown" align="end">
                                    <NavDropdown.Item as={Link} to="/profile">👤 My Profile</NavDropdown.Item>
                                    <NavDropdown.Item as={Link} to="/bank-details">🏦 Bank Account</NavDropdown.Item>
                                    <NavDropdown.Divider />
                                    <NavDropdown.Item onClick={handleLogout} className="text-danger">Logout</NavDropdown.Item>
                                </NavDropdown>
                            </>
                        ) : (
                            <>
                                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                                <Nav.Link as={Link} to="/register">Register</Nav.Link>
                            </>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
            <style>{`
                .cart-link { transition: all 0.3s ease; }
                .pulse-cart { transform: scale(1.2); color: #91e174 !important; }
                @keyframes cart-bounce {
                    0% { transform: scale(1); }
                    50% { transform: scale(1.3); }
                    100% { transform: scale(1); }
                }
                .pulse-cart { animation: cart-bounce 0.5s ease-in-out; }
            `}</style>
        </Navbar>
    );
};

export default NavigationBar;

