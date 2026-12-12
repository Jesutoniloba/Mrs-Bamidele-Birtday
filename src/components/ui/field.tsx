import type { ReactNode } from "react";

type FieldProps = {
  label: string;
  htmlFor: string;
  hint?: string;
  error?: string;
  children: ReactNode;
};

export default function Field({
  label,
  htmlFor,
  hint,
  error,
  children,
}: FieldProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-4">
        <label
          htmlFor={htmlFor}
          className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-muted"
        >
          {label}
        </label>
        {hint ? <p className="text-xs text-muted/80">{hint}</p> : null}
      </div>
      {children}
      {error ? (
        <p className="text-sm text-berry" role="status">
          {error}
        </p>
      ) : null}
    </div>
  );
}
