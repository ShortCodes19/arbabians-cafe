// components/FloatingTextarea.tsx
import { useId } from "react";

interface FloatingTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

export function FloatingTextarea({
  label,
  className = "",
  rows = 4,
  ...props
}: FloatingTextareaProps) {
  const id = useId();

  return (
    <div className="relative">
      <textarea
        id={id}
        rows={rows}
        placeholder=" "
        className={`peer w-full rounded-lg border border-espresso bg-transparent px-4 pb-2 pt-5 text-sm text-espresso focus:border-gold focus:outline-none focus:ring-0 dark:border-gray-600${className}`}
        {...props}
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-3.5 origin-left -translate-y-2.5 scale-75 text-sm font-semibold text-espresso/50 transition-all duration-200 
          peer-placeholder-shown:translate-y-0 
          peer-placeholder-shown:scale-100 
          peer-focus:-translate-y-2.5 
          peer-focus:scale-75 
            peer-focus:text-espresso/70"
      >
        {label}
      </label>
    </div>
  );
}
