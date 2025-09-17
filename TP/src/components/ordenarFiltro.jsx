function OrderFilter({ filter, onChange }) {
    return (
    <div style={styles.filterRow}>
    <label>
    Filtrar por estado:{' '}
    <select value={filter} onChange={e => onChange(e.target.value)}>
    <option value="all">Todos</option>
    <option value="pending">pending</option>
    <option value="shipped">shipped</option>
    <option value="delivered">delivered</option>
    </select>
    </label>
    </div>
    );
    }
    
    
    OrderFilter.propTypes = {
    filter: PropTypes.oneOf(['all', 'pending', 'shipped', 'delivered']),
    onChange: PropTypes.func.isRequired,
    };
    
    
    OrderFilter.defaultProps = {
    filter: 'all',
    };