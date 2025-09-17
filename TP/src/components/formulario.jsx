function NewOrderForm({ onAdd }) {
    const [price, setPrice] = useState(0);
    
    
    function addItem() {

    if (!productName.trim()) return alert('Nombre de producto requerido');
    if (quantity <= 0) return alert('La cantidad debe ser > 0');
    if (price <= 0) return alert('El precio debe ser > 0');
    
    
    const nextId = items.length ? Math.max(...items.map(i => i.productId)) + 1 : 1;
    setItems([...items, { productId: nextId, name: productName, quantity: Number(quantity), price: Number(price) }]);
    setProductName(''); setQuantity(1); setPrice(0);
    }
    
    
    function submit(e) {
    e.preventDefault();
    if (customer.trim().length < 3) return alert('El nombre del cliente debe tener al menos 3 caracteres');
    if (items.length === 0) return alert('Agrega al menos un item');
    
    
    onAdd({ customer: customer.trim(), items, status, date: new Date() });
    // reset
    setCustomer(''); setItems([]); setStatus('pending');
    }
    
    
    return (
    <form onSubmit={submit} style={styles.formCard}>
    <h3>Agregar nuevo pedido</h3>
    <div style={styles.formRow}>
    <label>Cliente: <input value={customer} onChange={e => setCustomer(e.target.value)} /></label>
    <label>Estado:
    <select value={status} onChange={e => setStatus(e.target.value)}>
    <option value="pending">pending</option>
    <option value="shipped">shipped</option>
    <option value="delivered">delivered</option>
    </select>
    </label>
    </div>
    
    
    <div style={{ marginTop: 8 }}>
    <strong>Agregar item</strong>
    <div style={styles.formRow}>
    <input placeholder="Producto" value={productName} onChange={e => setProductName(e.target.value)} />
    <input type="number" min={1} value={quantity} onChange={e => setQuantity(Number(e.target.value))} style={{ width: 80 }} />
    <input type="number" min={0} step={0.01} value={price} onChange={e => setPrice(Number(e.target.value))} style={{ width: 100 }} />
    <button type="button" onClick={addItem}>Añadir item</button>
    </div>
    
    
    <ul>
    {items.map(it => (
    <li key={it.productId}>{it.name} — {it.quantity} x {it.price.toFixed(2)}</li>
    ))}
    </ul>
    </div>
    
    
    <div style={{ marginTop: 10 }}>
    <button type="submit">Crear pedido</button>
    </div>
    </form>
    );
    }
    
    
    NewOrderForm.propTypes = {
    onAdd: PropTypes.func.isRequired,
    };