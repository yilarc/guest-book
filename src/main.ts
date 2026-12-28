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

    // console.log(guestbookEntry.name, guestbookEntry.message);

    return guestbookEntry;
}

function getEntriesCount(
    entryList: GuestbookEntry[] = guestbookEntries
): number {
    return entryList.length;
}

// Nytt element i html
const entriesContainer = document.querySelector<HTMLUListElement>("#entry-list");
    if (!entriesContainer) {
    throw new Error("Kunde inte hitta #entry-list i DOM:en");
}


function createEntryCard(guestbookEntry: GuestbookEntry): HTMLLIElement {
const entryCard = document.createElement("li");

    entryCard.classList.add("entry-list");
    entryCard.dataset.id = guestbookEntry.id;

    const header = document.createElement("div");
    // header.classList.add("entry-header");

    const content = document.createElement("div");

    const name = document.createElement("h3");
    name.classList.add("entry-author");
    name.textContent = guestbookEntry.name;

    const message = document.createElement("p");
    message.classList.add("entry-message");
    message.textContent = guestbookEntry.message;

    content.append(name, message);
    header.append(content);

    entryCard.append(header);

        // Created date

    const createdDate = document.createElement("p");

    createdDate.classList.add("entry-date");

    const formattedDate =
        new Date(guestbookEntry.createdAt)
            .toLocaleDateString("sv-SE");

    createdDate.textContent =
        `Created: ${formattedDate}`;

    entryCard.append(createdDate);

    return entryCard;

}

function renderEntries (
    entryList: GuestbookEntry[] = guestbookEntries
): void {
    const entryListElement = 
        document.querySelector("#entry-list");
        
    const emptyState = 
        document.querySelector<HTMLElement>("#empty-state");

        if (!entryListElement || !emptyState) {
            return;
        }

    const entryCountElement =
        document.querySelector<HTMLElement>("#entry-count");
    
        if (!entryListElement || !entryCountElement || !emptyState) {
            return;
        }

    entryListElement.replaceChildren();

    const entryCount = getEntriesCount(entryList);

        entryCountElement.textContent =
            entryCount === 1
                ? "1"
                : `${entryCount}`;

        emptyState.hidden = entryCount !== 0;

        if (entryCount === 0) {
            if (getEntriesCount() === 0) {
                emptyState.textContent =
                    "No tasks available.";
            } else {
                emptyState.textContent =
                    "No tasks match your search or filters.";
            }
        } 

    entryList.forEach((guestbookEntry) => {
        const entryCard = createEntryCard(guestbookEntry);
        entryListElement.append(entryCard);
    })

}

createEntry("Anna", "Hej!");
createEntry("Erik", "Hur mår alla?");

renderEntries();







// const listItem = document.createElement("li");
// const heading = document.createElement("h3");
// heading.textContent = "Anna";
// listItem.append(heading);
// entriesContainer.append(listItem);

// Skapa, skriva ut
// createEntry("Anna", "Hej!");
// createEntry("Erik", "Hur mår alla?");
// createEntry("   ", "Detta ska inte fungera");

// console.log(guestbookEntries);
// console.log(guestbookEntries.length);