export function calculateOrderTotal(price, quantity) {
    return price * quantity;
}

export function calculateOrderWithDelivery(total, deliveryCost) {
    return total + deliveryCost;
}
