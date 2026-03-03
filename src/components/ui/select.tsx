import * as React from "react"

export const Select = ({ children }: { children: React.ReactNode }) => {
  return <div>{children}</div>
}

export const SelectContent = ({ children }: { children: React.ReactNode }) => {
  return <div>{children}</div>
}

export const SelectItem = ({ children, ...props }: any) => {
  return <div {...props}>{children}</div>
}

export const SelectValue = ({ placeholder }: { placeholder?: string }) => {
  return <span>{placeholder}</span>
}

export type SelectTriggerProps =
  React.ButtonHTMLAttributes<HTMLButtonElement>

export const SelectTrigger = React.forwardRef<
  HTMLButtonElement,
  SelectTriggerProps
>((props, ref) => {
  return <button ref={ref} {...props} />
})

SelectTrigger.displayName = "SelectTrigger"
