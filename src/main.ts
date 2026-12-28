// const guestbookForm = document.querySelector<HTMLFormElement>("#guestbook-form");
// const nameInput = document.querySelector<HTMLInputElement>("#name");
// const messageInput = document.querySelector<HTMLTextAreaElement>("#message");
// const entriesContainer = document.querySelector<HTMLUListElement>("#entry-list");
export {};

const guestbookEntries: GuestbookEntry[] = [];

type GuestbookEntry = {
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


createEntry("Anna", "Hej!");
createEntry("Erik", "Hur mår alla?");
createEntry("   ", "Detta ska inte fungera");

console.log(guestbookEntries);
console.log(guestbookEntries.length);
