import {
  MagnifyingGlass,
  Monitor,
  Moon,
  Sun,
  UserCircle,
} from "@phosphor-icons/react";
import { parseAsString, useQueryState } from "nuqs";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { Button } from "~/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import { Input } from "~/components/ui/input";
import { SidebarTrigger } from "~/components/ui/sidebar";
import { useTheme, type Theme } from "~/hooks/use-theme";

const themeOptions: { value: Theme; label: string; icon: typeof Sun }[] = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];

export default function PublicHeader() {
  const { theme, setTheme, resolved } = useTheme();
  const [urlQ] = useQueryState("q", parseAsString.withDefault(""));
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState(urlQ);

  // Keep input in sync when navigating back/forward
  useEffect(() => {
    setInputValue(urlQ);
  }, [urlQ]);

  const activeIcon = resolved === "dark" ? Moon : Sun;
  const ActiveIcon = activeIcon;

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = inputValue.trim();
    navigate(q ? `/games?q=${encodeURIComponent(q)}` : "/games");
  }

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 px-4 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <SidebarTrigger className="-ml-1 text-muted-foreground hover:text-foreground" />

      {/* Search */}
      <form
        onSubmit={handleSearchSubmit}
        className="relative hidden sm:block flex-1 max-w-md"
      >
        <MagnifyingGlass
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
          size={15}
          weight="bold"
        />
        <Input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Cari game favorit kamu..."
          className="h-9 pl-9 text-sm bg-secondary/50 border-border/50 focus-visible:ring-primary/40 focus-visible:border-primary/30 rounded-xl placeholder:text-muted-foreground/50"
        />
      </form>

      <div className="ml-auto flex items-center gap-1.5">
        {/* Theme toggle */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 text-muted-foreground hover:text-foreground rounded-xl"
            >
              <ActiveIcon size={18} weight="fill" />
              <span className="sr-only">Toggle theme</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="min-w-32">
            {themeOptions.map(({ value, label, icon: Icon }) => (
              <DropdownMenuItem
                key={value}
                onClick={() => setTheme(value)}
                className={theme === value ? "text-primary font-semibold" : ""}
              >
                <Icon
                  size={16}
                  weight={theme === value ? "fill" : "regular"}
                  className="mr-2"
                />
                {label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <Button
          asChild
          size="sm"
          variant="ghost"
          className="h-9 gap-2 text-muted-foreground hover:text-foreground rounded-xl"
        >
          <Link to="/login">
            <UserCircle size={18} weight="fill" />
            <span className="font-heading font-semibold text-xs hidden sm:inline">
              Login
            </span>
          </Link>
        </Button>
      </div>
    </header>
  );
}
