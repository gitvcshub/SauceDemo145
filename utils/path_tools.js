const fs = require('fs')
const path = require('path')

function pad2(num) {return String(num).padStart(2, '0')

}

function computeRunFolder(baseDir){

    if (process.env.RUN_TAG){
        const tag = process.env.RUN_TAG.replace(/[^\w-:.]/g, '_') 
        const runDir = path.join(baseDir, tag)
        fs.mkdirSync(runDir, {recursive: true})

        return runDir
    }

    const now = new Date()
    const yyyy = now.getFullYear()      // Ano com 4 dígitos
    const mm = pad2(now.getMonth())     // Mês com 2 digitos
    const dd = pad2(now.getDate())      // Dia com 2 digitos
    const hh = pad2(now.getHours())     // Hora com 2 digitos
    const min = pad2(now.getMinutes())   // Minutos com 2 digitos
    const ss = pad2(now.getSeconds())   // Segundos com 2 digitos

    const runDir = path.join(baseDir, `${yyyy}`, `${mm}`, `${dd}`, `${hh}-${min}-${ss}`)
    fs.mkdirSync(runDir, {recursive: true})

    return runDir
        
}

function ensureSubdirs(runDir){
    const dirs = {
        runDir,
        resultsDir: path.join(runDir, 'test-results'),
        screenShotsDir: path.join(runDir, 'screenshots')
    }
    Object.values(dirs).forEach(d => {
        if (!fs.existsSync(d)) fs.mkdirSync(d, {recursive: true})
    })

    return dirs
}

module.exports = { computeRunFolder, ensureSubdirs }