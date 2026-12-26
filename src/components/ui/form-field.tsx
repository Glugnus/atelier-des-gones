import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

const FIELD_BASE =
  "mt-1.5 w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none";

interface BaseFieldProps {
  id: string;
  label: string;
}

export function FormInput({
  id,
  label,
  className = "",
  ...props
}: BaseFieldProps & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-medium text-ink">
        {label}
      </label>
      <input id={id} className={`${FIELD_BASE} ${className}`} {...props} />
    </div>
  );
}

export function FormSelect({
  id,
  label,
  children,
  className = "",
  ...props
}: BaseFieldProps &
  SelectHTMLAttributes<HTMLSelectElement> & { children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-medium text-ink">
        {label}
      </label>
      <select id={id} className={`${FIELD_BASE} ${className}`} {...props}>
        {children}
      </select>
    </div>
  );
}

export function FormTextarea({
  id,
  label,
  className = "",
  ...props
}: BaseFieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-medium text-ink">
        {label}
      </label>
      <textarea id={id} className={`${FIELD_BASE} ${className}`} {...props} />
    </div>
  );
}
