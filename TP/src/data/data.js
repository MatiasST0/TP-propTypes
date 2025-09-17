function initialData() {
    return [
    {
    id: 1,
    customer: 'Nicole Denise',
    items: [
    { productId: 1, name: 'Micrófono', quantity: 3, price: 42.0 },
    { productId: 2, name: ' Disco Vinilo', quantity: 1, price: 10.0 },
    ],
    status: 'pending',
    date: new Date('2025-09-01T10:00:00'),
    },
    {
    id: 2,
    customer: 'Pilar Cuevas',
    items: [
    { productId: 1, name: 'Kit de maquillaje', quantity: 1, price: 55.0 },
    ],
    status: 'shipped',
    date: new Date('2025-09-03T14:30:00'),
    },
    {
    id: 3,
    customer: 'Lionel Andrés',
    items: [
    { productId: 1, name: 'Botines', quantity: 6, price: 360.0 },
    ],
    status: 'delivered',
    date: new Date('2025-08-28T09:15:00'),
    },
    ];
    }