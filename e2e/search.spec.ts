import { test, expect } from "@playwright/test"

test.describe("Search Page", () => {
  test("should display search input and categories", async ({ page }) => {
    await page.goto("/search")

    // Check search input
    const searchInput = page.getByPlaceholderText("¿Qué quieres escuchar?")
    await expect(searchInput).toBeVisible()

    // Check categories
    await expect(page.getByText("Explorar todo")).toBeVisible()
    await expect(page.getByText("Podcasts")).toBeVisible()
    await expect(page.getByText("Pop")).toBeVisible()
  })

  test("should search and display results", async ({ page }) => {
    await page.goto("/search")

    // Type in search input
    const searchInput = page.getByPlaceholderText("¿Qué quieres escuchar?")
    await searchInput.fill("The Weeknd")

    // Check for results header
    await expect(page.getByText('Resultados para "The Weeknd"')).toBeVisible()
  })

  test("should clear search and show categories again", async ({ page }) => {
    await page.goto("/search")

    const searchInput = page.getByPlaceholderText("¿Qué quieres escuchar?")
    await searchInput.fill("test")
    await searchInput.clear()

    // Categories should be visible again
    await expect(page.getByText("Explorar todo")).toBeVisible()
  })
})
