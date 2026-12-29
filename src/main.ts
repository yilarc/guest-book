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


function createEntryElement(guestbookEntry: GuestbookEntry): HTMLLIElement {
const entryCard = document.createElement("li");

    entryCard.classList.add("entry");
    entryCard.dataset.id = guestbookEntry.id;

    const name = document.createElement("h2");
    name.classList.add("entry-author");
    name.textContent = guestbookEntry.name;

    const message = document.createElement("p");
    message.classList.add("entry-message");
    message.textContent = guestbookEntry.message;

        // Created date 

    const createdDate = document.createElement("p");

    createdDate.classList.add("entry-date");

    const formattedDate =
        new Date(guestbookEntry.createdAt)
            .toLocaleDateString("sv-SE");

    createdDate.textContent = `Created: ${formattedDate}`;

    entryCard.append(name, message, createdDate);

    return entryCard;

}

function renderEntries (
    entryList: GuestbookEntry[] = guestbookEntries
): void {
        
    const entriesListElement = document.querySelector<HTMLUListElement>("#entry-list");
    if (!entriesListElement) {
    throw new Error("Kunde inte hitta #entry-list i DOM:en");}
        
    const emptyState = 
        document.querySelector<HTMLElement>("#empty-state");

    const entryCountElement =
        document.querySelector<HTMLElement>("#entry-count");

    if (!entriesListElement || !entryCountElement || !emptyState) {
        return;
    }

    entriesListElement.replaceChildren();

    const entryCount = getEntryCount(entryList);

        entryCountElement.textContent = String(entryCount);

        emptyState.hidden = entryCount !== 0;

    entryList.forEach((guestbookEntry) => {
        const entryCard = createEntryElement(guestbookEntry);
        entriesListElement.append(entryCard);
    })

}

createEntry("Anna", "Hej!");
createEntry("Erik", "Hur mår alla?");
createEntry("   ", "Detta ska inte fungera");

renderEntries();