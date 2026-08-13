import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from './api';
import { useAuth } from './AuthContext';
import './Dashboard.css';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=200&auto=format&fit=crop';

const AdminDashboard = () => {
    const [users, setUsers] = useState([]);
    const [orders, setOrders] = useState([]);
    const [products, setProducts] = useState([]);
    const [view, setView] = useState('users'); // 'users', 'orders', or 'products'
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        console.log("AdminDashboard Mount - User:", user);
        if (!user) {
            console.warn("No user found in AdminDashboard, redirecting to login...");
            navigate('/login');
            return;
        }
        if (user.role !== 'ADMIN') {
            console.warn("User is not ADMIN (Role:", user.role, "), redirecting to home...");
            navigate('/');
            return;
        }
        fetchUsers();
        fetchOrders();
        fetchProducts();
    }, [user, navigate]);

    const fetchUsers = async () => {
        try {
            const response = await api.get('/admin/users');
            setUsers(response.data);
        } catch (error) {
            console.error('Error fetching users', error);
        }
    };

    const fetchOrders = async () => {
        try {
            const response = await api.get('/admin/orders');
            setOrders(response.data);
        } catch (error) {
            console.error('Error fetching orders', error);
        }
    };

    const fetchProducts = async () => {
        try {
            const response = await api.get('/admin/products');
            setProducts(response.data);
        } catch (error) {
            console.error('Error fetching products', error);
        }
    };

    const handleDeleteUser = async (userId) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                await api.delete(`/admin/users/${userId}`);
                fetchUsers();
            } catch (error) {
                console.error('Error deleting user', error);
                alert('Failed to delete user.');
            }
        }
    };

    if (!user) {
        return (
            <div className="dashboard-container" style={{ textAlign: 'center', padding: '50px' }}>
                <h2 style={{ color: '#e74c3c' }}>Access Denied</h2>
                <p>No user session found. Please <a href="/login">Login</a>.</p>
            </div>
        );
    }

    if (user.role !== 'ADMIN') {
        return (
            <div className="dashboard-container" style={{ textAlign: 'center', padding: '50px' }}>
                <h2 style={{ color: '#e74c3c' }}>Insufficient Permissions</h2>
                <p>You are logged in as <strong>{user.username}</strong> with role: <strong>{user.role}</strong>.</p>
                <p>Only users with the (ADMIN) role can access this panel.</p>
                <button onClick={() => navigate('/')} className="btn-add-product" style={{ width: 'auto', padding: '10px 20px' }}>
                    Go to Home
                </button>
            </div>
        );
    }

    return (
        <div className="dashboard-container">
            <h2>Admin Control Center</h2>

            <div className="admin-controls" style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
                <button onClick={() => setView('users')} className={view === 'users' ? 'btn-add-product' : 'btn-delete'}>User Management</button>
                <button onClick={() => setView('products')} className={view === 'products' ? 'btn-add-product' : 'btn-delete'}>Product Monitoring</button>
                <button onClick={() => setView('orders')} className={view === 'orders' ? 'btn-add-product' : 'btn-delete'}>Transaction History</button>
            </div>

            {view === 'users' && (
                <div className="dashboard-section fade-in">
                    <h3>All Registered Users</h3>
                    <div className="table-responsive">
                        <table className="products-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Username</th>
                                    <th>FullName</th>
                                    <th>Role</th>
                                    <th>Email</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map(u => (
                                    <tr key={u.id}>
                                        <td>{u.id}</td>
                                        <td>{u.username}</td>
                                        <td>{u.fullName || 'N/A'}</td>
                                        <td><span className={`status-badge ${(u.role || 'CONSUMER').toLowerCase() === 'admin' ? 'confirmed' : 'pending'}`}>{u.role || 'CONSUMER'}</span></td>
                                        <td>{u.email || 'No Email'}</td>
                                        <td>
                                            {u.username !== user.username && (
                                                <button onClick={() => handleDeleteUser(u.id)} className="btn-delete" style={{ padding: '0.4rem 0.8rem' }}>Delete</button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {view === 'products' && (
                <div className="dashboard-section fade-in">
                    <h3>Global Product Catalog</h3>
                    <div className="table-responsive">
                        <table className="products-table">
                            <thead>
                                <tr>
                                    <th>Image</th>
                                    <th>Name</th>
                                    <th>Farmer</th>
                                    <th>Price</th>
                                    <th>Stock</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.map(p => (
                                    <tr key={p.id}>
                                        <td>
                                            <img
                                                src={p.imageUrl}
                                                alt={p.name}
                                                className="table-img"
                                                onError={(e) => { e.target.src = FALLBACK_IMAGE; }}
                                            />
                                        </td>
                                        <td>{p.name}</td>
                                        <td>{p.farmer?.username || 'Unknown'}</td>
                                        <td>₹{p.price}</td>
                                        <td>{p.quantity} kg</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {view === 'orders' && (
                <div className="dashboard-section fade-in">
                    <h3>Global Order Logs</h3>
                    <div className="table-responsive">
                        <table className="products-table">
                            <thead>
                                <tr>
                                    <th>Order ID</th>
                                    <th>Consumer</th>
                                    <th>Total Amount</th>
                                    <th>Status</th>
                                    <th>Date Placed</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map(order => (
                                    <tr key={order.id}>
                                        <td>#{order.id}</td>
                                        <td>{order.consumer?.username || 'Deleted User'}</td>
                                        <td>₹{(order.totalAmount || 0).toFixed(2)}</td>
                                        <td><span className={`status-badge ${(order.status || 'PENDING').toLowerCase()}`}>{order.status || 'PENDING'}</span></td>
                                        <td>{order.createdAt ? new Date(order.createdAt).toLocaleString() : 'N/A'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
