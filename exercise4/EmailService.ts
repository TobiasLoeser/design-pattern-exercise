export class EmailService implements IOrderObserver {
    update(orderId: number) {
        console.log(`📧 Email: Bestellung #${orderId} bestätigt.`);
    }
}
