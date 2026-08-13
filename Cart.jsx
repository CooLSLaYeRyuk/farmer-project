import React from 'react';
import { useCart } from './CartContext';
import { useNavigate } from 'react-router-dom';
import { Container, Table, Button, Card, Row, Col, InputGroup, FormControl } from 'react-bootstrap';
import api from './api';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, clearCart, total } = useCart();
    const [selectedIds, setSelectedIds] = React.useState(cart.map(i => i.id));
    const navigate = useNavigate();

    // Re-sync selectedIds if cart changes (e.g. items removed)
    React.useEffect(() => {
        const cartIds = cart.map(i => i.id);
        setSelectedIds(prev => prev.filter(id => cartIds.includes(id)));
    }, [cart]);

    const toggleSelect = (id) => {
        setSelectedIds(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    const handleCheckout = () => {
        const selectedItems = cart.filter(item => selectedIds.includes(item.id));
        if (selectedItems.length === 0) {
            alert("Please select at least one item to checkout.");
            return;
        }
        navigate('/checkout', { state: { items: selectedItems } });
    };

    const handleBuyNow = (item) => {
        navigate('/checkout', { state: { items: [item] } });
    };

    const selectedTotal = cart
        .filter(item => selectedIds.includes(item.id))
        .reduce((sum, item) => sum + (item.price * item.cartQuantity), 0);

    return (
        <Container className="my-5">
            <h2 className="mb-4 text-center fw-bold text-success">🛒 Your Shopping Cart</h2>
            {cart.length === 0 ? (
                <div className="text-center py-5">
                    <h4 className="text-muted">Your cart is empty.</h4>
                    <Button variant="success" className="mt-3 px-4" onClick={() => navigate('/')}>Continue Shopping</Button>
                </div>
            ) : (
                <Row>
                    <Col lg={8}>
                        <Card className="shadow-sm border-0 mb-4">
                            <Card.Body className="p-0">
                                <Table responsive hover className="mb-0">
                                    <thead className="bg-light">
                                        <tr>
                                            <th width="40" className="text-center">
                                                <input
                                                    type="checkbox"
                                                    checked={selectedIds.length === cart.length && cart.length > 0}
                                                    onChange={() => {
                                                        if (selectedIds.length === cart.length) setSelectedIds([]);
                                                        else setSelectedIds(cart.map(i => i.id));
                                                    }}
                                                />
                                            </th>
                                            <th>Product</th>
                                            <th>Price</th>
                                            <th className="text-center">Quantity</th>
                                            <th className="text-end">Subtotal</th>
                                            <th className="text-center">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="align-middle">
                                        {cart.map(item => (
                                            <tr key={item.id} className={selectedIds.includes(item.id) ? 'bg-light' : ''}>
                                                <td className="text-center">
                                                    <input
                                                        type="checkbox"
                                                        checked={selectedIds.includes(item.id)}
                                                        onChange={() => toggleSelect(item.id)}
                                                    />
                                                </td>
                                                <td>
                                                    <div className="fw-bold">{item.name}</div>
                                                    <small className="text-muted">Farmer: {item.farmerName || 'Local Farmer'}</small>
                                                </td>
                                                <td>₹{item.price.toFixed(2)}</td>
                                                <td>
                                                    <div className="d-flex justify-content-center align-items-center">
                                                        <Button
                                                            variant="outline-secondary"
                                                            size="sm"
                                                            onClick={() => updateQuantity(item.id, item.cartQuantity - 1)}
                                                            disabled={item.cartQuantity <= 1}
                                                        >-</Button>
                                                        <span className="mx-3 fw-bold">{item.cartQuantity} {item.unit || 'kg'}</span>
                                                        <Button
                                                            variant="outline-secondary"
                                                            size="sm"
                                                            onClick={() => updateQuantity(item.id, item.cartQuantity + 1)}
                                                            disabled={item.cartQuantity >= item.stock}
                                                        >+</Button>
                                                    </div>
                                                    {item.cartQuantity >= item.stock && (
                                                        <div className="text-center mt-1">
                                                            <small className="text-danger" style={{ fontSize: '0.7rem' }}>Max Stock Reach</small>
                                                        </div>
                                                    )}
                                                </td>
                                                <td className="text-end">₹{(item.price * item.cartQuantity).toFixed(2)}</td>
                                                <td className="text-center">
                                                    <div className="d-flex flex-column gap-1 align-items-center">
                                                        <Button variant="success" size="sm" className="rounded-pill px-3 py-1" style={{ fontSize: '0.75rem' }} onClick={() => handleBuyNow(item)}>
                                                            Buy Now
                                                        </Button>
                                                        <Button variant="link" className="text-danger p-0 small" style={{ fontSize: '0.75rem', textDecoration: 'none' }} onClick={() => removeFromCart(item.id)}>
                                                            Remove
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </Table>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col lg={4}>
                        <Card className="shadow-sm border-0 bg-light p-3">
                            <Card.Body>
                                <h4 className="fw-bold mb-4 text-success text-center">Order Summary</h4>
                                <div className="d-flex justify-content-between mb-2">
                                    <span>Selected ({selectedIds.length})</span>
                                    <span>₹{selectedTotal.toFixed(2)}</span>
                                </div>
                                <div className="d-flex justify-content-between mb-2 text-muted">
                                    <span>Delivery</span>
                                    <span className="text-success">FREE</span>
                                </div>
                                <hr />
                                <div className="d-flex justify-content-between mb-4 fw-bold fs-5">
                                    <span>Total</span>
                                    <span className="text-success">₹{selectedTotal.toFixed(2)}</span>
                                </div>
                                <Button
                                    variant="success"
                                    className="w-100 py-3 fw-bold shadow-sm"
                                    size="lg"
                                    onClick={handleCheckout}
                                >
                                    Proceed to Checkout
                                </Button>
                                <Button
                                    variant="outline-secondary"
                                    className="w-100 mt-3 border-0"
                                    onClick={() => navigate('/')}
                                >
                                    ← Back to Shop
                                </Button>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            )}
        </Container>
    );
};

export default Cart;

