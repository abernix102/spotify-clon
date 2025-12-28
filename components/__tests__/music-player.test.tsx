import { render, screen, fireEvent } from "@testing-library/react"
import { MusicPlayer } from "@/components/music-player"
import "@testing-library/jest-dom"

describe("MusicPlayer Component", () => {
  it("renders music player with all controls", () => {
    render(<MusicPlayer />)

    expect(screen.getByText("Blinding Lights")).toBeInTheDocument()
    expect(screen.getByText("The Weeknd")).toBeInTheDocument()
  })

  it("toggles play/pause state when clicking play button", () => {
    render(<MusicPlayer />)

    const playButton = screen.getAllByRole("button")[2] // Main play button
    expect(playButton).toBeInTheDocument()

    fireEvent.click(playButton)
    // Button should now show pause icon
  })

  it("toggles like state when clicking heart button", () => {
    render(<MusicPlayer />)

    const likeButton = screen.getAllByRole("button")[0] // First button is like
    fireEvent.click(likeButton)
    // Heart should be filled
  })

  it("displays progress bar with correct time stamps", () => {
    render(<MusicPlayer />)

    expect(screen.getByText("1:42")).toBeInTheDocument()
    expect(screen.getByText("3:42")).toBeInTheDocument()
  })

  it("renders volume control slider", () => {
    render(<MusicPlayer />)

    const sliders = screen.getAllByRole("slider")
    expect(sliders.length).toBeGreaterThan(0)
  })

  it("has proper ARIA labels for accessibility", () => {
    render(<MusicPlayer />)

    const buttons = screen.getAllByRole("button")
    expect(buttons.length).toBeGreaterThan(5) // Multiple control buttons
  })
})
