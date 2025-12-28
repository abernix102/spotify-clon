"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Search, Library, Heart, ListMusic, Plus } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export function Sidebar() {
  const pathname = usePathname()

  const routes = [
    {
      icon: Home,
      label: "Inicio",
      href: "/",
    },
    {
      icon: Search,
      label: "Buscar",
      href: "/search",
    },
    {
      icon: Library,
      label: "Tu biblioteca",
      href: "/library",
    },
  ]

  const playlists = [
    { name: "Rock Classics", icon: ListMusic },
    { name: "Chill Vibes", icon: ListMusic },
    { name: "Workout Mix", icon: ListMusic },
    { name: "Jazz Essentials", icon: ListMusic },
  ]

  return (
    <aside className="h-full w-64 bg-sidebar flex flex-col gap-2 p-2">
      {/* Main Navigation */}
      <div className="bg-secondary rounded-lg p-4 space-y-1">
        {routes.map((route) => (
          <Link key={route.href} href={route.href}>
            <Button
              variant="ghost"
              className={cn(
                "w-full justify-start gap-3 hover:bg-sidebar-accent text-sidebar-foreground hover:text-sidebar-foreground",
                pathname === route.href && "bg-sidebar-accent text-sidebar-foreground",
              )}
            >
              <route.icon className="h-6 w-6" />
              <span className="text-base font-bold">{route.label}</span>
            </Button>
          </Link>
        ))}
      </div>

      {/* Library Section */}
      <div className="bg-secondary rounded-lg p-4 flex-1 overflow-hidden flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <Button
            variant="ghost"
            className="gap-3 hover:bg-sidebar-accent text-muted-foreground hover:text-sidebar-foreground flex-1 justify-start"
          >
            <Library className="h-6 w-6" />
            <span className="text-base font-bold">{"Tu biblioteca"}</span>
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8 hover:bg-sidebar-accent text-muted-foreground hover:text-sidebar-foreground"
          >
            <Plus className="h-5 w-5" />
          </Button>
        </div>

        {/* Playlists Scroll */}
        <div className="flex-1 overflow-y-auto space-y-2">
          <Link href="/collection/tracks">
            <Button
              variant="ghost"
              className="w-full justify-start gap-3 hover:bg-sidebar-accent text-muted-foreground hover:text-sidebar-foreground"
            >
              <Heart className="h-5 w-5 fill-primary text-primary" />
              <span className="text-sm">{"Canciones que te gustan"}</span>
            </Button>
          </Link>

          {playlists.map((playlist) => (
            <Button
              key={playlist.name}
              variant="ghost"
              className="w-full justify-start gap-3 hover:bg-sidebar-accent text-muted-foreground hover:text-sidebar-foreground"
            >
              <playlist.icon className="h-5 w-5" />
              <span className="text-sm">{playlist.name}</span>
            </Button>
          ))}
        </div>
      </div>
    </aside>
  )
}
