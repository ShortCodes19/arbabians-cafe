"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { FloatingInput } from "@/components/Inputs";
import { FaCartShopping } from "react-icons/fa6";
import { FloatingTextarea } from "@/components/TextArea";
import { BiArrowBack } from "react-icons/bi";
import { RadioButton } from "@/components/RadioButtons";
import { BsCashStack, BsCreditCard2Front } from "react-icons/bs";
import { ShoppingCart } from "lucide-react";
import OrderConfirmation from "@/components/OrderConfirmation";
import { Order } from "@/data/Order";
import { supabase } from "@/lib/supabase";
import ThemeToggle from "@/components/ThemeToggle";

const formatPrice = (value: number) =>
  value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const OrderPage = () => {
  const { cart, removeItem, clearCart } = useCart();

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [placeOrder, setPlaceOrder] = useState<Order | null>(null);
  const [sending, setSending] = useState(false);

  const cartCount = cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  const total = cart.reduce((sum, item) => {
    return sum + item.menu.price * item.quantity;
  }, 0);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending || cart.length === 0) {
      return;
    }
    const formData = new FormData(e.currentTarget);
    const name = formData.get("fullName") as string;
    const address = formData.get("address") as string;
    const phone = formData.get("phone") as string;
    const area = formData.get("area") as string;
    const notes = formData.get("notes") as string;
    const transaction = formData.get("transaction") as string | null;

    const order = {
      customer: { name, phone, address, area, notes },
      paymentMethod,
      items: cart,
      total,
      transaction,
    };

    setSending(true);

    const { error } = await supabase.from("orders").insert({
      customer_name: name,
      customer_phone: phone,
      address,
      area,
      notes: notes || null,
      payment_method: paymentMethod,
      transaction_id: transaction,
      items: cart,
      total,
    });

    setSending(false);

    if (error) {
      alert("Something went wrong, please try again");
      return;
    }

    setPlaceOrder(order);
    clearCart();
  };

  if (placeOrder) {
    return (
      <OrderConfirmation
        order={placeOrder}
        onDone={() => setPlaceOrder(null)}
      />
    );
  }

  return (
    <main>
      <nav className="fixed inset-x-0 top-0 z-30 border-b border-white/10 bg-espresso/90 px-5 py-5 md:px-12 md:backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="font-heading text-xl font-bold text-cream">
            Arbabians Cafe
          </Link>

          <div className="flex gap-2">
            <ThemeToggle />
            <div className="relative" aria-label="View cart">
              <FaCartShopping size={24} className="text-gold" />
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-3 flex h-5 w-5 items-center justify-center rounded-full bg-cream text-xs font-semibold text-red-500">
                  {cartCount}
                </span>
              )}
            </div>
          </div>
        </div>
      </nav>

      <section className="px-5 py-10 pt-30 bg-surface h-auto">
        <div className="mb-9">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.35em] text-caramel">
            Almost there
          </p>
          <h2 className="font-heading text-3xl font-bold text-ink md:text-4xl">
            Your Order
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {/* Summary Cart */}
          <div className="bg-page rounded-2xl p-5 shadow-md h-auto">
            <div className="flex justify-between items-center mb-9">
              <h2 className="text-2xl font-heading font-semibold">
                Order Summary
              </h2>
              <Link href="/" className="flex items-center gap-2 underline mt-4">
                <BiArrowBack />
                <p>Back to menu</p>
              </Link>
            </div>
            {cart.length === 0 ? (
              <div className="flex flex-col items-center gap-4">
                <ShoppingCart size={50} />
                <p>Your cart is empty</p>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.menu.id}
                  className="flex items-center justify-between mb-8"
                >
                  <div className="inline-flex gap-2">
                    <img
                      src={item.menu.image ?? undefined}
                      alt={item.menu.name}
                      className="object-cover w-20 h-20 md:w-30 aspect-square rounded-2xl bg-gold"
                    />

                    <div>
                      <p className="text-ink text-lg font-semibold">
                        {item.menu.name}
                      </p>
                      <p>
                        Rs. {item.menu.price} x {item.quantity}
                      </p>

                      <button
                        onClick={() => removeItem(item.menu)}
                        className="text-rose-500 cursor-pointer hover:text-rose-400 duration-300"
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  <span className=" font-semibold md:text-2xl">
                    Rs. {formatPrice(item.menu.price * item.quantity)}
                  </span>
                </div>
              ))
            )}

            {cart.length > 0 && (
              <div className="flex justify-around mt-6">
                <p className="font-semibold text-lg">Total</p>
                <p className="font-heading font-semibold text-xl">
                  Rs. {formatPrice(total)}
                </p>
              </div>
            )}
          </div>

          {/* Details Form */}
          <div className="bg-page rounded-2xl overflow-hidden p-5 shadow-md">
            <h2 className="text-2xl font-heading font-semibold mb-6">
              Delivery Details
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <FloatingInput
                label="Full Name"
                name="fullName"
                type="text"
                required
              />
              <FloatingInput
                label="Phone number"
                name="phone"
                type="tel"
                required
              />
              <FloatingInput
                label="Address"
                name="address"
                type="text"
                required
              />
              <FloatingInput
                label="Area/landmark"
                name="area"
                type="text"
                required
              />
              <FloatingTextarea
                label="Notes (optional)"
                name="notes"
                rows={5}
              />

              <div className="mt-4">
                <h2 className="font-semibold text-xl">Payment</h2>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 mb-2">
                  <RadioButton
                    name="paymentMethod"
                    value="cod"
                    title="Cash on Delivery"
                    description="Pay cash upon delivery"
                    icon={<BsCashStack />}
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                  />

                  <RadioButton
                    name="paymentMethod"
                    value="online"
                    title="Online Payment"
                    description="Card, JazzCash, EasyPaisa, Bank"
                    icon={<BsCreditCard2Front />}
                    checked={paymentMethod === "online"}
                    onChange={() => setPaymentMethod("online")}
                  />
                </div>
                {paymentMethod === "online" && (
                  <FloatingInput
                    label="Transaction ID (online payment only)"
                    name="transaction"
                    type="text"
                    required={paymentMethod === "online"}
                  />
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="mt-2 w-full rounded-lg bg-gold px-4 py-3 text-sm font-semibold text-espresso transition-colors hover:bg-cream cursor-pointer focus:outline-none focus:ring-2 focus:ring-gold disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <p>
                    {sending ? "Placing order..." : "Place Order"}
                    {!sending && total > 0 && (
                      <span className="font-accent"> - Rs. {total}</span>
                    )}
                  </p>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
};

export default OrderPage;
