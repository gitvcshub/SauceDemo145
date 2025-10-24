import { test, expect } from '../utils/logger.js'
import { snap } from '../utils/snap.js'

async function loginStep(page) {
  await page.goto('/')

  await expect(page).toHaveURL('/')
  await expect(page.locator('[data-test="login-button"]')).toHaveText('Login')
}

async function successLoginFillStep(page) {
  await page.locator('[data-test="username"]').fill('standard_user')
  await page.locator('[data-test="password"]').fill('secret_sauce')
}

async function successLoginClickStep(page) {
  await page.locator('[data-test="login-button"]').click()

  await expect(page).toHaveURL(/inventory\.html/)
  await expect(page.locator('[data-test="title"]')).toHaveText('Products')
}

async function addToCartStep(page) {
  await page.locator('[data-test="shopping-cart-link"]').click()
  await expect(page).toHaveURL(/cart\.html/)

  await expect(page.locator('[data-test="title"]')).toHaveText('Your Cart')
  await expect(page.locator('[data-test="item-quantity"]')).toHaveText('1')
  await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText(
    'Sauce Labs Backpack'
  )
  await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText(
    '$29.99'
  )
}

async function checkOutStep(page) {
  await page.locator('[data-test="checkout"]').click()
  await expect(page).toHaveURL(/checkout-step-one\.html/)

  await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Your Information')
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1')
  await page.locator('#first-name').fill('sauce')
  await page.locator('#last-name').fill('user')
  await page.locator('#postal-code').fill('09361000')

}

async function checkOutOverviewStep(page) {
  await page.locator('[data-test="continue"]').click()
  await expect(page).toHaveURL(/checkout-step-two\.html/)

  await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Overview')
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1')
  await expect(page.locator('[data-test="item-quantity"]')).toHaveText('1')
  await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText(
    'Sauce Labs Backpack'
  )
  await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText(
    '$29.99'
  )
  await expect(page.locator('[data-test="total-label"]')).toHaveText(
    'Total: $32.39'
  )


}


async function checkOutCompleteStep(page) {
  await page.locator('[data-test="finish"]').click()
  await expect(page).toHaveURL(/checkout-complete\.html/)

  await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Complete!')
  await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!')

  await expect(page.locator('[data-test="complete-text"]')).toHaveText(
    'Your order has been dispatched, and will arrive just as fast as the pony can get there!'
  )

  await page.locator('#back-to-products').click()

  await expect(page).toHaveURL(/inventory\.html/)

}

test.describe('SauceDemo - fluxo principal de compra', () => {
  test('Comprar Mochila Direto', async ({ page }, testInfo) => {
    testInfo.setTimeout(testInfo.timeout + 15000)
    //Início do passo 1
    await test.step('Acessar SauceDemo.com', async () => {
      await loginStep(page)
      await snap(page, testInfo, 'TC001-Passo01-Home')
    }) // fim do passo 1

    //Início do passo 2
    await test.step('Login com Sucesso', async () => {
      await successLoginFillStep(page)
      await snap(page, testInfo, 'TC001-Passo02A-Login_Preenchido')
      await successLoginClickStep(page)
      await snap(page, testInfo, 'TC001-Passo02B-Inventory')
    }) // fim do passo 2

    // Inicio do passo 3
    await test.step('Adicionar mochila no carrinho', async () => {
      const seletor_mochila = page
        .locator('.inventory_item')
        .filter({ hasText: /Backpack/ })
      await seletor_mochila.getByRole('button', { name: /Add to cart/ }).click()

      await expect(page.locator('.shopping_cart_badge')).toHaveText('1')
      await snap(page, testInfo, 'TC001-Passo03-Mochila-Adicionada')
    }) // fim do passo 3

    // Início do passo 4
    await test.step('Ir para o carrinho', async () => {
      await addToCartStep(page)
      await snap(page, testInfo, 'TC001-Passo4-Carrinho-Conferido')
    })// fim do passo 4

    // Início do passo 5
    await test.step('Realizar Checkout', async () => {
      await checkOutStep(page)
      await snap(page, testInfo, 'TC001-Passo5-Checkout')
    })// fim do passo 5

    // Início do passo 6
    await test.step('Validar checkout', async () => {
      await checkOutOverviewStep(page)
      await snap(page, testInfo, 'TC001-Passo6-checkout-overview')
    })// fim do passo 6

    // Início do passo 7
    await test.step('Fianlizar checkout', async () => {
      await checkOutCompleteStep(page)
      await snap(page, testInfo, 'TC001-Passo7-checkout-finalizado')
    })// fim do passo 7

  }) // fim do test 1

  // inicio do test 2
  test('Comprar Mochila Detalhes', async ({ page }, testInfo) => {
    testInfo.setTimeout(testInfo.timeout + 15000)

    // Inicio do Passo 1
    await test.step('Acessar SauceDemo.com', async () => {
      await loginStep(page)
      await snap(page, testInfo, 'TC002-Passo01-Home')
    }) // fim do passo 1

    // Inicio do passo 2
    await test.step('Login com Sucesso', async () => {
      await successLoginFillStep(page) // preenche email e senha
      await snap(page, testInfo, 'TC002-Passo02A-Login_Preenchido')
      await successLoginClickStep(page) // clique para entrar
      await snap(page, testInfo, 'TC002-Passo02B-Inventory')
    }) // fim do passo 2

    // Inicio do passo 3
    await test.step('Abrir pagina da mochila e adicionar no carrinho', async () => {
      // Parte 3.1 - Abrir a pagina da mochila
      // ação // código de produto: 4 = mochila
      await page.locator('[data-test="item-4-title-link"]').click()
      // verificações
      // Estamos na pagina certa?
      await expect(page).toHaveURL(/inventory-item\.html/) // url
      await expect(page).toHaveTitle('Swag Labs') // title (guia)
      await expect(page.locator('[data-test="back-to-products"]')).toHaveText(
        'Back to products'
      ) // text
      // As informações do produto estão certas?
      await expect(
        page.locator('[data-test="inventory-item-name"]')
      ).toHaveText('Sauce Labs Backpack')
      await expect(
        page.locator('[data-test="inventory-item-price"]')
      ).toHaveText('$29.99')

      await snap(page, testInfo, 'TC002-Passo03_1-Inventory_Item')

      // Parte 3.2 - Adicionar produto no carrinho
      // ação
      await page.locator('[data-test="add-to-cart"]').click()
      // verificações
      await expect(page.locator('.shopping_cart_badge')).toHaveText('1')
      await snap(page, testInfo, 'TC002-Passo03_2-Mochila-Adicionada')
    }) // fim do passo 3

    // Início do passo 4
    await test.step('Ir para o carrinho', async () => {
      addToCartStep(page)
      await snap(page, testInfo, 'TC002-Passo4-Carrinho-Conferido')
    })// fim do passo 4

    // Início do passo 5
    await test.step('Realizar Checkout', async () => {
      await checkOutStep(page)
      await snap(page, testInfo, 'TC002-Passo5-Checkout')
    })// fim do passo 5

    // Início do passo 6
    await test.step('Validar checkout', async () => {
      await checkOutOverviewStep(page)
      await snap(page, testInfo, 'TC002-Passo6-checkout-overview')
    })// fim do passo 6

    // Início do passo 7
    await test.step('Fianlizar checkout', async () => {
      await checkOutCompleteStep(page)
      await snap(page, testInfo, 'TC002-Passo7-checkout-finalizado')
    })// fim do passo 7


  }) // fim do test 2


}) // fim do describe
