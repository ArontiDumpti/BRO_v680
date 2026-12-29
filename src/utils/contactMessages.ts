export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  createdAtIso: string;
  read: boolean;
}

const STORAGE_KEY = 'black_rooster_contact_messages_v1';
export const CONTACTS_UPDATED_EVENT = 'black-rooster-contacts-updated';

export function loadContactMessages(): ContactMessage[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as ContactMessage[];
  } catch {
    return [];
  }
}

function persistMessages(messages: ContactMessage[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    window.dispatchEvent(new Event(CONTACTS_UPDATED_EVENT));
  } catch {
    // Ignore storage quota / private mode failures
  }
}

export function addContactMessage(input: {
  name: string;
  email: string;
  topic: string;
  message: string;
}): ContactMessage {
  const entry: ContactMessage = {
    id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: input.name.trim(),
    email: input.email.trim(),
    topic: input.topic.trim(),
    message: input.message.trim(),
    createdAtIso: new Date().toISOString(),
    read: false,
  };
  const next = [entry, ...loadContactMessages()];
  persistMessages(next);
  return entry;
}

export function toggleContactMessageRead(id: string): ContactMessage[] {
  const next = loadContactMessages().map((item) =>
    item.id === id ? { ...item, read: !item.read } : item
  );
  persistMessages(next);
  return next;
}

export function deleteContactMessage(id: string): ContactMessage[] {
  const next = loadContactMessages().filter((item) => item.id !== id);
  persistMessages(next);
  return next;
}

export function clearContactMessages(): ContactMessage[] {
  persistMessages([]);
  return [];
}
