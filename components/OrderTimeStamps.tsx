import React from "react";

interface OrderTimestampProps {
  date: string | number | Date | null | undefined;
  orderId?: string | number;
  className?: string;
}

export const OrderTimestamp: React.FC<OrderTimestampProps> = ({
  date,
  orderId,
  className = "",
}) => {
  if (!date) return null;

  const parsedDate = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(parsedDate.getTime())) return null;

  const now = new Date();
  const isToday =
    parsedDate.getDate() === now.getDate() &&
    parsedDate.getMonth() === now.getMonth() &&
    parsedDate.getFullYear() === now.getFullYear();

  const timePart = parsedDate.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  const formattedDate = isToday
    ? `Today, ${timePart}`
    : `${parsedDate.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })}, ${timePart}`;

  return (
    <span className={className}>
      {orderId !== undefined ? `#${orderId} · ` : ""}
      {formattedDate}
    </span>
  );
};
