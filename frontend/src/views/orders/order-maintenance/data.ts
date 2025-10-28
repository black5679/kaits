export type Order = {
    id: string;
    orderDate: string;
    customerId: string;
    details: OrderDetail[]
}

export type OrderDetail = {
    id: string;
    productId: string;
    description: string;
    quantity: number;
    unitPrice: number;
    subtotal: number;
}