import React from "react";
export function Button({ asChild, variant = "default", size = "md", className = "", children, ...props }) {
  const base = "inline-flex items-center justify-center rounded-2xl font-medium shadow-sm transition hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-offset-2";
  const variants = {
    default: "bg-neutral-900 text-white focus:ring-neutral-400",
    outline: "border bg-white text-neutral-900 focus:ring-neutral-300",
    secondary: "bg-white text-neutral-900 focus:ring-neutral-300"
  };
  const sizes = { sm: "h-9 px-3 text-sm", md: "h-10 px-4", lg: "h-11 px-5 text-base" };
  const cls = `${base} ${variants[variant] || variants.default} ${sizes[size] || sizes.md} ${className}`;
  if (asChild && React.Children.only(children)) {
    return React.cloneElement(children, { className: `${children.props.className || ""} ${cls}`, ...props });
  }
  return <button className={cls} {...props}>{children}</button>;
}
