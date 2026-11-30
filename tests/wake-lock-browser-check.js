;(async () => {
  const $ = selector => document.querySelector(selector)
  const requests = window.screenWakeLockRequests
  if (requests?.length !== 1) throw new Error('Opening the app must request a wake lock')
  const lock = await requests[0]
  const views = []

  async function checkView(selector, name) {
    await new Promise(requestAnimationFrame)
    if (!$(selector).checkVisibility()) throw new Error(`${name} is hidden`)
    if (lock.type !== 'screen' || lock.released || requests.length !== 1) {
      throw new Error(`The original screen wake lock is not active in ${name}`)
    }
    views.push(name)
  }

  await checkView('#tea-guide', 'Herbaty')
  $('[aria-controls="matcha-guide"]').click()
  await checkView('#matcha-classic', 'Matcha Klasyczna')
  $('[aria-controls="matcha-latte"]').click()
  await checkView('#matcha-latte', 'Matcha Latte')
  $('[aria-controls="tea-guide"]').click()
  await checkView('#tea-guide', 'Herbaty after switching back')
  return views
})()
