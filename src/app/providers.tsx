import type { ReactNode } from "react";
import { AppProvider } from "@/context";
import { ThemeProvider } from "@/theme";
import { ToastContainer } from "@/ui";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <AppProvider>
        {children}
        <ToastContainer />
      </AppProvider>
    </ThemeProvider>
  );
}
