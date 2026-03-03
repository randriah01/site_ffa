import * as React from "react"

export type TextareaProps =
  React.TextareaHTMLAttributes<HTMLTextAreaElement>

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  TextareaProps
>((props, ref) => {
  return (
    <textarea
      ref={ref}
      {...props}
    />
  )
})

Textarea.displayName = "Textarea"
