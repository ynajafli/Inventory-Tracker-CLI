import type { InventoryItem } from "./types.js";
import { isBook, isFood, isTool } from "./guards.js";

export class InventoryManager {
    private items: InventoryItem[] = []
    private nextId = 1;

    private generateId() {
        return this.nextId++;
    }

    public addItem(item: Omit<InventoryItem, "id">) {
        const newItem = { ...item, id: this.generateId() };
        this.items.push(newItem as InventoryItem);

        console.log("succesfully added " + item.name);
    }

    public listItems() {
        if (this.items.length > 0) {
            this.items.forEach(
                (item) => console.log(`[${item.id}] ${item.name} (${item.category}) - Qty: ${item.quantity}`)
            );
        } else {
            console.log("Inventory is empty");
        }
    }

    public removeItem(itemId: number) {
        const index = this.items.findIndex(item => item.id === itemId);

        if (index === -1) {
            console.log("Item not found");
            return;
        }

        this.items.splice(index, 1);
        console.log("Item removed successfully");
    }

    public searchItems(searchTerm: string) {
        let count = 0;
        this.items.forEach((item) => {
            if (item.name.toLowerCase().includes(searchTerm.toLowerCase())) {
                console.log(`[${item.id}] ${item.name} (${item.category}) - Qty: ${item.quantity}`)
                count++;
            }
        });
        if (count === 0) console.log("No matching items found");
    }

    public lowStockItems() {
        if (this.items.length === 0) {
            console.log("Inventory is empty") 
            return;
        }
        
        let count = 0;
        this.items.forEach((item) => {
            if (item.quantity <=3) {
                console.log(`[${item.id}] ${item.name} (${item.category}) - Qty: ${item.quantity}`)
                count++;
            }
        });
        if (count === 0) console.log("No low stock items");
    }

    public viewItemDetails(itemId: number) {
        const item = this.items.find(item => item.id === itemId);
        
        if (!item) {
            console.log("Item not found");
            return;
        }

        if (isBook(item)) {
            console.log(
            `ID: ${item.id}
            Name: ${item.name}
            Category: ${item.category}
            Quantity: ${item.quantity}
            Author: ${item.author}
            Pages: ${item.pages}`
            );
            return;
        }

        if (isFood(item)) {
            console.log(
            `ID: ${item.id}
            Name: ${item.name}
            Category: ${item.category}
            Quantity: ${item.quantity}
            Expiry days: ${item.expiryDays}`
            );
            return;
        }

        if (isTool(item)) {
            console.log(
            `ID: ${item.id}
            Name: ${item.name}
            Category: ${item.category}
            Quantity: ${item.quantity}
            Warranty months: ${item.warrantyMonths}`
            );
            return;
        }        
    }
}