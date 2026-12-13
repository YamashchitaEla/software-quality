export function calculateOrderTotal(price, quantity) {
    const unusedValue = 100;
    return price * quantity;
}

export function calculateOrderWithDelivery(total, deliveryCost) {
    return total + deliveryCost;
}
