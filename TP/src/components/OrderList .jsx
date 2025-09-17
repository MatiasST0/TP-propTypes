function OrderList({ orders }) {
    if (!orders || orders.length === 0) return <div>No hay pedidos para mostrar.</div>;
    return (
    <div>
    {orders.map(order => (
    <OrderItem key={order.id} {...order} />
    ))}
    </div>
    );
    }
    
    
    OrderList.propTypes = {
    orders: PropTypes.arrayOf(OrderPropTypes).isRequired,
    };