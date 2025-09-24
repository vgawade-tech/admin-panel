import * as React from "react";
import { cn } from "../../lib/utils"; // utility to merge classes
import * as SelectPrimitive from "@radix-ui/react-select";


// Main Select wrapper
const Select = SelectPrimitive.Root;

// Trigger (what you click to open dropdown)
const SelectTrigger = React.forwardRef(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Trigger
    ref={ref}
    className={cn(
      "flex items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500",
      className
    )}
    {...props}
  >
    {children}
  </SelectPrimitive.Trigger>
));
SelectTrigger.displayName = "SelectTrigger";

// Value displayed inside trigger
const SelectValue = SelectPrimitive.Value;

// Dropdown content
const SelectContent = React.forwardRef(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Content
    ref={ref}
    className={cn(
      "bg-white rounded-md shadow-md mt-1 min-w-[8rem] border border-gray-200",
      className
    )}
    {...props}
  >
    {children}
  </SelectPrimitive.Content>
));
SelectContent.displayName = "SelectContent";

// Each option
const SelectItem = React.forwardRef(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Item
    ref={ref}
    className={cn(
      "px-3 py-2 text-sm cursor-pointer select-none hover:bg-blue-100 rounded-md",
      className
    )}
    {...props}
  >
    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
  </SelectPrimitive.Item>
));
SelectItem.displayName = "SelectItem";

export { Select, SelectTrigger, SelectValue, SelectContent, SelectItem };
