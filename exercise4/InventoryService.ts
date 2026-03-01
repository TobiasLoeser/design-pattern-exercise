
export class InventoryService implements IOrderObserver {
    update(orderId: number) {
        console.log(`📦 Lager: Bestände für #${orderId} reserviert.`);
    }
}
