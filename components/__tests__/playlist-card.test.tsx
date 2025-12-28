import { render, screen } from "@testing-library/react"
import { PlaylistCard } from "@/components/playlist-card"
import "@testing-library/jest-dom"

describe("PlaylistCard Component", () => {
  const mockProps = {
    title: "Rock Classics",
    description: "The best rock songs of all time",
    imageUrl: "/test-image.jpg",
    href: "/playlist/123",
  }

  it("renders playlist card with correct title and description", () => {
    render(<PlaylistCard {...mockProps} />)

    expect(screen.getByText("Rock Classics")).toBeInTheDocument()
    expect(screen.getByText("The best rock songs of all time")).toBeInTheDocument()
  })

  it("renders image with correct alt text", () => {
    render(<PlaylistCard {...mockProps} />)

    const image = screen.getByAltText("Rock Classics")
    expect(image).toBeInTheDocument()
    expect(image).toHaveAttribute("src", "/test-image.jpg")
  })

  it("has correct link href", () => {
    render(<PlaylistCard {...mockProps} />)

    const link = screen.getByRole("link")
    expect(link).toHaveAttribute("href", "/playlist/123")
  })

  it("applies hover styles with play button", () => {
    render(<PlaylistCard {...mockProps} />)

    const playButton = screen.getByRole("button")
    expect(playButton).toBeInTheDocument()
  })

  it("meets accessibility standards with proper semantic HTML", () => {
    const { container } = render(<PlaylistCard {...mockProps} />)

    expect(container.querySelector("a")).toBeInTheDocument()
    expect(container.querySelector("h3")).toBeInTheDocument()
  })
})
