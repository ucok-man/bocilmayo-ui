import { Outlet } from "react-router";
import PublicSidebar from "~/components/layouts/public-sidebar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "~/components/ui/sidebar";

export default function PublicLayout() {
  return (
    <SidebarProvider>
      <PublicSidebar />
      <SidebarInset>
        <header className="flex h-14 items-center gap-2 border-b border-border/40 px-4">
          <SidebarTrigger className="-ml-1" />
        </header>
        <Outlet />
      </SidebarInset>
    </SidebarProvider>
  );
}
