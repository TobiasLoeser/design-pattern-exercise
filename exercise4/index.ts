import { EmailService } from "./emailService";
import { InventoryService } from "./inventoryService";
import { OrderService } from "./orderService";

// Ausführung
const shop = new OrderService();
shop.addObserver(new EmailService());
shop.addObserver(new InventoryService());
shop.createOrder(101);