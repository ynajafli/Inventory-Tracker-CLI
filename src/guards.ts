import type { Category, InventoryItem, Book, Food, Tool } from "./types.js"

export function isCategory(value: string): value is Category {
    return ["book", "food", "tool"].includes(value);
}

export function isBook(item: InventoryItem): item is Book {
    return item.category === "book";
}

export function isFood(item: InventoryItem): item is Food {
    return item.category === "food";
}

export function isTool(item: InventoryItem): item is Tool {
    return item.category === "tool";
}