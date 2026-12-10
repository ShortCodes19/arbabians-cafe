"use client";

import { OrderTimestamp } from "@/components/OrderTimeStamps";
import { OrderRow } from "@/data/Order";
import { supabase } from "@/lib/supabase";
import { useEffect, useRef, useState } from "react";

const formatPrice = (value: number) =>
  value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const nextStatus: Record<string, string> = {
  new: "preparing",
  preparing: "out_for_delivery",
  out_for_delivery: "delivered",
};

const statusLabel: Record<string, string> = {
  new: "New",
  preparing: "Preparing",
  out_for_delivery: "Out for delivery",
  delivered: "Delivered",
};

const playBeep = (ctx: AudioContext) => {
  [0, 0.25].forEach((delay) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = 880;
    gain.gain.value = 0.3;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + 0.15);
  });
};

const OrdersPanel = () => {
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [loadError, setLoadError] = useState("");
  const [updateError, setUpdateError] = useState("");
  const [view, setView] = useState<"active" | "history">("active");

  useEffect(() => {
    const loadOrders = async () => {
      const { data: ordersData, error } = await supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        setLoadError(error.message);
        setLoading(false);
        return;
      }

      setOrders(ordersData ?? []);
      setLoading(false);
    };

    void loadOrders();
  }, []);

  const [soundOn, setSoundOn] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const enableSound = () => {
    audioCtxRef.current = new AudioContext();
    setSoundOn(true);
    playBeep(audioCtxRef.current);
  };

  useEffect(() => {
    const channel = supabase
      .channel("orders-live")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "orders" },
        (payload) => {
          setOrders((prev) => [payload.new as OrderRow, ...prev]);
          if (audioCtxRef.current) playBeep(audioCtxRef.current);
        },
      )
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, []);

  if (loading) {
    return (
      <div className="h-dvh flex items-center justify-center">
        <div className="h-20 w-20 rounded-full border-t-espresso border-4 animate-spin border-l-cream border-b-cream border-r-cream" />
      </div>
    );
  }

  const handleStatusChange = async (order: OrderRow) => {
    const next = nextStatus[order.status];
    if (!next) return;

    const { error } = await supabase
      .from("orders")
      .update({ status: next })
      .eq("id", order.id);

    if (error) {
      setUpdateError(error.message);
      return;
    }

    setUpdateError("");
    setOrders((prev) =>
      prev.map((o) => (o.id === order.id ? { ...o, status: next } : o)),
    );
  };

  const handleMarkPaid = async (order: OrderRow) => {
    const { error } = await supabase
      .from("orders")
      .update({ is_paid: true })
      .eq("id", order.id);

    if (error) {
      setUpdateError(error.message);
      return;
    }

    setUpdateError("");
    setOrders((prev) =>
      prev.map((o) => (o.id === order.id ? { ...o, is_paid: true } : o)),
    );
  };

  const isCompleted = (o: OrderRow) => o.status === "delivered" && o.is_paid;

  const visibleOrders = orders.filter((o) =>
    view === "history" ? isCompleted(o) : !isCompleted(o),
  );

  return (
    <div>
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-heading text-3xl font-bold text-espresso md:text-4xl">
            Orders
          </h2>

          <div className="flex items-center gap-3">
            <button
              onClick={enableSound}
              disabled={soundOn}
              className="rounded-full bg-espresso px-4 py-2 text-sm font-semibold text-cream cursor-pointer transition-colors hover:bg-coffee disabled:cursor-default disabled:opacity-70"
            >
              {soundOn ? "🔔 Sound on" : "🔕 Enable sound"}
            </button>
            <p className="rounded-full bg-gold px-4 py-2 text-sm font-semibold">
              {visibleOrders.length}{" "}
              {visibleOrders.length === 1 ? "order" : "orders"}
            </p>
          </div>
        </div>

        <div className="mb-6 flex gap-2">
          {(["active", "history"] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`rounded-full px-4 py-2 text-sm font-semibold capitalize cursor-pointer transition-colors ${
                view === v
                  ? "bg-espresso text-cream"
                  : "bg-cream text-espresso hover:bg-gold"
              }`}
            >
              {v}
            </button>
          ))}
        </div>

        {updateError && (
          <p className="mb-4 text-red-700" role="alert">
            Couldn&apos;t update order: {updateError}
          </p>
        )}

        {loadError ? (
          <p className="rounded-2xl bg-cream p-6 text-red-700" role="alert">
            Couldn&apos;t load orders: {loadError}
          </p>
        ) : visibleOrders.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-espresso/20 bg-cream p-10 text-center">
            <p className="font-heading text-xl font-semibold">
              {view === "active"
                ? "No active orders"
                : "No completed orders yet"}
            </p>
            <p className="mt-1 text-sm text-espresso/70">
              New orders will appear here.
            </p>
          </div>
        ) : (
          <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {visibleOrders.map((order) => (
              <article
                key={order.id}
                className="flex flex-col rounded-2xl border border-gold/20 bg-espresso p-5 text-cream shadow-lg shadow-espresso/20"
              >
                <div className="flex items-start justify-between gap-3 border-b border-cream/15 pb-4">
                  <OrderTimestamp
                    orderId={order.id}
                    date={order.created_at}
                    className="text-sm font-medium text-cream/70"
                  />
                  <span className="shrink-0 rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase tracking-wide text-espresso">
                    {statusLabel[order.status] || order.status || "Pending"}
                  </span>
                </div>

                <div className="py-4">
                  <h3 className="font-heading text-xl font-bold text-cream">
                    {order.customer_name}
                  </h3>
                  <p className="mt-1 text-sm text-cream/70">
                    {order.customer_phone}
                  </p>
                  <p className="mt-1 text-sm text-cream/90">
                    {order.address}, {order.area}
                  </p>
                  {order.notes && (
                    <p className="mt-3 rounded-xl bg-coffee p-3 text-sm text-cream/90">
                      <span className="font-semibold text-gold">Notes:</span>{" "}
                      {order.notes}
                    </p>
                  )}
                </div>

                <div className="border-t border-cream/15 py-4">
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gold">
                    Order items
                  </p>
                  <div className="space-y-2">
                    {order.items.map((item) => (
                      <div
                        key={item.menu.id}
                        className="flex items-center justify-between gap-3 text-sm text-cream/90"
                      >
                        <p>
                          <span className="font-semibold text-gold">
                            {item.quantity}×
                          </span>{" "}
                          {item.menu.name}
                        </p>
                        <p className="shrink-0 font-semibold text-cream">
                          Rs. {formatPrice(item.menu.price * item.quantity)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-auto border-t border-cream/15 pt-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-cream/70">
                      {order.payment_method === "online"
                        ? "Online payment"
                        : "Cash on delivery"}{" "}
                      · {order.is_paid ? "Paid" : "Unpaid"}
                    </p>
                    <p className="font-heading text-xl font-bold text-gold">
                      Rs. {formatPrice(order.total)}
                    </p>
                  </div>

                  {order.transaction_id && (
                    <p className="mt-2 text-xs text-cream/60">
                      Transaction: {order.transaction_id}
                    </p>
                  )}

                  {(nextStatus[order.status] || !order.is_paid) && (
                    <div className="mt-4 flex flex-col gap-2">
                      {nextStatus[order.status] && (
                        <button
                          onClick={() => handleStatusChange(order)}
                          className="w-full rounded-2xl bg-gold px-4 py-2 font-semibold text-espresso cursor-pointer transition-colors hover:bg-cream"
                        >
                          Mark as {statusLabel[nextStatus[order.status]]}
                        </button>
                      )}

                      {!order.is_paid && (
                        <button
                          onClick={() => handleMarkPaid(order)}
                          className="w-full rounded-2xl border border-gold px-4 py-2 font-semibold text-gold cursor-pointer transition-colors hover:bg-gold hover:text-espresso"
                        >
                          Mark as paid
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </section>
        )}
      </div>
    </div>
  );
};

export default OrdersPanel;
