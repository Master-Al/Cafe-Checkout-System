import { useEffect } from 'react';

import { CartItemRow } from './components/CartItemRow';
import { OrderSummary } from './components/OrderSummary';
import { ProductCard } from './components/ProductCard';
import { ReceiptPanel } from './components/ReceiptPanel';
import { SearchControls } from './components/SearchControls';
import {
  addToCart,
  checkout,
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
  selectCartItems,
  selectCartServiceCharge,
  selectCartSubtotal,
  selectCartTotal,
  selectReceipt
} from './features/cart/cartSlice';
import {
  fetchMenu,
  selectMenuError,
  selectMenuItems,
  selectMenuStatus,
  selectSearchQuery,
  selectSortBy,
  selectVisibleMenuItems,
  setSearchQuery,
  setSortBy
} from './features/menu/menuSlice';
import { useAppDispatch, useAppSelector } from './hooks/useRedux';

const App = () => {
  const dispatch = useAppDispatch();

  const menuItems = useAppSelector(selectMenuItems);
  const visibleMenuItems = useAppSelector(selectVisibleMenuItems);
  const menuStatus = useAppSelector(selectMenuStatus);
  const menuError = useAppSelector(selectMenuError);
  const searchQuery = useAppSelector(selectSearchQuery);
  const sortBy = useAppSelector(selectSortBy);

  const cartItems = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectCartSubtotal);
  const serviceCharge = useAppSelector(selectCartServiceCharge);
  const total = useAppSelector(selectCartTotal);
  const receipt = useAppSelector(selectReceipt);

  useEffect(() => {
    // Initial menu load happens once per fresh store instance.
    if (menuStatus === 'idle') {
      dispatch(fetchMenu());
    }
  }, [dispatch, menuStatus]);

  return (
    <div className="page-shell">
      <header className="hero">
        <div>
          <p className="hero-kicker">Redux Toolkit + TypeScript</p>
          <h1>Harbor Roast checkout</h1>
          <p className="hero-copy">
            Load a mocked menu, search and sort it quickly, customize drink sizes,
            and finish with a timestamped receipt.
          </p>
        </div>
        <div className="hero-stat">
          <span>{visibleMenuItems.length}</span>
          <p>visible items from {menuItems.length} deduplicated menu entries</p>
        </div>
      </header>

      <main className="main-layout">
        <section className="panel menu-panel" aria-labelledby="menu-title">
          <div className="section-header">
            <div>
              <p className="eyebrow">Product list</p>
              <h2 id="menu-title">Cafe menu</h2>
            </div>
            <p className="section-copy">
              Search is case-insensitive and fuzzy across name, price, and
              category.
            </p>
          </div>

          <SearchControls
            searchQuery={searchQuery}
            sortBy={sortBy}
            onSearchChange={(query) => dispatch(setSearchQuery(query))}
            onSortChange={(value) => dispatch(setSortBy(value))}
          />

          {menuStatus === 'loading' ? (
            <div className="status-card">Brewing today&apos;s menu...</div>
          ) : null}

          {menuStatus === 'failed' ? (
            <div className="status-card error-card">
              <p>{menuError}</p>
              <button
                type="button"
                className="ghost-button"
                onClick={() => dispatch(fetchMenu())}
              >
                Retry menu load
              </button>
            </div>
          ) : null}

          {menuStatus === 'succeeded' && visibleMenuItems.length === 0 ? (
            <div className="status-card">No menu items match that search yet.</div>
          ) : null}

          <div className="product-grid">
            {/* Product cards stay reusable by receiving item data + an add handler only. */}
            {visibleMenuItems.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={(menuProduct, size) =>
                  dispatch(addToCart({ product: menuProduct, size }))
                }
              />
            ))}
          </div>
        </section>

        <aside className="sidebar">
          <section className="panel cart-panel" aria-labelledby="cart-title">
            <div className="section-header">
              <div>
                <p className="eyebrow">Cart management</p>
                <h2 id="cart-title">Current order</h2>
              </div>
              <p className="section-copy">
                Matching items merge automatically, while different drink sizes stay
                separate.
              </p>
            </div>

            <div className="cart-list">
              {/* Cart rows are derived from Redux so quantity controls always reflect global state. */}
              {cartItems.length === 0 ? (
                <div className="status-card">
                  Your cart is empty. Add a drink or pastry to get started.
                </div>
              ) : (
                cartItems.map((item) => (
                  <CartItemRow
                    key={item.id}
                    item={item}
                    onIncrease={(itemId) => dispatch(increaseQuantity(itemId))}
                    onDecrease={(itemId) => dispatch(decreaseQuantity(itemId))}
                    onRemove={(itemId) => dispatch(removeFromCart(itemId))}
                  />
                ))
              )}
            </div>

            <OrderSummary
              subtotal={subtotal}
              serviceCharge={serviceCharge}
              total={total}
              disableCheckout={cartItems.length === 0}
              onCheckout={() => dispatch(checkout())}
            />
          </section>

          <ReceiptPanel receipt={receipt} />
        </aside>
      </main>
    </div>
  );
};

export default App;
