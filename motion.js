// Движение текста: общий файл для сайтов и витрины.
// data-t задаёт характер появления: rise (строки поднимаются из-за края), write (пишется по букве),
// track (буквы сходятся, как набор гравёра), focus (наводится резкость), sub (слова идут как субтитры),
// flip (слова переворачиваются, как страницы), slide (строка выезжает из корешка), fade.
// data-d добавляет задержку в миллисекундах. При «уменьшении движения» текст не трогается.
const motion = {
  byChar: ["write", "track"],
  split(node, unit, state) {
    if (node.nodeType === 3) {
      const fragment = document.createDocumentFragment()
      for (const part of node.textContent.split(/([^\S\u00a0]+)/)) {
        if (!part) continue
        if (/^\s+$/.test(part)) { fragment.append(" "); continue }
        const word = document.createElement("span"), inner = document.createElement("span")
        word.className = "w"
        word.style.setProperty("--i", state.words++)
        if (unit === "chars") {
          for (const letter of part) {
            const char = document.createElement("span")
            char.className = "c"
            char.style.setProperty("--c", state.chars++)
            char.textContent = letter
            inner.append(char)
          }
        } else inner.textContent = part
        word.append(inner)
        fragment.append(word)
      }
      node.replaceWith(fragment)
    } else if (node.nodeType === 1 && !node.matches("svg, img, picture, br, button, input, select")) [...node.childNodes].forEach(child => motion.split(child, unit, state))
  },
  lines(element) {
    let line = -1, top = null
    for (const word of element.querySelectorAll(".w")) {
      if (top === null || Math.abs(word.offsetTop - top) > 4) { line++; top = word.offsetTop }
      word.style.setProperty("--l", line)
    }
  },
  count(node) {
    const target = Number(node.dataset.count), started = performance.now(), duration = 1400
    const tick = now => {
      const progress = Math.min(1, (now - started) / duration)
      node.textContent = Math.round(target * (1 - Math.pow(1 - progress, 3)))
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  },
  start() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { document.querySelectorAll("[data-count]").forEach(node => { node.textContent = node.dataset.count }); return }
    document.documentElement.classList.add("motion")
    const texts = [...document.querySelectorAll("[data-t], [data-split]")]
    for (const element of texts) {
      if (/^H[1-3]$/.test(element.tagName)) element.setAttribute("aria-label", element.textContent.replace(/\s+/g, " ").trim())
      const state = { words: 0, chars: 0 }
      motion.split(element, motion.byChar.includes(element.dataset.t) ? "chars" : "words", state)
      element.style.setProperty("--n", state.chars || state.words)
      if (element.dataset.d) element.style.setProperty("--d", element.dataset.d + "ms")
    }
    const measure = () => texts.forEach(motion.lines)
    measure()
    document.fonts.ready.then(measure)
    const pending = new Set()
    const reveal = element => {
      element.classList.add("in")
      if (element.dataset.count) motion.count(element)
      watch.unobserve(element)
      pending.delete(element)
    }
    const watch = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) reveal(entry.target) }), { rootMargin: "0px 0px -7% 0px" })
    // При быстрой прокрутке или переходе по якорю блок может проскочить экран: всё, что осталось выше, показывается сразу.
    let sweeping = false
    addEventListener("scroll", () => {
      if (sweeping || !pending.size) return
      sweeping = true
      requestAnimationFrame(() => {
        sweeping = false
        for (const element of pending) if (element.getBoundingClientRect().bottom < 0) reveal(element)
      })
    }, { passive: true })
    // Первый экран начинает движение сразу после шрифтов, остальное ждёт прокрутки.
    document.fonts.ready.then(() => requestAnimationFrame(() => {
      document.body.classList.add("ready")
      document.querySelectorAll("[data-t], [data-r], [data-count]").forEach(element => { pending.add(element); watch.observe(element) })
    }))
  }
}
