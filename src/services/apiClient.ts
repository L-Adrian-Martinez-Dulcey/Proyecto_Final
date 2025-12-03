// apiClient.ts
const BASE_URL = 'https://www.googleapis.com/books/v1';

export const apiClient = {
  get: async <T>(url: string): Promise<T> => {
    const res = await fetch(`${BASE_URL}${url}`);
    if (!res.ok) throw new Error(`Error ${res.status}`);
    return res.json();
  },
};