import type { MenuProduct } from '../../types';

interface MenuApiResponse {
  products: MenuProduct[];
}

// The app uses a local JSON file as a lightweight mock API.
const MENU_ENDPOINT = '/api/menu.json';

const wait = (durationMs: number): Promise<void> =>
  new Promise((resolve) => {
    window.setTimeout(resolve, durationMs);
  });

export const fetchMenuFromApi = async (): Promise<MenuProduct[]> => {
  const response = await fetch(MENU_ENDPOINT);

  if (!response.ok) {
    throw new Error('Unable to load the cafe menu.');
  }

  const payload = (await response.json()) as MenuApiResponse;
  // Small delay makes the async thunk behavior visible during local development.
  await wait(200);
  return payload.products;
};
