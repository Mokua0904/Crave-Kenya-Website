"use client";

import { useState } from "react";
import { ShoppingBag, X, Plus, Minus, MessageCircle } from "lucide-react";
import { useCart } from "./CartContext";

export default function FloatingCart() {
  const { items, addItem, removeItem, totalPrice } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  // If the cart is empty, don't show the button at all
  if (items.length === 0) return null;

  const handleCheckout = () => {
    const phone = "254756600600";
    let message = "Hi Crave Kenya! I'd like to place an order:\n\n";
    
    items.forEach((cartItem) => {
      message += `${cartItem.quantity}x ${cartItem.item.name} - KSh ${cartItem.item.price * cartItem.quantity}\n`;
    });

    message += `\n---------------------\n`;
    message += `Total: KSh ${totalPrice}\n\n`;
    message += `Please confirm my order.`;

    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, "_blank");
  };

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-[#25D366] px-6 py-4 text-white shadow-2xl transition-transform hover:scale-105"
      >
        <ShoppingBag size={20} />
        <span className="font-bold">{totalItems} Items - KSh {totalPrice.toLocaleString()}</span>
      </button>

      {/* Cart Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-serif text-2xl text-forest">Your Order</h2>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-black">
                <X size={24} />
              </button>
            </div>

            <ul className="mb-6 max-h-[50vh] space-y-4 overflow-y-auto">
              {items.map((cartItem) => (
                <li key={cartItem.item.name} className="flex items-center justify-between border-b pb-3">
                  <div>
                    <p className="font-medium text-ink">{cartItem.item.name}</p>
                    <p className="text-sm text-gray-500">KSh {cartItem.item.price}</p>
                  </div>
                  <div className="flex items-center gap-3 rounded-full bg-gray-100 px-2 py-1">
                    <button onClick={() => removeItem(cartItem.item.name)} className="p-1 hover:text-red-500">
                      <Minus size={16} />
                    </button>
                    <span className="w-4 text-center font-medium">{cartItem.quantity}</span>
                    <button onClick={() => addItem(cartItem.item)} className="p-1 hover:text-green-500">
                      <Plus size={16} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mb-6 flex items-center justify-between text-lg font-bold">
              <span>Total</span>
              <span>KSh {totalPrice.toLocaleString()}</span>
            </div>

            <button
              onClick={handleCheckout}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-[#25D366] py-4 font-bold text-white hover:bg-[#20bd5a]"
            >
              <MessageCircle size={20} />
              Checkout via WhatsApp
            </button>
          </div>
        </div>
      )}
    </>
  );
}