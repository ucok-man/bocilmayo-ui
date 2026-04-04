import {
  CurrencyDollarIcon,
  GameControllerIcon,
  HouseIcon,
  PackageIcon,
} from "@phosphor-icons/react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "~/components/ui/sidebar";

const navItems = [
  { title: "Home", icon: HouseIcon, href: "/" },
  { title: "Semua Game", icon: GameControllerIcon, href: "/games" },
  { title: "Check Pesanan", icon: PackageIcon, href: "/orders" },
  { title: "Daftar Harga", icon: CurrencyDollarIcon, href: "/prices" },
];

export default function PublicSidebar() {
  const [active, setActive] = useState("Home");

  return (
    <Sidebar variant="floating" collapsible="icon">
      {/* Logo */}
      <SidebarHeader className="items-center py-5">
        <a
          href="/"
          className="flex items-center gap-2 group group-data-[collapsible=icon]:justify-center"
        >
          <img
            src="/bocil-mayo-logo.png"
            alt="Bocil Mayo"
            className="h-9 w-9 rounded-lg object-contain transition-transform duration-300 group-hover:scale-110"
          />
          <span className="font-heading text-lg font-bold tracking-tight text-sidebar-foreground truncate group-data-[collapsible=icon]:hidden transition-opacity">
            {" "}
            Bocil Mayo
          </span>
        </a>
      </SidebarHeader>

      <SidebarSeparator className="opacity-40" />

      {/* Navigation */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                const isActive = active === item.title;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      tooltip={item.title}
                      size="lg"
                      className="transition-all duration-300 group-data-[collapsible=icon]:justify-center"
                      onClick={() => setActive(item.title)}
                    >
                      <a
                        href={item.href}
                        className="flex items-center gap-2 group-data-[collapsible=icon]:justify-center"
                      >
                        <span
                          className={`flex items-center justify-center transition-all duration-300 ${
                            isActive ? "text-primary" : "text-muted-foreground"
                          }`}
                          style={
                            isActive
                              ? {
                                  filter:
                                    "drop-shadow(0 0 6px #ff7797) drop-shadow(0 0 14px #ff779960)",
                                }
                              : undefined
                          }
                        >
                          <item.icon weight="fill" size={20} />
                        </span>
                        <span className="group-data-[collapsible=icon]:hidden font-heading font-semibold">
                          {item.title}
                        </span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Footer */}
      <SidebarFooter className="pb-4">
        <SidebarSeparator className="opacity-40" />
        <p className="px-3 text-[11px] text-muted-foreground group-data-[collapsible=icon]:hidden">
          &copy; 2026 Bocil Mayo
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}
