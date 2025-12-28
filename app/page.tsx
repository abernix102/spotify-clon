import { SectionHeader } from "@/components/section-header"
import { PlaylistCard } from "@/components/playlist-card"

// Mock data - En producción vendría de una API
const recentPlaylists = [
  {
    title: "Daily Mix 1",
    description: "The Weeknd, Dua Lipa, Ariana Grande and more",
    imageUrl: "/abstract-music-vibrant-colors.jpg",
  },
  {
    title: "Discover Weekly",
    description: "Your weekly mixtape of fresh music",
    imageUrl: "/colorful-abstract-pattern.png",
  },
  {
    title: "Release Radar",
    description: "Catch all the latest music from artists you follow",
    imageUrl: "/modern-abstract-art.png",
  },
  {
    title: "Liked Songs",
    description: "1,234 liked songs",
    imageUrl: "/purple-gradient-abstract.png",
  },
  {
    title: "Chill Hits",
    description: "Kick back to the best new and recent chill hits",
    imageUrl: "/calm-blue-abstract.jpg",
  },
  {
    title: "Rock Classics",
    description: "Rock legends and epic songs",
    imageUrl: "/dark-red-abstract.jpg",
  },
]

const popularPlaylists = [
  {
    title: "Today's Top Hits",
    description: "Ed Sheeran is on top of the Hottest 50!",
    imageUrl: "/bright-colorful-abstract.jpg",
  },
  {
    title: "RapCaviar",
    description: "New music from Drake, Travis Scott and more",
    imageUrl: "/urban-street-art.png",
  },
  {
    title: "All Out 2010s",
    description: "The biggest songs of the 2010s",
    imageUrl: "/retro-neon-abstract.jpg",
  },
  {
    title: "Rock This",
    description: "The best rock songs of all time",
    imageUrl: "/electric-guitar-abstract.jpg",
  },
  {
    title: "Peaceful Piano",
    description: "Relax and indulge with beautiful piano pieces",
    imageUrl: "/piano-keys-minimalist.jpg",
  },
  {
    title: "Deep Focus",
    description: "Keep calm and focus with ambient and post-rock music",
    imageUrl: "/minimalist-dark-abstract.jpg",
  },
]

const madeForYou = [
  {
    title: "Daily Mix 2",
    description: "Taylor Swift, Olivia Rodrigo, Billie Eilish and more",
    imageUrl: "/pastel-pink-abstract.jpg",
  },
  {
    title: "Daily Mix 3",
    description: "Post Malone, Juice WRLD, Lil Uzi Vert and more",
    imageUrl: "/dark-urban-graffiti.jpg",
  },
  {
    title: "Daily Mix 4",
    description: "Coldplay, Imagine Dragons, OneRepublic and more",
    imageUrl: "/sky-blue-clouds.jpg",
  },
  {
    title: "Daily Mix 5",
    description: "Drake, Future, 21 Savage and more",
    imageUrl: "/gold-luxury-abstract.jpg",
  },
  {
    title: "On Repeat",
    description: "The songs you can't stop playing",
    imageUrl: "/green-circular-pattern.jpg",
  },
  {
    title: "Repeat Rewind",
    description: "Rediscover songs you loved",
    imageUrl: "/vintage-retro-colors.jpg",
  },
]

export default function HomePage() {
  const currentHour = new Date().getHours()
  const greeting = currentHour < 12 ? "Buenos días" : currentHour < 18 ? "Buenas tardes" : "Buenas noches"

  return (
    <div className="bg-gradient-to-b from-muted/30 to-background">
      <div className="px-6 py-6">
        {/* Greeting Header */}
        <h1 className="text-3xl font-bold mb-6 text-balance">{greeting}</h1>

        {/* Recently Played */}
        <SectionHeader title="Escuchado recientemente" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4 mb-8">
          {recentPlaylists.map((playlist) => (
            <PlaylistCard key={playlist.title} {...playlist} />
          ))}
        </div>

        {/* Popular Playlists */}
        <SectionHeader title="Listas de éxitos" href="/section/popular" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4 mb-8">
          {popularPlaylists.map((playlist) => (
            <PlaylistCard key={playlist.title} {...playlist} />
          ))}
        </div>

        {/* Made For You */}
        <SectionHeader title="Hecho para ti" href="/section/made-for-you" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4 mb-8">
          {madeForYou.map((playlist) => (
            <PlaylistCard key={playlist.title} {...playlist} />
          ))}
        </div>
      </div>
    </div>
  )
}
