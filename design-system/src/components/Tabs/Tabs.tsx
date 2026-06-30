import React, { createContext, useContext, useState } from "react";
import { clsx } from "clsx";

interface TabsContextValue {
  active: string;
  setActive: (id: string) => void;
  divider: "none" | "horizontal" | "vertical";
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabsContext() {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error("Tab must be used inside Tabs");
  return ctx;
}

export interface TabsProps {
  defaultTab: string;
  divider?: "none" | "horizontal" | "vertical";
  children: React.ReactNode;
  className?: string;
}

export function Tabs({ defaultTab, divider = "horizontal", children, className }: TabsProps) {
  const [active, setActive] = useState(defaultTab);
  return (
    <TabsContext.Provider value={{ active, setActive, divider }}>
      <div className={clsx("flex flex-col", className)}>{children}</div>
    </TabsContext.Provider>
  );
}

export interface TabListProps {
  children: React.ReactNode;
  className?: string;
}

export function TabList({ children, className }: TabListProps) {
  const { divider } = useTabsContext();
  return (
    <div
      role="tablist"
      className={clsx(
        "flex",
        divider === "horizontal" && "border-b border-[#e7ebee]",
        divider === "vertical" && "flex-col border-r border-[#e7ebee]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export interface TabProps {
  id: string;
  children: React.ReactNode;
  disabled?: boolean;
  className?: string;
}

export function Tab({ id, children, disabled = false, className }: TabProps) {
  const { active, setActive } = useTabsContext();
  const isActive = active === id;
  return (
    <button
      role="tab"
      aria-selected={isActive}
      aria-controls={`tabpanel-${id}`}
      disabled={disabled}
      onClick={() => !disabled && setActive(id)}
      className={clsx(
        "px-4 py-2 text-[0.875rem] font-medium leading-5 transition-colors focus-visible:outline-none focus-visible:shadow-[0px_0px_0px_3px_#98cbff]",
        isActive
          ? "border-b-2 border-[#036fe3] text-[#036fe3]"
          : "text-[#5a657c] hover:text-[#111b2b]",
        disabled && "cursor-not-allowed opacity-50",
        className,
      )}
    >
      {children}
    </button>
  );
}

export interface TabPanelProps {
  id: string;
  children: React.ReactNode;
  className?: string;
}

export function TabPanel({ id, children, className }: TabPanelProps) {
  const { active } = useTabsContext();
  if (active !== id) return null;
  return (
    <div role="tabpanel" id={`tabpanel-${id}`} className={clsx("pt-4", className)}>
      {children}
    </div>
  );
}
