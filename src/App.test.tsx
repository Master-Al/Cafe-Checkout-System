import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import App from './App';
import { renderWithProviders } from './test/renderWithProviders';
import type { MenuProduct } from './types';

const mockProducts: MenuProduct[] = [
  {
    id: 'latte',
    name: 'Latte',
    price: 4.5,
    category: 'Drink',
    description: 'Steamed milk with mellow espresso.'
  },
  {
    id: 'latte-duplicate',
    name: 'Latte',
    price: 4.5,
    category: 'Drink',
    description: 'Duplicate entry.'
  },
  {
    id: 'croissant',
    name: 'Butter Croissant',
    price: 3.8,
    category: 'Pastry',
    description: 'Flaky laminated pastry.'
  }
];

describe('App', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('loads deduplicated menu data, filters it, and adds sized drinks to the cart', async () => {
    const mockFetch: typeof fetch = async () =>
      new Response(JSON.stringify({ products: mockProducts }), {
        status: 200,
        headers: {
          'Content-Type': 'application/json'
        }
      });

    vi.stubGlobal('fetch', mockFetch);

    const user = userEvent.setup();

    renderWithProviders(<App />);

    expect(await screen.findByRole('article', { name: /latte menu item/i })).toBeInTheDocument();
    expect(screen.getAllByRole('article', { name: /menu item/i })).toHaveLength(2);

    await user.type(screen.getByRole('searchbox', { name: /search the menu/i }), 'ltt');

    expect(screen.getByRole('article', { name: /latte menu item/i })).toBeInTheDocument();
    expect(
      screen.queryByRole('article', { name: /butter croissant menu item/i })
    ).not.toBeInTheDocument();

    const latteCard = screen.getByRole('article', { name: /latte menu item/i });
    const latteCardControls = within(latteCard);

    await user.click(latteCardControls.getByRole('button', { name: 'Large' }));
    await user.click(latteCardControls.getByRole('button', { name: /add to order/i }));

    const cartRegion = screen.getByRole('region', { name: /current order/i });
    const cartItem = within(cartRegion).getByText('Latte').closest('article');

    expect(cartItem).not.toBeNull();
    expect(within(cartRegion).getByText('Latte')).toBeInTheDocument();
    expect(within(cartRegion).getByText('Drink • Large')).toBeInTheDocument();
    expect(within(cartItem as HTMLElement).getByText('$6.00')).toBeInTheDocument();
    expect(within(cartRegion).getByText('$6.60')).toBeInTheDocument();
  });
});
