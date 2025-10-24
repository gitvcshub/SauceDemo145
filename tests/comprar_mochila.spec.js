// 1 - Referência e bibliotecas
const { test, expect } = require('@playwright/test')

// 2 - Classe ou funções métodos
// Um script pode executar de forma:
// - Sincrona : Simultâneo. Ex: ligação de voz
// - Assincrona: Não Simultâneo/Separados. Ex: envio de email, mensagem de texto whatsapp
test('Realizar o fluxo de compra da mochila', async ({ page }) => {
  await page.goto('https://www.saucedemo.com')
  await expect(page).toHaveURL('https://www.saucedemo.com')
  const botao_login = page.locator('#login-button')
  await expect(botao_login).toHaveText('Login')

  await page.fill('[name="user-name"]', 'standard_user')
  await page.fill('[placeholder="Password"]', 'secret_sauce')
  await botao_login.click()
  await page.waitForLoadState('networkidle')
  await expect(page).toHaveURL(/.*inventory/)

    // Se precisar mudar de valor 2 ou mais vezes
    // Trocar de const (constante) para let (variável)
  let tituloSecao = '.title' //cssSelector
  await expect(page.locator(tituloSecao)).toHaveText('Products') 

  // botão adicionar da mochila
  const btnAdicionar = 'xpath=/html/body/div/div/div/div[2]/div/div/div/div[1]/div[2]/div[2]/button'

  await page.locator(btnAdicionar).click()

  // Verificar se exibe o nº 1 no carrinho de compras
  const icoQuantCart = '[class="shopping_cart_badge"]'      
  // const icoQuantCart = '#shopping_cart_container > a' //Selector
  await expect(page.locator(icoQuantCart)).toHaveText('1') 

  // Clicar no icone do carrinho (nº 1)
  await page.locator(icoQuantCart).click()

  // Verificar se está na página certa - Cart
  await expect(page).toHaveURL(/.*cart/)

  // tituloSecao permanece igual ao da página Inventory
  await expect(page.locator(tituloSecao)).toHaveText('Your Cart')

  // Verificar dados funcionais
  await expect(page.locator('[class="cart_quantity"]')).toHaveText("1")
  await expect(page.locator('[class="inventory_item_name"]')).toHaveText("Sauce Labs Backpack")
  await expect(page.locator('[class="inventory_item_price"]')).toContainText("29.99")

  // Espera de 1 segundo
  await page.waitForTimeout(1000) // mal visto // alfinete // temporária
}) // final do teste
