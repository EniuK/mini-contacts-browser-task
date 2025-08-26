import { Contact } from "../types/types";
const contactsData = require("../contacts/contacts.json");

export async function fetchContacts(): Promise<Contact[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(contactsData as Contact[]);
    }, 500);
  });
}
