import { useId, type ComponentProps } from 'react'

type FieldProps = ComponentProps<'input'> & { label: string; error?: string }

export function Field({ label, error, ...props }: FieldProps) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="mt-1.5 block h-11 w-full rounded-lg border border-line bg-page px-3 aria-invalid:border-danger"
        {...props}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
