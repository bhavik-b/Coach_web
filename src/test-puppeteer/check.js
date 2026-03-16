import puppeteer from 'puppeteer'
;(async () => {
  try {
    const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] })
    const page = await browser.newPage()
    await page.goto('http://localhost:5173/account-verification', { waitUntil: 'networkidle0' })

    const dims = await page.evaluate(() => {
      const btn = document.querySelector('.btn') || {}
      const otpFlex = document.querySelector('.flex.gap-3') || {}
      const form = document.querySelector('form.w-fit') || {}
      const firstInput = document.querySelector('input[type="text"]') || {}

      return {
        btnWidth: btn.offsetWidth,
        otpFlexWidth: otpFlex.offsetWidth,
        formWidth: form.offsetWidth,
        inputWidth: firstInput.offsetWidth,
        inputClasses: firstInput.className,
      }
    })

    console.log(JSON.stringify(dims, null, 2))
    await browser.close()
  } catch (e) {
    console.log(e)
  }
})()
