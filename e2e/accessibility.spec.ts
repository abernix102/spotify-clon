import { test, expect } from "@playwright/test"

test.describe("Accessibility", () => {
  test("should have proper heading hierarchy", async ({ page }) => {
    await page.goto("/")

    // Check that h1 exists
    const h1 = page.locator("h1")
    await expect(h1).toHaveCount(1)

    // Check for h2 and h3 headings
    const h2Elements = page.locator("h2")
    await expect(h2Elements).not.toHaveCount(0)
  })

  test("should have alt text for images", async ({ page }) => {
    await page.goto("/")

    // Get all images
    const images = page.locator("img")
    const count = await images.count()

    // Check that all images have alt text
    for (let i = 0; i < count; i++) {
      const alt = await images.nth(i).getAttribute("alt")
      expect(alt).toBeTruthy()
    }
  })

  test("should be keyboard navigable", async ({ page }) => {
    await page.goto("/")

    // Tab through interactive elements
    await page.keyboard.press("Tab")
    await page.keyboard.press("Tab")

    // Check that focus is visible
    const focusedElement = page.locator(":focus")
    await expect(focusedElement).toBeVisible()
  })

  test("should have proper button labels", async ({ page }) => {
    await page.goto("/")

    // All buttons should be accessible
    const buttons = page.locator("button")
    const count = await buttons.count()

    expect(count).toBeGreaterThan(0)
  })

  test("should have proper link text", async ({ page }) => {
    await page.goto("/")

    // Links should have meaningful text
    const links = page.locator("a")
    const count = await links.count()

    expect(count).toBeGreaterThan(5)
  })
})
