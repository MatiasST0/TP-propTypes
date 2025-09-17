function OrderStats({ total, pending, shipped, delivered }) {
    return (
    <div style={styles.statsCard}>
    <div>Total pedidos: <strong>{total}</strong></div>
    <div>Pending: {pending} • Shipped: {shipped} • Delivered: {delivered}</div>
    </div>
    );
    }
    
    
    OrderStats.propTypes = {
    total: PropTypes.number.isRequired,
    pending: PropTypes.number.isRequired,
    shipped: PropTypes.number.isRequired,
    delivered: PropTypes.number.isRequired,
    };