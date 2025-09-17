import React, { useState, useMemo } from 'react';
import PropTypes from 'prop-types';

function OrderItem({ id, customer, items, status, date }) {
    <td style={{ textAlign: 'right' }}>{(it.quantity * it.price).toFixed(2)}</td>
    </tr>
    ))}
    </tbody>
    <tfoot>
    <tr>
    <td colSpan={3} style={{ textAlign: 'right' }}><strong>Total:</strong></td>
    <td style={{ textAlign: 'right' }}><strong>{total.toFixed(2)}</strong></td>
    </tr>
    </tfoot>
    </table>
    </div>
    );
    }
    
    
    OrderItem.propTypes = {
    id: PropTypes.number.isRequired,
    customer: function (props, propName, componentName) {
    const val = props[propName];
    if (!val) return new Error(`${componentName}: '${propName}' is required.`);
    if (typeof val !== 'string') return new Error(`${componentName}: '${propName}' must be a string.`);
    if (val.trim().length < 3) return new Error(`${componentName}: '${propName}' must have at least 3 characters.`);
    return null;
    },
    items: PropTypes.arrayOf(PropTypes.shape(orderItemShape)).isRequired,
    status: PropTypes.oneOf(['pending', 'shipped', 'delivered']),
    date: PropTypes.instanceOf(Date),
    };
    
    
    OrderItem.defaultProps = {
    status: 'pending',
    date: new Date(),
    };