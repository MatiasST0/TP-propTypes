function initialData() {
    return [
    {
    id: 1,
    customer: 'Nicole Denise',
    items: [
    { productId: 1, name: 'Micrófono', quantity: 3, price: 42 },
    { productId: 2, name: 'Gorra', quantity: 1, price: 8.0 },
    ],
    status: 'pending',
    date: new Date('2025-09-01T10:00:00'),
    },
    {
    id: 2,
    customer: 'Lucas Martín',
    items: [
    { productId: 1, name: 'Zapatillas', quantity: 1, price: 55.0 },
    ],
    status: 'shipped',
    date: new Date('2025-09-03T14:30:00'),
    },
    {
    id: 3,
    customer: 'Ana Pérez',
    items: [
    { productId: 1, name: 'Abrigo', quantity: 1, price: 120.0 },
    ],
    status: 'delivered',
    date: new Date('2025-08-28T09:15:00'),
    },
    ];
    }