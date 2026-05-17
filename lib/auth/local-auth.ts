export const localAuthStorageKey = "study-local-auth";

export function setLocalAuth(email: string) {
  localStorage.setItem(localAuthStorageKey, JSON.stringify({ email, loggedInAt: new Date().toISOString() }));
}

export function getLocalAuth() {
  const value = localStorage.getItem(localAuthStorageKey);
  return value ? (JSON.parse(value) as { email: string; loggedInAt: string }) : null;
}

export function clearLocalAuth() {
  localStorage.removeItem(localAuthStorageKey);
}
