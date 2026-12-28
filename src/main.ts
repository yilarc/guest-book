// const guestbookForm = document.querySelector<HTMLFormElement>("#guestbook-form");
// const nameInput = document.querySelector<HTMLInputElement>("#name");
// const messageInput = document.querySelector<HTMLTextAreaElement>("#message");


export {};

const guestbookEntries: GuestbookEntry[] = [];

interface GuestbookEntry {
    id: string;
    name: string;
    message: string;
    createdAt: string;
}

// Validate entry is not empty
function validateEntry (
    name: string,
    message: string
): boolean {
    if (name.trim() === "" || message.trim() === "") {
    console.log("Name or Message can't be empty!");
    return false;
    }

    return true;
}

// Create new entry
function createEntry (
    name: string,
    message: string,
): GuestbookEntry | undefined {
    if (!validateEntry(name, message)) {
        return undefined;
    }

    const guestbookEntry: GuestbookEntry = {
        id: crypto.randomUUID(),
        name: name.trim(), 
        message: message.trim(),
        createdAt: new Date().toISOString()
    };

    guestbookEntries.push(guestbookEntry);

    console.log(`${guestbookEntry.name}`)

    return guestbookEntry;
}

// Nytt element i html
const entriesContainer = document.querySelector<HTMLUListElement>("#entry-list");
    if (!entriesContainer) {
    throw new Error("Kunde inte hitta #entry-list i DOM:en");
}

const listItem = document.createElement("li");
const heading = document.createElement("h3");
heading.textContent = "Anna";
listItem.append(heading);
entriesContainer.append(listItem);

// Skapa, skriva ut
createEntry("Anna", "Hej!");
createEntry("Erik", "Hur mår alla?");
createEntry("   ", "Detta ska inte fungera");

console.log(guestbookEntries);
console.log(guestbookEntries.length);
