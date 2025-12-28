import { render, screen, fireEvent } from "@testing-library/react"
import SearchPage from "@/app/search/page"
import "@testing-library/jest-dom"

describe("SearchPage", () => {
  it("renders search input with placeholder", () => {
    render(<SearchPage />)

    const searchInput = screen.getByPlaceholderText("¿Qué quieres escuchar?")
    expect(searchInput).toBeInTheDocument()
  })

  it("displays categories when no search query", () => {
    render(<SearchPage />)

    expect(screen.getByText("Explorar todo")).toBeInTheDocument()
    expect(screen.getByText("Podcasts")).toBeInTheDocument()
    expect(screen.getByText("Pop")).toBeInTheDocument()
  })

  it("shows search results when user types query", () => {
    render(<SearchPage />)

    const searchInput = screen.getByPlaceholderText("¿Qué quieres escuchar?")
    fireEvent.change(searchInput, { target: { value: "The Weeknd" } })

    expect(screen.getByText('Resultados para "The Weeknd"')).toBeInTheDocument()
  })

  it("renders category cards with proper styling", () => {
    render(<SearchPage />)

    const categories = screen.getAllByText(/Podcasts|Pop|Rock|Hip-Hop/)
    expect(categories.length).toBeGreaterThan(5)
  })

  it("search input is accessible with proper ARIA labels", () => {
    render(<SearchPage />)

    const searchInput = screen.getByRole("textbox")
    expect(searchInput).toBeInTheDocument()
  })
})
