export interface Item {
    id: number;
    name: string;
    quantity: number;
    category: Category
}

export type Category = "book" | "food" | "tool"

export interface Book extends Item {
    category: "book"
    author: string;
    pages: number;
}

export interface Food extends Item {
    category: "food";
    expiryDays: number;
}

export interface Tool extends Item {
    category: "tool";
    warrantyMonths: number;
}

export type InventoryItem = Book | Food | Tool;