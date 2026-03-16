import puppeteer from 'puppeteer';

(async () => {
    try {
        const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
        const page = await browser.newPage();
        await page.goto('http://localhost:5173/account-verification', { waitUntil: 'networkidle0' });

        const dimensions = await page.evaluate(() => {
            const btn = document.querySelector('.btn') as HTMLElement;
            const otpFlex = document.querySelector('.flex.gap-3') as HTMLElement;
            const form = document.querySelector('form.w-fit') as HTMLElement;
            const inputs = document.querySelectorAll('input[type="text"]');

            return {
                btn: btn ? {
                    width: btn.offsetWidth,
                    classes: btn.className,
                    wFull: btn.style.width,
                    rect: btn.getBoundingClientRect()
                } : null,
                otpFlex: otpFlex ? {
                    width: otpFlex.offsetWidth,
                    classes: otpFlex.className,
                    rect: otpFlex.getBoundingClientRect()
                } : null,
                form: form ? {
                    width: form.offsetWidth,
                    classes: form.className,
                    rect: form.getBoundingClientRect()
                } : null,
                viewport: {
                    width: window.innerWidth
                },
                inputs: Array.from(inputs).map(i => ({
                    w: (i as HTMLElement).offsetWidth,
                    cls: i.className
                }))
            };
        });

        console.log(JSON.stringify(dimensions, null, 2));
        await browser.close();
    } catch (e) {
        console.log(e);
    }
})();
