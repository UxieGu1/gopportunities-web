import { AppRouter } from "@/app/router";
import { AppProviders } from "@/app/providers";

export default function App() {
  return (
    <AppProviders>
      <div className="h-full">
        <AppRouter />
      </div>
    </AppProviders>
  );
}
