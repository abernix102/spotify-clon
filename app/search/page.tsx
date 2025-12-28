"use client"

import { useState } from "react"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { PlaylistCard } from "@/components/playlist-card"
import { SectionHeader } from "@/components/section-header"

const categories = [
  { title: "Podcasts", color: "bg-[#27856a]", imageUrl: "/podcast-category.jpg" },
  { title: "Hechos para ti", color: "bg-[#1e3264]", imageUrl: "/made-for-you-category.jpg" },
  { title: "Nuevos lanzamientos", color: "bg-[#e13300]", imageUrl: "/new-releases-category.jpg" },
  { title: "Pop", color: "bg-[#ff4632]", imageUrl: "/pop-category.jpg" },
  { title: "Hip-Hop", color: "bg-[#ba5d07]", imageUrl: "/hiphop-category.jpg" },
  { title: "Rock", color: "bg-[#dc148c]", imageUrl: "/rock-category.jpg" },
  { title: "Latina", color: "bg-[#e8115b]", imageUrl: "/latina-category.jpg" },
  { title: "Música electrónica", color: "bg-[#477d95]", imageUrl: "/electronic-category.jpg" },
]

const searchResults = [
  {
    title: "This Is The Weeknd",
    description: "This is The Weeknd. The essential tracks",
    imageUrl: "/weeknd-playlist.jpg",
  },
  {
    title: "After Hours",
    description: "The Weeknd",
    imageUrl: "/after-hours-album.jpg",
  },
  {
    title: "Starboy",
    description: "The Weeknd",
    imageUrl: "/starboy-album.jpg",
  },
  {
    title: "Beauty Behind the Madness",
    description: "The Weeknd",
    imageUrl: "/beauty-behind-madness.jpg",
  },
]

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="px-6 py-6">
      {/* Search Input */}
      <div className="mb-8">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="¿Qué quieres escuchar?"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 h-12 bg-card border-0 focus-visible:ring-2 focus-visible:ring-foreground"
          />
        </div>
      </div>

      {/* Search Results or Categories */}
      {searchQuery ? (
        <>
          <SectionHeader title={`Resultados para "${searchQuery}"`} />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
            {searchResults.map((result) => (
              <PlaylistCard key={result.title} {...result} />
            ))}
          </div>
        </>
      ) : (
        <>
          <h2 className="text-2xl font-bold mb-4">{"Explorar todo"}</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {categories.map((category) => (
              <div
                key={category.title}
                className={`${category.color} rounded-lg overflow-hidden h-44 cursor-pointer hover:scale-105 transition-transform relative group`}
              >
                <div className="p-4">
                  <h3 className="text-xl font-bold text-white">{category.title}</h3>
                </div>
                <div className="absolute bottom-0 right-0 w-28 h-28 translate-x-4 translate-y-4 rotate-12">
                  <img
                    src={category.imageUrl || "/placeholder.svg"}
                    alt={category.title}
                    className="w-full h-full object-cover rounded shadow-xl"
                  />
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
