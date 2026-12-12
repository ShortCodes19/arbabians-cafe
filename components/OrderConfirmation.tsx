import { Order } from "@/data/Order";
import Link from "next/link";
import { BiArrowBack } from "react-icons/bi";
import { FaCheck } from "react-icons/fa6";
import ThemeToggle from "./ThemeToggle";

type Props = { order: Order; onDone: () => void };

const formatPrice = (value: number) =>
  value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const OrderConfirmation = ({ order, onDone }: Props) => {
  return (
    <div>
      <nav className="fixed inset-x-0 top-0 z-30 border-b border-white/10 bg-espresso/90 px-5 py-5 md:px-12 md:backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="font-heading text-xl font-bold text-cream">
            Arbabians Cafe
          </Link>
          <ThemeToggle />
        </div>
      </nav>

      <section className="px-5 py-10 pt-30  h-auto">
        <div className="flex justify-between items-center mb-9">
          <h2 className="font-heading text-3xl font-bold text-ink md:text-4xl">
            Order Confirmation
          </h2>
          <Link
            href="/"
            onClick={onDone}
            className="flex items-center gap-2 underline mt-4"
          >
            <BiArrowBack />
            <p>Back to menu</p>
          </Link>
        </div>

        <div className="mb-9">
          <p>
            Hi, <span className="font-semibold">{order.customer.name}</span>
          </p>
          <p>
            Thank you for ordering food. We have received your order and will be
            delivered soon.
          </p>
        </div>

        <div className="bg-espresso rounded-2xl px-6 py-4">
          <div className="flex items-center justify-center mx-auto w-16 h-16 rounded-full bg-green-500/20 border-2 border-green-500 animate-pop-in">
            <FaCheck className="text-green-500 text-2xl animate-draw-check" />
          </div>

          <div className="flex items-center justify-between mt-4">
            <div>
              <p className=" text-cream font-semibold">Payment Method</p>
              <p className=" text-cream font-semibold">Total:</p>
            </div>

            <div className="text-right">
              <p className="text-cream uppercase">{order.paymentMethod}</p>
              <p className="text-cream">Rs. {formatPrice(order.total)}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OrderConfirmation;
