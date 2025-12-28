"use client"

import { useState } from "react"
import { List, Grid3x3, Search, ArrowUpDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PlaylistCard } from "@/components/playlist-card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const libraryItems = [
  {
    title: "Liked Songs",
    description: "Playlist • 1,234 songs",
    imageUrl: "/liked-songs-cover.jpg",
    type: "playlist",
  },
  {
    title: "Rock Classics",
    description: "Playlist • 87 songs",
    imageUrl: "/rock-classics-cover.jpg",
    type: "playlist",
  },
  {
    title: "Chill Vibes",
    description: "Playlist • 156 songs",
    imageUrl: "/chill-vibes-cover.jpg",
    type: "playlist",
  },
  {
    title: "Workout Mix",
    description: "Playlist • 64 songs",
    imageUrl: "/workout-mix-cover.jpg",
    type: "playlist",
  },
  {
    title: "Jazz Essentials",
    description: "Playlist • 203 songs",
    imageUrl: "/jazz-essentials-cover.jpg",
    type: "playlist",
  },
  {
    title: "The Weeknd",
    description: "Artist",
    imageUrl: "/weeknd-artist.jpg",
    type: "artist",
  },
  {
    title: "After Hours",
    description: "Album • The Weeknd",
    imageUrl: "/after-hours-album.jpg",
    type: "album",
  },
  {
    title: "Dua Lipa",
    description: "Artist",
    imageUrl: "/dua-lipa-artist.jpg",
    type: "artist",
  },
]

type ViewMode = "grid" | "list"

export default function LibraryPage() {
  const [viewMode, setViewMode] = useState<ViewMode>("grid")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredItems = libraryItems.filter((item) => item.title.toLowerCase().includes(searchQuery.toLowerCase()))

  return (
    <div className="px-6 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">{"Tu biblioteca"}</h1>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Buscar en tu biblioteca"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-10 w-64 bg-card border-0"
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowUpDown className="h-4 w-4" />
                <span>{"Recientes"}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Recientes</DropdownMenuItem>
              <DropdownMenuItem>Añadido recientemente</DropdownMenuItem>
              <DropdownMenuItem>Orden alfabético</DropdownMenuItem>
              <DropdownMenuItem>Creador</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <div className="flex items-center gap-1 ml-2">
            <Button
              variant={viewMode === "list" ? "secondary" : "ghost"}
              size="icon"
              className="h-8 w-8"
              onClick={() => setViewMode("list")}
            >
              <List className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "grid" ? "secondary" : "ghost"}
              size="icon"
              className="h-8 w-8"
              onClick={() => setViewMode("grid")}
            >
              <Grid3x3 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Filter Chips */}
      <div className="flex gap-2 mb-6">
        <Button variant="secondary" size="sm" className="rounded-full">
          {"Playlists"}
        </Button>
        <Button variant="ghost" size="sm" className="rounded-full">
          {"Artistas"}
        </Button>
        <Button variant="ghost" size="sm" className="rounded-full">
          {"Álbumes"}
        </Button>
        <Button variant="ghost" size="sm" className="rounded-full">
          {"Podcasts"}
        </Button>
      </div>

      {/* Content */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
          {filteredItems.map((item) => (
            <PlaylistCard key={item.title} {...item} />
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {filteredItems.map((item) => (
            <div
              key={item.title}
              className="flex items-center gap-4 p-2 hover:bg-muted/50 rounded-md cursor-pointer group"
            >
              <div className="h-16 w-16 rounded overflow-hidden bg-muted flex-shrink-0">
                <img
                  src={item.imageUrl || "/placeholder.svg"}
                  alt={item.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold truncate">{item.title}</h3>
                <p className="text-sm text-muted-foreground truncate">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
