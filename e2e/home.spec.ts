import { test, expect } from "@playwright/test"

test.describe("Home Page", () => {
  test("should load homepage and display greeting", async ({ page }) => {
    await page.goto("/")

    // Check for greeting header
    const greeting = page.locator("h1")
    await expect(greeting).toBeVisible()
    await expect(greeting).toContainText(/Buenos días|Buenas tardes|Buenas noches/)
  })

  test("should display playlist sections", async ({ page }) => {
    await page.goto("/")

    // Check for section headers
    await expect(page.getByText("Escuchado recientemente")).toBeVisible()
    await expect(page.getByText("Listas de éxitos")).toBeVisible()
    await expect(page.getByText("Hecho para ti")).toBeVisible()
  })

  test("should display playlist cards with hover effects", async ({ page }) => {
    await page.goto("/")

    // Find first playlist card
    const firstCard = page.locator("a").first()
    await expect(firstCard).toBeVisible()

    // Hover should reveal play button
    await firstCard.hover()
    const playButton = firstCard.locator("button")
    await expect(playButton).toBeVisible()
  })

  test("should have working sidebar navigation", async ({ page }) => {
    await page.goto("/")

    // Check sidebar links
    await expect(page.getByRole("link", { name: /Inicio/i })).toBeVisible()
    await expect(page.getByRole("link", { name: /Buscar/i })).toBeVisible()
  })

  test("should display music player at bottom", async ({ page }) => {
    await page.goto("/")

    // Check for player controls
    await expect(page.getByText("Blinding Lights")).toBeVisible()
    await expect(page.getByText("The Weeknd")).toBeVisible()
  })

  test("should be responsive on mobile", async ({ page, isMobile }) => {
    if (isMobile) {
      await page.goto("/")

      // Check that content is visible on mobile
      await expect(page.locator("h1")).toBeVisible()
      await expect(page.getByText("Escuchado recientemente")).toBeVisible()
    }
  })
})
