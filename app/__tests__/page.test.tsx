import { render, screen } from "@testing-library/react"
import HomePage from "@/app/page"
import "@testing-library/jest-dom"

describe("HomePage", () => {
  it("renders greeting based on time of day", () => {
    render(<HomePage />)

    const greeting = screen.getByRole("heading", { level: 1 })
    expect(greeting).toBeInTheDocument()
    expect(greeting.textContent).toMatch(/Buenos días|Buenas tardes|Buenas noches/)
  })

  it("renders recently played section", () => {
    render(<HomePage />)

    expect(screen.getByText("Escuchado recientemente")).toBeInTheDocument()
  })

  it("renders popular playlists section", () => {
    render(<HomePage />)

    expect(screen.getByText("Listas de éxitos")).toBeInTheDocument()
  })

  it("renders made for you section", () => {
    render(<HomePage />)

    expect(screen.getByText("Hecho para ti")).toBeInTheDocument()
  })

  it("displays multiple playlist cards", () => {
    render(<HomePage />)

    const playlistCards = screen.getAllByRole("link")
    expect(playlistCards.length).toBeGreaterThan(10)
  })

  it("shows all section headers with proper hierarchy", () => {
    render(<HomePage />)

    const headings = screen.getAllByRole("heading")
    expect(headings.length).toBeGreaterThan(3)
  })
})
