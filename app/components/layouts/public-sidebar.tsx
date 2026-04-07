import {
  CurrencyDollarIcon,
  DiscordLogoIcon,
  GameControllerIcon,
  HouseIcon,
  InstagramLogoIcon,
  PackageIcon,
  TelegramLogoIcon,
} from "@phosphor-icons/react";
import { useLocation } from "react-router";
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
  { title: "Lobby", icon: HouseIcon, href: "/" },
  { title: "Semua Game", icon: GameControllerIcon, href: "/games" },
  { title: "Check Pesanan", icon: PackageIcon, href: "/orders" },
  { title: "Daftar Harga", icon: CurrencyDollarIcon, href: "/prices" },
];

const socialLinks = [
  { icon: DiscordLogoIcon, href: "#", label: "Discord" },
  { icon: InstagramLogoIcon, href: "#", label: "Instagram" },
  { icon: TelegramLogoIcon, href: "#", label: "Telegram" },
];

export default function PublicSidebar() {
  const { pathname } = useLocation();

  return (
    <Sidebar variant="floating" collapsible="icon">
      {/* Logo */}
      <SidebarHeader className="items-center py-6">
        <a
          href="/"
          className="flex items-center gap-2.5 group group-data-[collapsible=icon]:justify-center"
        >
          <img
            src="/bocil-mayo-logo.png"
            alt="Bocil Mayo"
            className="h-9 w-9 rounded-xl object-contain transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
          />
          <span className="font-heading text-lg font-bold tracking-tight text-foreground truncate group-data-[collapsible=icon]:hidden">
            Bocil Mayo
          </span>
        </a>
      </SidebarHeader>

      <SidebarSeparator className="opacity-10" />

      <SidebarContent>
        <SidebarGroup>
          {/* Promo banner */}
          <div className="group-data-[collapsible=icon]:hidden mb-3 mx-1">
            <a
              href="/promo"
              className="relative flex items-center justify-between rounded-xl px-3.5 py-2.5 overflow-hidden hover:opacity-90 transition-all duration-300"
              style={{
                background:
                  "linear-gradient(135deg, #ff7797 0%, #c850c0 50%, #7c3aed 100%)",
              }}
            >
              <div className="absolute inset-0 bg-linear-to-r from-white/10 via-transparent to-white/5 pointer-events-none" />
              <span className="relative text-[11px] font-heading font-semibold text-white">
                🔥 Top Up Hemat 20%
              </span>
              <span className="relative text-[9px] font-bold bg-white/20 backdrop-blur-sm text-white px-2.5 py-1 rounded-full ml-2 shrink-0 border border-white/20">
                KLAIM
              </span>
            </a>
          </div>

          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      tooltip={item.title}
                      size="lg"
                      className="transition-all duration-300 group-data-[collapsible=icon]:justify-center"
                    >
                      <a
                        href={item.href}
                        className="flex items-center gap-2.5 group-data-[collapsible=icon]:justify-center"
                      >
                        <span
                          className={`flex items-center justify-center transition-all duration-300 ${
                            isActive ? "text-primary" : "text-muted-foreground"
                          }`}
                          style={
                            isActive
                              ? {
                                  filter:
                                    "drop-shadow(0 0 8px #ff7797) drop-shadow(0 0 16px #ff779960)",
                                }
                              : undefined
                          }
                        >
                          <item.icon weight="fill" size={20} />
                        </span>
                        <span className="group-data-[collapsible=icon]:hidden font-heading font-semibold text-[13px]">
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
      <SidebarFooter className="pb-3 group-data-[collapsible=icon]:items-center">
        <div className="flex justify-center group-data-[collapsible=icon]:hidden px-2 pt-2">
          <img
            src="/mayo-queen-smile.png"
            alt="Mayo Queen"
            className="w-full max-w-32 object-contain drop-shadow-lg select-none pointer-events-none opacity-80"
          />
        </div>

        <SidebarSeparator className="opacity-10" />

        {/* Social */}
        <div className="flex items-center gap-1.5 px-3 pt-1 group-data-[collapsible=icon]:px-0 group-data-[collapsible=icon]:justify-center">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="w-7 h-7 flex items-center justify-center rounded-lg bg-secondary text-muted-foreground hover:bg-primary/15 hover:text-primary transition-all duration-200"
            >
              <Icon size={14} weight="fill" />
            </a>
          ))}
        </div>

        <p className="px-3 text-[9px] text-muted-foreground/40 pt-0.5 pb-1 group-data-[collapsible=icon]:hidden">
          &copy; 2026 Bocil Mayo
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}
