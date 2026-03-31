import { isCategory } from "./guards.js";
import { ask, closeInput } from "./input.js";
import { InventoryManager } from "./InventoryManager.js";

const manager = new InventoryManager();

async function main() {
    let userChoice = "";

    do {
        userChoice = await ask(
            "\n1. add item\n" +
            "2. List items\n" +
            "3. Remove item\n" +
            "4. Search items\n" +
            "5. Show low stock\n" +
            "6. View item details\n" +
            "7. Exit\n\n"
        )

        switch (userChoice) {
            case "1":
                await addItem();
                break;
            case "2":
                manager.listItems();
                break;
            case "3":
                await removeItem();
                break;
            case "4":
                await searchItems();
                break;
            case "5":
                manager.lowStockItems();
                break;
            case "6":
                await viewItemDetails();
                break;
            case "7":
                break;
            default:
                console.log("Invalid option. PLease choose a number from 1-7.")
        }

    } while (userChoice !== "7");

    console.log("Goodybye!");
    closeInput();
}

main();

async function addItem() {
    // item name
    const itemName = await ask("Enter item name: ");
    if(itemName.trim() === "") {
        console.log("Invalid name.");
        return;
    }

    // quantity
    const quantity = Number(await ask("Enter quantity: "));
    if (isNaN(quantity) || quantity < 0 || !Number.isInteger(quantity)) {
        console.log("Invalid quantity");
        return;
    }

    // category
    const category = await ask("Enter category (book/food/tool): ");
    if (!isCategory(category)) {
        console.log("Invalid category");
        return;
    }

    // book case
    if (category === "book") {
        // author
        const author = await ask("Enter author: ");
        if (author.trim() === "") {
            console.log("Invalid author");
            return;
        }

        // number of pages
        const numberOfPages = Number(await ask("Enter number of pages: "));
        if (isNaN(numberOfPages) || numberOfPages < 1 || !Number.isInteger(numberOfPages)) {
            console.log("Invalid number of pages");
            return;
        }

        // create book
        const newItem = {
            name: itemName,
            quantity: quantity,
            category: category,
            author: author,
            pages: numberOfPages,
        }
        manager.addItem(newItem)
    }

    // food case
    if (category === "food") {
        // expiry days
        const expiryDays = Number(await ask("Enter expiry days: "));
        if (isNaN(expiryDays) || expiryDays < 0 || !Number.isInteger(expiryDays)) {
            console.log("Invalid expiry days");
            return;
        }

        // create food
        const newItem = {
            name: itemName,
            quantity: quantity,
            category: category,
            expiryDays: expiryDays,
        }
        manager.addItem(newItem);
    }

    // Tool case
    if (category === "tool") {
        // warranty months
        const warrantyMonths = Number(await ask("Enter warranty months: "));
        if (isNaN(warrantyMonths) || warrantyMonths < 0 || !Number.isInteger(warrantyMonths)) {
            console.log("Invalid warranty months");
            return;
        }

        // create tool
        const newItem = {
            name: itemName,
            quantity: quantity,
            category: category,
            warrantyMonths: warrantyMonths,
        }
        manager.addItem(newItem);
    }
}


async function removeItem() {
    const itemToRemove = Number(await ask("Enter item ID to remove: "));
    if (isNaN(itemToRemove) || itemToRemove < 1 || !Number.isInteger(itemToRemove)) {
        console.log("Invalid input for ID");
        return;
    }

    manager.removeItem(itemToRemove);
}

async function searchItems() {
    const searchTerm = await ask("Enter name to search: ");
    if (searchTerm.trim() === "") {
        console.log("Invalid search term");
        return;
    }

    manager.searchItems(searchTerm);
}

async function viewItemDetails() {
    const itemId = Number(await ask("Enter item ID to view details: "))
    if (isNaN(itemId) || itemId < 1 || !Number.isInteger(itemId)) {
        console.log("Invalid input for ID");
        return;
    }

    manager.viewItemDetails(itemId);
}