// const guestbookForm = document.querySelector<HTMLFormElement>("#guestbook-form");
// const nameInput = document.querySelector<HTMLInputElement>("#name");
// const messageInput = document.querySelector<HTMLTextAreaElement>("#message");
// export {};



interface GuestbookEntry {
    id: string;
    name: string;
    message: string;
    createdAt: string;
}

const guestbookEntries: GuestbookEntry[] = [];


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

function getEntryCount(
    entryList: GuestbookEntry[] = guestbookEntries
): number {
    return entryList.length;
}

// Nytt element i html
const entriesListElement = document.querySelector<HTMLUListElement>("#entry-list");
    if (!entriesListElement) {
    throw new Error("Kunde inte hitta #entry-list i DOM:en");
}
        
const emptyState = 
    document.querySelector<HTMLElement>("#empty-state");

const entryCountElement =
    document.querySelector<HTMLElement>("#entry-count");


function createEntryElement(guestbookEntry: GuestbookEntry): HTMLLIElement {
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
        
    if (!entriesListElement || !entryCountElement || !emptyState) {
        return;
    }

    entriesListElement.replaceChildren();

    const entryCount = getEntryCount(entryList);

        entryCountElement.textContent =
            entryCount === 1
                ? "1"
                : `${entryCount}`;

        emptyState.hidden = entryCount !== 0;

    entryList.forEach((guestbookEntry) => {
        const entryCard = createEntryElement(guestbookEntry);
        entriesListElement.append(entryCard);
    })

}

createEntry("Anna", "Hej!");
// createEntry("Erik", "Hur mår alla?");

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