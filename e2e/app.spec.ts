import { test, expect } from '@playwright/test'

test('homepage loads with hero section', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('h1')).toContainText('Build')
  await expect(page.locator('header')).toBeVisible()
})

test('navigation to blocks page works', async ({ page }) => {
  await page.goto('/')
  await page.click('a[href="/blocks"]')
  await expect(page).toHaveURL('/blocks')
  await expect(page.locator('h1')).toContainText('Browse Blocks')
})

test('navigation to layouts page works', async ({ page }) => {
  await page.goto('/')
  await page.click('a[href="/layouts"]')
  await expect(page).toHaveURL('/layouts')
  await expect(page.locator('h1')).toContainText('Browse Layouts')
})
