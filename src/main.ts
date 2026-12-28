// const guestbookForm = document.querySelector<HTMLFormElement>("#guestbook-form");
// const nameInput = document.querySelector<HTMLInputElement>("#name");
// const messageInput = document.querySelector<HTMLTextAreaElement>("#message");
// const entriesContainer = document.querySelector<HTMLUListElement>("#entry-list");
export {};

const guestbookEntries: GuestbookEntry[] = [];

interface GuestbookEntry{
    id: string;
    name: string;
    message: string;
    createdAt: string;
}

const guestbookEntry1: GuestbookEntry = {
    id: crypto.randomUUID(),
    name: "Anna", 
    message: "Hej!",
    createdAt: new Date().toISOString()
}

const guestbookEntry2: GuestbookEntry = {
    id: crypto.randomUUID(),
    name: "Erik", 
    message: "Hej från Erik!",
    createdAt: new Date().toISOString()
};
guestbookEntries.push(guestbookEntry1);
guestbookEntries.push(guestbookEntry2);

console.log(guestbookEntries);
console.log(guestbookEntries.length);
