import { useId, type ReactNode } from "react";

export const fieldClass =
  "w-full min-w-0 rounded-none border-b border-white/30 bg-transparent py-14 fs-ui-16 text-white outline-none transition-colors placeholder:text-white/55 focus:border-brand aria-invalid:border-danger";

type FieldProps = {
  label: string;
  error?: string;
  className?: string;
  children: (props: {
    id: string;
    "aria-invalid": boolean;
    "aria-describedby"?: string;
  }) => ReactNode;
};

/** Label + input + inline error, wired up for screen readers. */
export function Field({ label, error, className, children }: FieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className={`flex min-w-0 flex-col gap-4 ${className ?? ""}`}>
      <label htmlFor={id} className="fs-ui-13 tracking-[0.08em] text-white/60 uppercase">
        {label}
      </label>
      {children({ id, "aria-invalid": !!error, "aria-describedby": error ? errorId : undefined })}
      {error && (
        <p id={errorId} className="fs-ui-13 text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
