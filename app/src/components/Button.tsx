import type { ComponentProps } from 'react'

const looks = {
  main: 'bg-accent text-on-accent hover:opacity-90',
  quiet: 'border border-line hover:bg-panel',
}

type ButtonProps = ComponentProps<'button'> & { look?: keyof typeof looks }

export function Button({ look = 'main', className = '', type = 'button', ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={`h-11 cursor-pointer rounded-lg px-5 text-sm font-medium disabled:cursor-default disabled:opacity-50 ${looks[look]} ${className}`}
      {...props}
    />
  )
}
