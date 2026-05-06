import { Header } from "@/components/ui/header";
import { Outlet } from "react-router-dom";
export function Layout() {
  return (
    <div className="bg-mist-800 min-h-screen">
      <Header />
      <Outlet />
    </div>
  );
}
