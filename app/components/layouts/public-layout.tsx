import { Outlet } from "react-router";
import PublicHeader from "~/components/layouts/public-header";
import PublicSidebar from "~/components/layouts/public-sidebar";
import { SidebarInset, SidebarProvider } from "~/components/ui/sidebar";

export default function PublicLayout() {
  return (
    <SidebarProvider>
      <PublicSidebar />
      <SidebarInset className="min-w-0 overflow-x-hidden">
        <PublicHeader />
        <Outlet />
      </SidebarInset>
    </SidebarProvider>
  );
}
