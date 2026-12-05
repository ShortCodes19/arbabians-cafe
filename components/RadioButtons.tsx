// components/PaymentRadio.tsx
import { useId } from "react";

interface PaymentRadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  title: string;
  description?: string;
  icon?: React.ReactNode;
}

export function RadioButton({
  title,
  description,
  icon,
  className = "",
  ...props
}: PaymentRadioProps) {
  const id = useId();

  return (
    <div className="w-full">
      <input type="radio" id={id} className="peer sr-only" {...props} />

      <label
        htmlFor={id}
        className={`flex w-full cursor-pointer items-center justify-between rounded-lg border-2 border-espresso/30 bg-vanilla px-4 py-3.5 text-left text-espresso transition-all duration-200
          hover:border-caramel/60
          hover:bg-cream/60
          peer-checked:border-caramel
          peer-checked:bg-cream
          peer-checked:text-espresso
          peer-checked:shadow-sm
          peer-focus-visible:ring-2
          peer-focus-visible:ring-gold
          ${className}`}
      >
        <div className="flex items-center gap-3">
          {icon && (
            <span className="text-xl text-caramel transition-colors [.peer:checked~label_&]:text-coffee">
              {icon}
            </span>
          )}
          <div>
            <p className="text-sm font-semibold text-espresso">{title}</p>
            {description && (
              <p className="text-xs text-coffee/75">{description}</p>
            )}
          </div>
        </div>

        {/* Custom radio indicator dot */}
        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-caramel/50 transition-colors [.peer:checked~label_&]:border-caramel">
          <span className="h-2 w-2 rounded-full bg-caramel opacity-0 transition-opacity [.peer:checked~label_&]:opacity-100" />
        </span>
      </label>
    </div>
  );
}
