import React, { useState, useMemo } from 'react';
import PropTypes from 'prop-types';

export default function App() {
  const [orders, setOrders] = useState(initialData());
  const [filter, setFilter] = useState('all');
  
  
  function handleAdd(orderData) {
  const nextId = orders.length ? Math.max(...orders.map(o => o.id)) + 1 : 1;
  const newOrder = {
  id: nextId,
  customer: orderData.customer,
  items: orderData.items,
  status: orderData.status || 'pending',
  date: orderData.date || new Date(),
  };
  setOrders([newOrder, ...orders]);
  }
  
  
  const filtered = useMemo(() => {
  if (filter === 'all') return orders;
  return orders.filter(o => o.status === filter);
  }, [orders, filter]);
  
  
  const stats = useMemo(() => {
  const total = orders.length;
  const pending = orders.filter(o => o.status === 'pending').length;
  const shipped = orders.filter(o => o.status === 'shipped').length;
  const delivered = orders.filter(o => o.status === 'delivered').length;
  return { total, pending, shipped, delivered };
  }, [orders]);
  
  
  return (
  <div style={styles.container}>
  <h1>MailAméricas - Gestión de Pedidos</h1>
  
  
  <div style={styles.topRow}>
  <OrderFilter filter={filter} onChange={setFilter} />
  <OrderStats {...stats} />
  </div>
  
  
  <div style={styles.mainRow}>
  <div style={styles.leftCol}>
  <h2>Pedidos</h2>
  <OrderList orders={filtered} />
  </div>
  <div style={styles.rightCol}>
  <NewOrderForm onAdd={handleAdd} />
  </div>
  </div>
  </div>
  );
  }