"use client"

import { useState } from "react"
import { Play, Pause, SkipBack, SkipForward, Repeat, Shuffle, Volume2, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const [volume, setVolume] = useState([75])
  const [progress, setProgress] = useState([33])

  return (
    <footer className="h-24 bg-card border-t border-border px-4 flex items-center justify-between">
      {/* Current Track Info */}
      <div className="flex items-center gap-4 w-[30%]">
        <div className="h-14 w-14 bg-muted rounded-md overflow-hidden">
          <img src="/abstract-album-cover.png" alt="Album cover" className="h-full w-full object-cover" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold truncate">{"Blinding Lights"}</h4>
          <p className="text-xs text-muted-foreground truncate">{"The Weeknd"}</p>
        </div>
        <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => setIsLiked(!isLiked)}>
          <Heart className={cn("h-4 w-4", isLiked && "fill-primary text-primary")} />
        </Button>
      </div>

      {/* Player Controls */}
      <div className="flex flex-col items-center gap-2 w-[40%] max-w-[722px]">
        <div className="flex items-center gap-4">
          <Button size="icon" variant="ghost" className="h-8 w-8">
            <Shuffle className="h-4 w-4" />
          </Button>
          <Button size="icon" variant="ghost" className="h-8 w-8">
            <SkipBack className="h-5 w-5 fill-current" />
          </Button>
          <Button
            size="icon"
            className="h-10 w-10 rounded-full bg-foreground text-background hover:bg-foreground/90 hover:scale-105 transition-transform"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? <Pause className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 fill-current ml-0.5" />}
          </Button>
          <Button size="icon" variant="ghost" className="h-8 w-8">
            <SkipForward className="h-5 w-5 fill-current" />
          </Button>
          <Button size="icon" variant="ghost" className="h-8 w-8">
            <Repeat className="h-4 w-4" />
          </Button>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center gap-2 w-full">
          <span className="text-xs text-muted-foreground w-10 text-right">{"1:42"}</span>
          <Slider value={progress} onValueChange={setProgress} max={100} step={1} className="flex-1" />
          <span className="text-xs text-muted-foreground w-10">{"3:42"}</span>
        </div>
      </div>

      {/* Volume Controls */}
      <div className="flex items-center justify-end gap-2 w-[30%]">
        <Button size="icon" variant="ghost" className="h-8 w-8">
          <Volume2 className="h-4 w-4" />
        </Button>
        <Slider value={volume} onValueChange={setVolume} max={100} step={1} className="w-24" />
      </div>
    </footer>
  )
}
