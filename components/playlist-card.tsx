import Link from "next/link"
import { Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface PlaylistCardProps {
  title: string
  description: string
  imageUrl: string
  href?: string
}

export function PlaylistCard({ title, description, imageUrl, href = "#" }: PlaylistCardProps) {
  return (
    <Link href={href}>
      <Card className="group bg-card hover:bg-muted/50 transition-all duration-300 border-0 cursor-pointer">
        <CardContent className="p-4">
          <div className="relative mb-4">
            <div className="aspect-square rounded-md overflow-hidden bg-muted shadow-xl">
              <img src={imageUrl || "/placeholder.svg"} alt={title} className="h-full w-full object-cover" />
            </div>
            <Button
              size="icon"
              className={cn(
                "absolute right-2 bottom-2 h-12 w-12 rounded-full bg-primary text-primary-foreground shadow-xl",
                "opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300",
                "hover:scale-105 hover:bg-primary/90",
              )}
            >
              <Play className="h-5 w-5 fill-current ml-0.5" />
            </Button>
          </div>
          <h3 className="font-bold text-base mb-2 truncate">{title}</h3>
          <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>
        </CardContent>
      </Card>
    </Link>
  )
}
