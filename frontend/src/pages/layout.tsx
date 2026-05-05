import { Header } from "@/components/ui/header";
import { Outlet } from "react-router-dom";
export function Layout() {
  return (
    <div className="bg-slate-950 h-screen">
      <Header />
      <Outlet />
    </div>
  );
}
