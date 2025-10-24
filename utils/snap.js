const fs = require('fs')
const path = require('path')

const SHOTS_DIR = process.env.SCREENSHOTS_DIR

function safeName(name) {
    return String(name).replace(/[^\w-:.]/g, '_').slice(0, 120)
}

/**
* salvar o screenshot quando solicitado com nome amigável
* @param { import('@playwright/test').Page } page
* @param { import('@playwright/test').TestInfo } testInfo
* @param { string } label
*/

async function snap(page, testInfo, label) {
    const file = `${safeName(testInfo.title)}/${safeName(label)}.png`
    const dest = path.join(SHOTS_DIR, file)

    fs.mkdirSync(SHOTS_DIR, {recursive: true})
    await page.screenshot({ path: dest, fullPage: true }) //tira o print
    return dest
}

module.exports = { snap }