import { test, expect } from "@playwright/test"

test.describe("Navigation", () => {
  test("should navigate to search page", async ({ page }) => {
    await page.goto("/")

    // Click on search in sidebar
    await page.getByRole("link", { name: /Buscar/i }).click()

    // Wait for navigation
    await expect(page).toHaveURL("/search")
    await expect(page.getByPlaceholderText("¿Qué quieres escuchar?")).toBeVisible()
  })

  test("should navigate to library page", async ({ page }) => {
    await page.goto("/")

    // Click on library in sidebar
    await page.getByRole("link", { name: /Tu biblioteca/i }).click()

    // Wait for navigation
    await expect(page).toHaveURL("/library")
    await expect(page.getByText("Tu biblioteca")).toBeVisible()
  })

  test("should navigate back to home", async ({ page }) => {
    await page.goto("/search")

    // Click on home in sidebar
    await page.getByRole("link", { name: /Inicio/i }).click()

    // Wait for navigation
    await expect(page).toHaveURL("/")
  })
})
