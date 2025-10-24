import { test, expect } from '@playwright/test'

test('Realizar o fluxo de compra da mochila', async ({ page }) => {
  await page.goto('https://www.saucedemo.com')
  await expect(page).toHaveURL('https://www.saucedemo.com')
  const botao_login = page.locator('#login-button')
  await expect(botao_login).toHaveText('Login')

  await page.locator('[data-test="username"]').fill('standard_user')

  await page.locator('[data-test="password"]').fill('secret_sauce')

  await page.locator('[data-test="login-button"]').click()

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click()
  await page.locator('[data-test="shopping-cart-link"]').click()
  await expect(page.locator('[data-test="inventory-item-name"]')).toContainText(
    'Sauce Labs Backpack'
  )
  await expect(page.locator('[data-test="cart-desc-label"]')).toContainText(
    'Description'
  )
})
