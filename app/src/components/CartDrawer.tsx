import { X, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartDrawer = () => {
  const {
    items,
    removeFromCart,
    updateQuantity,
    totalPrice,
    isCartOpen,
    setIsCartOpen,
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-luxe-charcoal border-l border-white/10 z-50 cart-drawer-enter flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <ShoppingBag size={20} className="text-luxe-gold" />
            <h2 className="font-display text-xl text-white">Your Cart</h2>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 text-white/50 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag size={48} className="text-white/20 mb-4" />
              <p className="text-white/50 mb-2">Your cart is empty</p>
              <p className="text-white/30 text-sm">
                Add some items to get started
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-4 bg-luxe-black border border-white/5 rounded"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h3 className="text-white font-medium mb-1">{item.name}</h3>
                    <p className="text-luxe-gold mb-3">
                      ${item.price.toLocaleString()}
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center border border-white/10 rounded">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="p-1.5 text-white/50 hover:text-white transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="px-3 text-sm text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="p-1.5 text-white/50 hover:text-white transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-white/30 hover:text-white/70 text-sm transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-white/10 bg-luxe-black">
            <div className="flex items-center justify-between mb-4">
              <span className="text-white/50">Subtotal</span>
              <span className="text-white font-display text-xl">
                ${totalPrice.toLocaleString()}
              </span>
            </div>
            <p className="text-white/30 text-xs mb-6">
              Shipping and taxes calculated at checkout
            </p>
            <button className="w-full btn-primary flex items-center justify-center gap-2">
              Checkout
              <ArrowRight size={16} />
            </button>
            <button
              onClick={() => setIsCartOpen(false)}
              className="w-full mt-3 text-white/50 hover:text-white text-sm transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
