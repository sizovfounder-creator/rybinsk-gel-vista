// Рыбинск 4.0 · общая часть для пяти концепций: факты, фото, форма брони, окна и движение текста.
// Концепции лежат в concepts.js. Данные, которые меняет сотрудник, в content.js.
"use strict"

const $ = (selector, root = document) => root.querySelector(selector)
const all = (selector, root = document) => [...root.querySelectorAll(selector)]
const qs = new URLSearchParams(location.search)
const kinds = ["vista"]
const kind = kinds.includes(qs.get("v")) ? qs.get("v") : "vista"
const clock = () => new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Moscow", dateStyle: "short", timeStyle: "short" }).format(new Date()).split(" ")
const autoNight = () => { const hour = Number(clock()[1].split(":")[0]); return hour >= 18 || hour < 6 }
const night = qs.get("time") === "auto" ? autoNight() : qs.get("time") === "night"
const winter = (qs.get("season") || content.season) === "winter"
const hours = content.hours[winter ? "winter" : "summer"]
const reduce = matchMedia("(prefers-reduced-motion: reduce)")
const link = params => "restaurant.html?" + new URLSearchParams({ ...Object.fromEntries(qs), v: kind, ...params })
document.documentElement.classList.add("js")
document.body.className = [kind, night ? "night" : "", winter ? "winter" : "", qs.get("labels") === "1" ? "" : "no-labels"].join(" ").trim()

const paths = {
  phone: "M5 3H3Q2 3 2 5C3 14 10 21 19 22Q21 22 21 20V16L16 14L13 17Q9 15 7 11L10 8L8 3Z",
  letter: "M21 11C21 16 17 20 11 20L4 22L5 17A9 9 0 1 1 21 11ZM8 11H8.1M12 11H12.1M16 11H16.1",
  right: "M1 12H23M16 5L23 12L16 19", left: "M23 12H1M8 5L1 12L8 19", up: "M5 19L19 5M7 5H19V17", down: "M12 2V22M5 15L12 22L19 15",
  pin: "M20 10Q20 15 12 22Q4 15 4 10A8 8 0 0 1 20 10M15 10A3 3 0 1 1 9 10A3 3 0 1 1 15 10",
  time: "M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M12 6V12L16 14.5",
  close: "M5 5L19 19M19 5L5 19", burger: "M2 8.5H22M2 15.5H22", plus: "M12 5V19M5 12H19", minus: "M5 12H19",
  play: "M7 4L20 12L7 20Z", pause: "M8 4V20M16 4V20", file: "M6 2H14L19 7V22H6ZM14 2V7H19M9 13H16M9 17H16",
  scissors: "M6 9A3 3 0 1 0 6 3A3 3 0 0 0 6 9ZM6 21A3 3 0 1 0 6 15A3 3 0 0 0 6 21ZM8.2 7.8L21 19M8.2 16.2L21 5"
}
const icon = key => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[key]}"/></svg>`
const phone = "+7 (989) 772-02-88", tel = "tel:+79897720288", tg = "https://t.me/+79897720288", mail = "info@rybinsk-gel.ru"
const address = "Геленджик, Лермонтовский бульвар, 9"
const route = "https://yandex.ru/maps/?rtext=~44.567171,38.073854&rtt=auto"
const legalName = "ООО «Рыбинск» · ИНН 9703027370 · КПП 770301001"
const rouble = value => value.toLocaleString("ru") + " ₽"
const two = value => String(value).padStart(2, "0")
const roman = ["I", "II", "III", "IV", "V", "VI", "VII"]
const picture = (name, alt, eager = false, small = name) =>
  `<picture><source media="(max-width:760px)" srcset="media/${small}-sm.webp"><img ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" src="media/${name}.webp" alt="${alt}"></picture>`

const formula = ["Море на\u00a0столе", "и\u00a0за\u00a0окном"]
// Единая формулировка кухни из ТЗ стоит сразу под заголовком.
const lead = "Рыба и\u00a0морепродукты по‑средиземноморски на\u00a0берегу Геленджикской бухты."
const heroAlt = "Ресторан «Рыбинск» на берегу Геленджикской бухты"

// Порядок блоков повторяет день гостя: обед, пляж, дети, закат на веранде, вечер в зале.
// layout: full — кадр во всю ширину, right и left — кадр сбоку от текста.
const advantages = [
  { short: "Рыба и морепродукты", rubric: "Кухня", title: "Большой", tail: "улов", layout: "full", photo: "fish", alt: "Рыба на тарелках с синей каймой",
    text: "Черноморский калкан, азовские бычки, дальневосточные устрицы, камчатский краб. К ним мезе и паста, как принято у Средиземного моря. А для тех, кто не ест рыбу, мясо и пицца из дровяной печи." },
  { short: "Пляж у ресторана", rubric: "Пляж", layout: "right", photo: "beach-rd", alt: "Шезлонги под полосатыми зонтами", summer: "Работает летом",
    ...(winter ? { title: "Зонты", tail: "вернутся", text: "Шезлонги и пляжная веранда ждут лета. А зимнее море хорошо видно из зала, там тепло." }
      : { title: "До моря", tail: "рукой подать", text: "Пляж начинается прямо у ресторана. Летом здесь легко провести весь день: утром у воды, в полдень в тени полосатого зонта, вечером за столом на веранде." }) },
  { short: "С детьми", rubric: "Детям", title: "Маленьким", tail: "мореплавателям", layout: "left", photo: "family", alt: "Накрытый стол и мягкий диван в полоску", summer: "Детские уголки работают летом",
    text: "В команду берём с любого возраста. Для детей есть своё меню, игры и раскраски" + (winter ? "." : ", а летом ещё и детские уголки на пляже и на веранде.") },
  { short: "Веранда с видом на бухту", rubric: "Веранда", title: "Места", tail: "в\u00a0первом ряду", layout: "full", photo: winter || night ? "soft" : "sun", alt: "Стол на веранде, солнце садится в море",
    text: "Веранда выходит прямо на бухту. А когда солнце уходит за горизонт, даже разговор за столом ненадолго стихает." },
  { short: "Зал с оливой", rubric: "Зал", title: "Тихая", tail: "гавань", layout: "right", photo: "olive", alt: "Зал с оливковым деревом и плетёными лампами",
    text: "Когда на море ветер, здесь спокойно. Посреди зала стоит оливковое дерево, над столами висят плетёные лампы, а за большими окнами та же бухта." }
]
// Неразрывный пробел после коротких слов, чтобы предлоги не висели в конце строки.
const nb = text => text.replace(/(^|[\s(«])([А-Яа-яЁё]{1,2}) (?=\S)/g, "$1$2\u00a0").replace(/(^|[\s(«])([А-Яа-яЁё]{1,2}) (?=\S)/g, "$1$2\u00a0")
advantages.forEach(item => { item.text = nb(item.text) })
// Третье число — отношение ширины кадра к высоте: по нему лента знает размер кадра до загрузки.
const gallery = [["blue", "Стол у окна, за ним бухта", 0.667], ["beach-rd", "Шезлонги под полосатыми зонтами", 1.5], ["horizon", "Солнце садится в море", 1.5], ["seafood", "Морепродукты на белой скатерти у воды", 0.667], ["wide", "Зал с плетёными лампами", 1.5],
  ["glass", "Бокал с апельсином и льдом", 1.5], ["pier", "Подруги за столом на пирсе", 1.5], ["night", "Столики в саду", 1.5, "Столики в саду"], ["lemon", "Лимоны и зелень в вазе", 0.667], ["boat", "Парусник в бухте, вид из-за стола", 0.667]]
if (winter) gallery.splice(0, 3, ["wintertable", "Стол со свечами у окна", 0.667], ["soup", "Рыбный суп", 1.5], ["lights", "Вечерний свет на веранде", 1.5])
const seats = [[110, "Зал и балкон"], [85, "Летняя веранда"], [95, "Пляжная веранда"]]
const news = content.news.filter(item => item.until >= clock()[0]).slice(0, 3)

// ---------- Общие кусочки разметки ----------
const nav = '<a href="#about">Ресторан</a><a href="#menu">Меню</a><a href="#gallery">Галерея</a><a href="#events">Мероприятия</a><a href="#contacts">Контакты</a>'
const logo = '<a href="#top" class="logo" aria-label="Рыбинск, наверх"><img src="media/brand.webp" alt="Рыбинск" width="1351" height="449"></a>'
const call = `<a href="${tel}" class="call">${icon("phone")}<span>${phone}</span></a>`
const reserve = '<a class="btn" href="#booking">Забронировать</a>'
const actions = `<div class="actions">${reserve}<a class="btn ghost" href="${tel}">${icon("phone")}Позвонить</a><a class="more" href="#menu">Смотреть меню ${icon("down")}</a></div>`
const whereLine = `<a class="meta" href="#contacts">${icon("pin")}<span>${address}</span></a>`
const whenLine = `<a class="meta" href="#contacts">${icon("time")}<span>Ежедневно, ${hours.join("–")}</span></a>`
const five = `<ol class="five" aria-label="Коротко о ресторане">${advantages.map((item, i) => `<li><a href="#adv-${i + 1}">${item.short}</a></li>`).join("")}</ol>`
const base = `<div class="hero-base">${whereLine}${five}${whenLine}</div>`
const seasonNote = item => winter && item.summer ? `<p class="season-note">${item.summer}</p>` : ""
const pdf = Object.entries(content.menus).map(([key, item]) => item.available
  ? `<a href="media/${key}.pdf" target="_blank" rel="noopener">${icon("file")}<span>${item.title}<small>PDF${item.date ? " · обновлено " + item.date : ""}</small></span>${icon("up")}</a>`
  : `<a href="${tel}">${icon("phone")}<span>${item.title}<small>Расскажем по телефону</small></span></a>`).join("")
const chats = `<a class="chat" target="_blank" rel="noopener" href="${tg}">Telegram ${icon("up")}</a>${content.max ? `<a class="chat" target="_blank" rel="noopener" href="${content.max}">MAX ${icon("up")}</a>` : '<button class="chat" type="button" data-copy>MAX · скопировать номер</button>'}`
const hoursList = `<dl class="hours"><div class="${winter ? "" : "now"}"><dt>Летом</dt><dd>${content.hours.summer.join("–")}</dd></div><div class="${winter ? "now" : ""}"><dt>Зимой</dt><dd>${content.hours.winter.join("–")}</dd></div></dl>`
const mapBlock = `<div class="map"><button class="open-map" type="button"><span>${icon("pin")}Показать на Яндекс Картах</span></button><iframe hidden title="Рыбинск на карте" loading="lazy" data-src="https://yandex.ru/map-widget/v1/?ll=38.073854%2C44.567171&z=16&pt=38.073854,44.567171,pm2rdm"></iframe></div>`
const routeLink = `<a class="under" target="_blank" rel="noopener" href="${route}">Построить маршрут ${icon("up")}</a>`
const zoom = (src, caption, inner = picture(src, caption)) => `<button class="zoom" type="button" aria-label="Увеличить · ${caption}">${inner}</button>`

// Поля брони одинаковы во всех концепциях, различается только их раскладка.
const field = {
  chips: '<div class="chips"><button type="button" data-day="0">Сегодня</button><button type="button" data-day="1">Завтра</button></div>',
  date: '<input type="date" name="date" required>',
  time: '<select name="time" required></select>',
  stepper: `<div class="stepper"><button type="button" data-step="-1" aria-label="Меньше гостей">${icon("minus")}</button><input name="count" type="number" inputmode="numeric" min="1" max="110" value="2" required aria-label="Число гостей"><button type="button" data-step="1" aria-label="Больше гостей">${icon("plus")}</button></div>`,
  guest: '<input name="guest" required autocomplete="given-name" maxlength="60">',
  phone: '<input name="phone" type="tel" required autocomplete="tel" maxlength="22" placeholder="+7">',
  reason: '<input name="reason" maxlength="120" placeholder="День рождения, годовщина">',
  agree: '<label class="check"><input type="checkbox" name="agree" required><span>Даю согласие на обработку данных. <a href="media/policy.pdf" target="_blank" rel="noopener">Политика</a></span></label>',
  submit: label => `<button class="btn" type="submit">${label} ${icon("right")}</button>`,
  result: `<p class="form-error" role="alert"></p><div class="draft" hidden><p class="eyebrow">Осталось отправить</p><p class="draft-text"></p><div class="draft-actions"><a class="btn" target="_blank" rel="noopener" data-send>Отправить в Telegram ${icon("up")}</a><button type="button" class="btn ghost" data-copy-draft>Скопировать текст</button></div><p class="draft-note">Бронь действует после нашего ответа.</p></div>`
}
const honest = "Отправьте заявку нам в\u00a0Telegram, мы ответим и\u00a0подтвердим бронь."

// ---------- Сборка страницы ----------
const mount = concept => {
  const studio = "index.html?" + new URLSearchParams({ season: winter ? "winter" : "summer", time: qs.get("time") || "day" })
  document.body.insertAdjacentHTML("afterbegin", `
<a class="skip" href="#main">К содержанию</a>
<header class="bar">${logo}<nav aria-label="Разделы">${nav}</nav><div class="tools">${call}<a class="btn small" href="#booking">Забронировать</a><button class="burger" type="button" aria-label="Открыть разделы">${icon("burger")}</button></div></header>
<main id="main">
<section class="hero" id="top">${concept.hero()}</section>
<section id="about">${concept.about()}</section>
<section id="menu">${concept.menu()}</section>
${news.length ? `<section id="news"><p class="eyebrow">Сейчас в ресторане</p><div class="news">${news.map(item => `<article><h3>${item.title}</h3><p>${item.description}</p></article>`).join("")}</div></section>` : ""}
<section id="gallery">${concept.gallery()}</section>
<section id="events">${concept.events()}</section>
<section id="booking">${concept.booking()}</section>
</main>
<footer id="contacts">${concept.contacts()}
  <div class="legal"><span>${legalName}</span><a href="media/policy.pdf" target="_blank" rel="noopener">Политика обработки данных</a>
    <span class="demo">Посмотреть: <a href="${link({ season: winter ? "summer" : "winter" })}">${winter ? "лето" : "зима"}</a><a href="${link({ time: night ? "day" : "night" })}">${night ? "день" : "вечер"}</a></span></div></footer>
<div class="dock"><a class="btn" href="#booking">Забронировать</a><a href="${tel}">${icon("phone")}Позвонить</a><button id="write" type="button">${icon("letter")}Написать</button></div>
<dialog id="drawer" aria-label="Разделы"><button class="close" type="button" aria-label="Закрыть">${icon("close")}</button>${logo}<nav>${nav}</nav>${reserve}${call}</dialog>
<dialog id="messenger" aria-labelledby="messenger-title"><button class="close" type="button" aria-label="Закрыть">${icon("close")}</button><h2 id="messenger-title">Написать <i>ресторану</i></h2>${chats}${call}</dialog>
<dialog id="lightbox" aria-label="Просмотр фотографий"><button class="close" type="button" aria-label="Закрыть">${icon("close")}</button><img alt="" src="media/sea-sm.webp"><div><button type="button" aria-label="Назад">${icon("left")}</button><span aria-live="polite"></span><button type="button" aria-label="Далее">${icon("right")}</button></div></dialog>`)
  wire()
  concept.init?.()
  motion.start()
}

const swipe = (element, handler) => {
  let start
  element.addEventListener("touchstart", event => { start = event.touches[0] }, { passive: true })
  element.addEventListener("touchend", event => {
    if (!start) return
    const dx = event.changedTouches[0].clientX - start.clientX, dy = event.changedTouches[0].clientY - start.clientY
    if (Math.abs(dx) > 48 && Math.abs(dx) > 1.5 * Math.abs(dy)) handler(dx < 0 ? 1 : -1)
    start = null
  }, { passive: true })
}

// Прокрутка сообщает блокам долю пройденного пути: --p от 0 (блок входит снизу) до 1 (уходит вверх).
const onProgress = (elements, apply) => {
  if (!elements.length) return
  let frame = 0
  const update = () => {
    frame = 0
    for (const element of elements) {
      const box = element.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, (innerHeight - box.top) / (innerHeight + box.height)))
      apply ? apply(element, p, box) : element.style.setProperty("--p", p.toFixed(4))
    }
  }
  const request = () => { frame ||= requestAnimationFrame(update) }
  addEventListener("scroll", request, { passive: true })
  addEventListener("resize", request)
  update()
}

// ---------- Общая механика ----------
const wire = () => {
  $(".burger").onclick = () => $("#drawer").showModal()
  $("#write").onclick = () => $("#messenger").showModal()
  all("dialog").forEach(dialog => dialog.addEventListener("click", event => {
    if (event.target === dialog || event.target.closest(".close") || (dialog.id !== "lightbox" && event.target.closest("a"))) dialog.close()
  }))
  all("[data-copy]").forEach(button => button.onclick = async () => {
    try { await navigator.clipboard.writeText("+79897720288"); button.textContent = "Номер скопирован" } catch { button.textContent = phone }
  })
  const onScroll = () => document.body.classList.toggle("scrolled", scrollY > innerHeight * 0.7)
  addEventListener("scroll", onScroll, { passive: true }); onScroll()

  // Лента с кнопками
  all("[data-slide]").forEach(button => button.onclick = () => {
    const reel = $(button.dataset.reel || ".reel"), step = reel.firstElementChild.offsetWidth + 16, end = reel.scrollWidth - reel.clientWidth, direction = Number(button.dataset.slide)
    reel.scrollTo({ left: direction > 0 && reel.scrollLeft >= end - 2 ? 0 : direction < 0 && reel.scrollLeft < 2 ? end : reel.scrollLeft + step * direction, behavior: reduce.matches ? "instant" : "smooth" })
  })

  // Строка меню показывает своё фото
  all("[data-dish]").forEach(button => {
    const show = () => all("[data-view] > *").forEach((element, i) => element.classList.toggle("on", i === Number(button.dataset.dish)))
    button.addEventListener("pointerenter", event => { if (event.pointerType === "mouse") show() })
    button.addEventListener("focus", show)
  })

  // Крупный план
  const lightbox = $("#lightbox")
  let shots = [], current = 0
  const expand = index => {
    current = (index + shots.length) % shots.length
    const [src, text] = shots[current], image = $("img", lightbox)
    image.src = src; image.alt = text
    $("span", lightbox).textContent = `${text} · ${current + 1} / ${shots.length}`
    if (!lightbox.open) lightbox.showModal()
  }
  for (const group of all("[data-zooms]")) {
    const buttons = all(".zoom", group)
    const images = buttons.map(button => [$("img", button).getAttribute("src"), $("img", button).alt])
    buttons.forEach((button, i) => button.addEventListener("click", () => { shots = images; expand(i) }))
  }
  all("#lightbox div button").forEach((button, i) => button.onclick = () => expand(current + (i ? 1 : -1)))
  lightbox.addEventListener("keydown", event => { if (["ArrowLeft", "ArrowRight"].includes(event.key)) expand(current + (event.key === "ArrowRight" ? 1 : -1)) })
  swipe(lightbox, direction => expand(current + direction))

  // Карта загружается только по нажатию
  $(".open-map").onclick = event => {
    const frame = $(".map iframe")
    frame.src = frame.dataset.src; frame.hidden = false; event.currentTarget.hidden = true
  }

  // Видео играет только в кадре
  const films = all("video[data-film]")
  const watchFilm = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting || reduce.matches || target.dataset.paused) { target.pause(); return }
    if (!target.hasAttribute("src")) target.src = `media/${target.dataset.film}.mp4`
    target.play().catch(() => {})
  }), { threshold: 0.1 })
  films.forEach(film => watchFilm.observe(film))

  booking()
}

// Бронь: сайт готовит текст, отправляет его сам гость
const booking = () => {
  const form = $("#booking form"), { date, time, phone: mobile, count, guest, agree, reason } = form.elements
  const error = $(".form-error"), draft = $(".draft")
  const slots = day => {
    const [today, now] = clock(), options = []
    for (let hour = parseInt(hours[0]); hour < (parseInt(hours[1]) || 24); hour++) {
      for (const minutes of ["00", "30"]) {
        const value = two(hour) + ":" + minutes
        if (day > today || (day === today && value > now)) options.push(value)
      }
    }
    return options
  }
  const shift = days => new Date(Date.parse(clock()[0]) + days * 86400000).toISOString().slice(0, 10)
  const human = value => value ? value.split("-").reverse().join(".") : "…"
  const compose = () => `Здравствуйте! Хочу забронировать стол на ${human(date.value)} в ${time.value || "…"}. Гостей: ${Number(count.value) || "…"}. ${guest.value.trim() || "Имя"}, ${mobile.value.trim() || "телефон"}.${reason.value.trim() ? " Повод: " + reason.value.trim() + "." : ""}`
  // Живые поля: письмо на открытке, корешок билета и строка журнала показывают заявку по мере заполнения.
  const live = () => {
    const values = { text: compose(), date: human(date.value), time: time.value || "…", count: Number(count.value) || "…", guest: guest.value.trim() || "…" }
    all("[data-live]").forEach(node => { node.textContent = values[node.dataset.live] })
  }
  const fillTimes = () => {
    const values = slots(date.value), keep = time.value
    time.replaceChildren(...values.map(value => new Option(value, value, false, value === (values.includes(keep) ? keep : "19:00"))))
    if (!values.length) time.add(new Option("Выберите другую дату", ""))
    all(".chips button").forEach(button => button.setAttribute("aria-pressed", String(shift(Number(button.dataset.day)) === date.value)))
    live()
  }
  const hideDraft = () => { draft.hidden = true; error.textContent = ""; live() }
  date.min = clock()[0]
  date.value = slots(date.min).length ? date.min : shift(1)
  if (!slots(date.min).length) $('[data-day="0"]').disabled = true
  date.onchange = fillTimes
  all(".chips button").forEach(button => button.onclick = () => { date.value = shift(Number(button.dataset.day)); fillTimes(); hideDraft() })
  all("[data-step]").forEach(button => button.onclick = () => {
    count.value = Math.min(110, Math.max(1, (Number(count.value) || 1) + Number(button.dataset.step))); hideDraft()
  })
  form.addEventListener("input", hideDraft)
  fillTimes()
  form.addEventListener("submit", event => {
    event.preventDefault()
    const fail = (input, text) => { error.textContent = text; input.focus() }
    if (!slots(date.value).includes(time.value)) { fillTimes(); return fail(date, "В это время мы закрыты. Выберите другое.") }
    if (!(Number(count.value) >= 1 && Number(count.value) <= 110)) return fail(count, "Сколько вас будет? От 1 до 110.")
    if (!guest.value.trim()) return fail(guest, "Напишите, как к вам обращаться.")
    if (!/^\+?[\d ()-]+$/.test(mobile.value) || !/^\d{10,15}$/.test(mobile.value.replace(/\D/g, ""))) return fail(mobile, "Проверьте номер телефона.")
    if (!agree.checked) return fail(agree, "Поставьте галочку о согласии на обработку данных.")
    const text = compose()
    $(".draft-text").textContent = text
    $("[data-send]").href = tg + "?text=" + encodeURIComponent(text)
    draft.hidden = false
    draft.scrollIntoView({ block: "center", behavior: reduce.matches ? "instant" : "smooth" })
  })
  $("[data-copy-draft]").onclick = async event => {
    try { await navigator.clipboard.writeText($(".draft-text").textContent); event.currentTarget.textContent = "Текст скопирован" } catch { event.currentTarget.textContent = "Выделите текст и скопируйте" }
  }
}
