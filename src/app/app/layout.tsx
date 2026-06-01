import { TabBar } from "./TabBar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh pb-20">
      {children}
      <TabBar />
    </div>
  );
}
