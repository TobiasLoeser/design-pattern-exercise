export class OrderService {
    private observers: IOrderObserver[] = [];

    // Methode zum Registrieren neuer Interessenten
    public addObserver(observer: IOrderObserver) {
        this.observers.push(observer);
    }

    createOrder(id: number) {
        console.log(`--- Neue Bestellung #${id} wird verarbeitet ---`);
        this.observers.forEach(observer => observer.update(id));
    }
}
