"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bell, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface HeaderProps {
  sidebarCollapsed?: boolean;
}

export function Header({ sidebarCollapsed }: HeaderProps) {
  return (
    <header
      className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-white/10 bg-background/60 backdrop-blur-xl px-6"
      style={{ paddingLeft: sidebarCollapsed ? "5rem" : "17rem" }}
    >
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-white/40" />
        <Input
          placeholder="Search projects..."
          className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/40"
        />
      </div>

      <Button variant="ghost" size="icon" className="text-white/60">
        <Bell className="size-5" />
      </Button>

      <Avatar className="size-8">
        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-xs">
          MM
        </AvatarFallback>
      </Avatar>
    </header>
  );
}
