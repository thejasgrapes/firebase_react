import React, { useState, useEffect } from 'react';
import { collection, addDoc, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from '../firebase/config';
import { useAuth } from '../context/AuthContext';
import { seedDatabase } from '../utils/seedData';
import { PlusCircle, Package, ClipboardList, Database, CheckCircle, Clock } from 'lucide-react';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user, isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState('products'); // 'products' or 'orders'
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState('');

  useEffect(() => {
    if (activeTab === 'orders' && isAdmin) {
      fetchOrders();
    }
  }, [activeTab, isAdmin]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      const ordersData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setOrders(ordersData);
    } catch (err) {
      console.error("Error fetching orders:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addDoc(collection(db, "products"), {
        name,
        price: parseFloat(price),
        category,
        image: image || 'https://via.placeholder.com/400',
        createdAt: new Date().toISOString()
      });
      alert("Product added!");
      setName(''); setPrice(''); setCategory(''); setImage('');
    } catch (err) {
      console.error("Error adding product:", err);
      alert("Failed to add product.");
    } finally {
      setLoading(false);
    }
  };

  const handleSeed = async () => {
    if (window.confirm("Seed the database with initial products?")) {
      setLoading(true);
      await seedDatabase();
      setLoading(false);
      alert("Seeding complete!");
    }
  };

  if (!isAdmin) {
    return (
      <div className="container" style={{ padding: '5rem', textAlign: 'center' }}>
        <h2>Access Denied</h2>
        <p>You do not have permission to view this page.</p>
      </div>
    );
  }

  return (
    <div className="admin-dashboard container">
      <header className="admin-header">
        <h1>Admin Control Panel</h1>
        <div className="admin-nav glass">
          <button 
            className={`admin-nav-btn ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            <Package size={20} /> Add Products
          </button>
          <button 
            className={`admin-nav-btn ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            <ClipboardList size={20} /> View Orders
          </button>
          <button className="admin-nav-btn" onClick={handleSeed}>
            <Database size={20} /> Seed Data
          </button>
        </div>
      </header>

      {activeTab === 'products' ? (
        <section className="admin-section glass">
          <h2><PlusCircle size={24} /> Register New Product</h2>
          <form className="admin-form" onSubmit={handleAddProduct}>
            <div className="input-group">
              <label>Product Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} required placeholder="e.g. Cyber Specs X1" />
            </div>
            <div className="grid-2">
              <div className="input-group">
                <label>Price ($)</label>
                <input type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} required placeholder="99.99" />
              </div>
              <div className="input-group">
                <label>Category</label>
                <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} required placeholder="e.g. Eyewear" />
              </div>
            </div>
            <div className="input-group">
              <label>Image URL</label>
              <input type="url" value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://unsplash.com/..." />
            </div>
            <button className="btn btn-primary btn-full" disabled={loading}>
              {loading ? 'Adding...' : 'Add Product to Catalog'}
            </button>
          </form>
        </section>
      ) : (
        <section className="admin-section">
          <h2>Recent Orders</h2>
          {loading ? <p>Loading orders...</p> : (
            <div className="orders-list">
              {orders.length === 0 ? <p>No orders yet.</p> : (
                orders.map(order => (
                  <div key={order.id} className="order-card glass">
                    <div className="order-meta">
                      <span className="order-id">#{order.id.slice(-6).toUpperCase()}</span>
                      <span className={`order-status ${order.status}`}>
                        {order.status === 'pending' ? <Clock size={14} /> : <CheckCircle size={14} />}
                        {order.status}
                      </span>
                      <span className="order-date">{new Date(order.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div className="order-user">
                      <strong>{order.userName}</strong> ({order.userEmail})
                    </div>
                    <div className="order-items">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="item-row">
                          {item.name} x {item.quantity} <span>${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="order-total">
                      Total: <span>${order.total.toFixed(2)}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </section>
      )}
    </div>
  );
};

export default AdminDashboard;
