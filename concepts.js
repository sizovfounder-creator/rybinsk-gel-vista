// Рыбинск 4.0 · пять концепций. У каждой свой первый экран, свои разделы и свой характер движения текста.
"use strict"

const head = (eyebrow, title, motionKind, note = "", extra = "") =>
  `<div class="section-head"><div><p class="eyebrow">${eyebrow}</p><h2 data-t="${motionKind}">${title}</h2></div>${note ? `<p class="head-note" data-t="fade" data-d="250">${note}</p>` : ""}${extra}</div>`
const menuNote = ""
const eventsNote = "Свадьба, юбилей или просто повод увидеть всех своих. Летом накроем на\u00a0одной из\u00a0двух веранд, зимой в\u00a0зале с\u00a0балконом."
const eventsCall = `<a class="btn ghost" href="${tel}">${icon("phone")}Обсудить праздник</a>`
const contactCells = `
  <div><p class="eyebrow">Адрес</p><p class="big">Геленджик,<br>Лермонтовский бульвар, 9</p>${routeLink}</div>
  <div><p class="eyebrow">Часы работы</p><p class="big">Ежедневно</p>${hoursList}</div>
  <div><p class="eyebrow">Связаться</p>${call}<div class="chats">${chats}</div><a class="under" href="mailto:${mail}">${mail}</a></div>`
const issue = winter ? "Зимний выпуск" : "Летний выпуск"
const lower = text => text[0].toLowerCase() + text.slice(1)

const concepts = {
  // 01 · Веранда. Вид за раздвижным остеклением: створки расходятся, слова стоят на подоконнике.
  vista: {
    hero() {
      // Зимой — снимки из версии 2.0: стол со свечами у окна днём, зал с ёлкой вечером.
      const cover = winter ? (night ? "winterhall" : "wintertable") : night ? "sun" : "table"
      const frame = cover === "wintertable" ? ";--ar:.667;--py:.62" : ""
      return `<div class="vista-view" role="img" aria-label="${heroAlt}" style="--photo:url(media/${cover}.webp);--photo-sm:url(media/${cover}-sm.webp)${frame}">${[0, 1, 2, 3].map(i => `<i style="--n:${i}"></i>`).join("")}</div>
      <div class="vista-sill"><div><p class="eyebrow" data-t="fade" data-d="700">Ресторан Аркадия Новикова · Геленджик</p><h1 data-t="rise" data-d="900">${formula[0]} <i>${formula[1]}</i></h1></div>
        <div class="vista-side"><p class="lead" data-t="fade" data-d="1500">${lead}</p>${actions}</div></div>${base}`
    },
    about: () => `<div class="views">${advantages.map((item, i) => `<article class="view ${item.layout}" id="adv-${i + 1}">
        <div class="view-window" data-par data-r="photo">${picture(item.photo, item.alt)}</div>
        <div class="view-sill"><p class="eyebrow">${item.rubric}</p><h3 data-t="rise">${item.title} <i>${item.tail}</i></h3><div><p data-t="fade" data-d="300">${item.text}</p>${seasonNote(item)}</div></div>
      </article>`).join("")}</div>`,
    menu: () => `${head("Меню", "Море <i>на вкус</i>", "rise", menuNote)}
      <div class="dishes" data-zooms>${content.dishes.map((dish, i) => `<figure>${zoom(dish.photo, dish.title)}<figcaption><b data-t="rise" data-d="${i % 3 * 90}">${dish.title}</b><span>${rouble(dish.price)}</span><small>${dish.note}</small></figcaption></figure>`).join("")}</div><div class="pdf">${pdf}</div>`,
    // Галерея-сетка: кадры выстраиваются рядами во всю ширину, без бокового скролла и без обрезки.
    gallery: () => `${head("Фотогалерея", "Загляните <i>к нам</i>", "rise")}
      <div class="frames" data-zooms>${gallery.map(([src, alt, ratio, caption], i) => `<figure data-r="fade" style="--ar:${ratio};--d:${i % 4 * 90}ms">${zoom(src, alt)}${caption ? `<figcaption>${caption}</figcaption>` : ""}</figure>`).join("")}</div>`,
    events: () => `<div class="view-window" data-par data-r="photo">${winter ? picture("winterhall", "Зимний вечер в зале с оливой и ёлкой") : picture("celebration", "Банкетный стол на веранде с видом на бухту")}</div>
      <div class="events-sill"><div><p class="eyebrow">Мероприятия</p><h2 data-t="rise">За большим <i>столом</i></h2></div>
        <div><p class="head-note" data-t="fade">${eventsNote}</p><dl class="seats">${seats.map(([count, place]) => `<div><dd data-count="${count}">${count}</dd><dt>${place}<small>мест</small></dt></div>`).join("")}</dl>${eventsCall}</div></div>`,
    booking: () => `<div class="booking-copy"><p class="eyebrow">Бронирование</p><h2 data-t="rise">К какому часу <i>вас ждать?</i></h2><p data-t="fade" data-d="300">${honest}</p><p class="or">Или сразу позвоните</p>${call}</div>
      <form novalidate><div class="when" role="group" aria-label="Когда"><span class="label">Когда</span>${field.chips}<label>Дата${field.date}</label><label>Время${field.time}</label></div>
        <div class="guests"><span>Гостей</span>${field.stepper}</div><label>Имя${field.guest}</label><label>Телефон${field.phone}</label><label class="reason">Есть повод? Расскажите${field.reason}</label>${field.agree}${field.submit("Составить сообщение")}${field.result}</form>`,
    contacts: () => `<div class="contact-grid">${contactCells}<div class="contact-cta"><img src="media/brand.webp" alt="Рыбинск" width="1351" height="449" loading="lazy">${reserve}</div></div>${mapBlock}`,
    init() {
      // Створки чуть смещаются за курсором, каждая по-своему, как отражение в стекле.
      const view = $(".vista-view")
      if (!reduce.matches && matchMedia("(hover: hover)").matches) {
        view.addEventListener("pointermove", event => {
          const box = view.getBoundingClientRect()
          view.style.setProperty("--mx", ((event.clientX - box.left) / box.width - 0.5).toFixed(3))
        })
        view.addEventListener("pointerleave", () => view.style.setProperty("--mx", 0))
      }
      if (!reduce.matches) onProgress(all("[data-par]"))
    }
  },

  // 02 · Открытка. Лицевая сторона и оборот: адресные строки, штемпель, письмо, которое пишется на глазах.
  posta: {
    postmark: (delay = 900) => `<svg class="postmark" data-r="stamp" style="--d:${delay}ms" viewBox="0 0 120 120" aria-hidden="true"><defs><path id="ring" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0"/></defs><circle cx="60" cy="60" r="57"/><circle cx="60" cy="60" r="36"/><text><textPath href="#ring" textLength="284">ГЕЛЕНДЖИК · ЧЁРНОЕ МОРЕ · </textPath></text><text class="date" x="60" y="57" text-anchor="middle">44°34′ N</text><text class="date" x="60" y="72" text-anchor="middle">38°04′ E</text></svg>`,
    stamp: text => `<div class="stamp" aria-hidden="true"><img src="media/mark.webp" alt=""><span>${text}</span></div>`,
    hero() {
      const cover = winter ? (night ? "yacht" : "linen") : night ? "yacht" : "seafood"
      const lines = [["Куда", `<a href="#contacts">${address}</a>`], ["Когда", `<a href="#contacts">Ежедневно, ${hours.join(" — ")}</a>`], ["Столик", `<a href="${tel}">${phone}</a>`]]
      return `<div class="posta-front" data-r="photo">${picture(cover, heroAlt, true)}</div>
      <div class="posta-back"><div class="posta-top"><p class="eyebrow" data-t="write">Ресторан Аркадия Новикова · Геленджик</p>${this.postmark(2300)}</div>
        <h1 data-t="write" data-d="500" style="--pace:34ms">${formula[0]} <i>${formula[1]}</i></h1>
        <p class="lead" data-t="fade" data-d="1900">${lead}</p>${actions}
        <dl class="posta-lines">${lines.map(([label, value], i) => `<div><dt>${label}</dt><dd data-t="write" data-d="${1500 + i * 420}" style="--pace:16ms">${value}</dd><i data-r="line" style="--d:${1300 + i * 420}ms"></i></div>`).join("")}</dl>
        <p class="hand" data-r="side" style="--d:2300ms" aria-hidden="true">${winter ? "Встретимся у окна" : "До встречи на веранде"}</p></div>${five}`
    },
    about() {
      return `${head("О ресторане", "Пять открыток <i>с берега</i>", "write")}
      <div class="cards">${advantages.map((item, i) => `<article class="card" id="adv-${i + 1}" style="--i:${i}">
        <div class="card-front">${picture(item.photo, item.alt)}</div>
        <div class="card-back">${this.stamp(`№ ${i + 1} из 5`)}<p class="count">Открытка ${two(i + 1)}</p><h3 data-t="write" style="--pace:30ms">${item.title} <i>${item.tail}</i></h3>
          <p class="card-note" data-t="fade" data-d="500">${item.text}</p>${seasonNote(item)}<i class="rule" data-r="line" style="--d:300ms"></i><p class="hand" data-r="side" style="--d:900ms" aria-hidden="true">Рыбинск, Геленджик</p></div>
      </article>`).join("")}</div>`
    },
    menu: () => `${head("Кухня и бар", "Меню <i>на обороте</i>", "write", menuNote)}
      <div class="carte" data-zooms><ol>${content.dishes.map((dish, i) => `<li><button type="button" class="zoom" data-dish="${i}" aria-label="${dish.title}, ${rouble(dish.price)}. Открыть фотографию"><span class="thumb">${picture(dish.photo, dish.title)}</span><b data-t="write" style="--pace:22ms">${dish.title}</b><i class="dots"></i><span class="price">${rouble(dish.price)}</span><small>${dish.note}</small></button></li>`).join("")}</ol>
        <div class="carte-view" data-view aria-hidden="true">${content.dishes.map((dish, i) => `<div class="${i ? "" : "on"}">${picture(dish.photo, "")}</div>`).join("")}</div></div><div class="pdf">${pdf}</div>`,
    gallery: () => `${head("Фотогалерея", "Открытки <i>из Геленджика</i>", "write")}
      <div class="wall" data-zooms>${gallery.map(([src, caption, ratio], i) => `<figure data-r="fade" style="--d:${i % 4 * 90}ms;--ar:${ratio}">${zoom(src, caption)}<figcaption>${caption}</figcaption></figure>`).join("")}</div>`,
    events() {
      return `<div class="invite-pic" data-r="photo">${picture("celebration", "Банкетный стол на веранде с видом на бухту")}</div>
      <div class="invite">${this.postmark(400)}<p class="eyebrow">Мероприятия</p><h2 data-t="write">Приглашение <i>к столу</i></h2><p class="head-note" data-t="fade" data-d="600">${eventsNote}</p>
        <dl class="seats">${seats.map(([count, place]) => `<div><dd data-count="${count}">${count}</dd><dt>${place}<small>мест</small></dt></div>`).join("")}</dl>${eventsCall}</div>`
    },
    booking() {
      return `${head("Бронирование", "Пара строк <i>ресторану</i>", "write", honest)}
      <form novalidate class="letter">
        <div class="letter-text"><p class="label">Текст заявки</p><p class="letter-live" data-live="text" aria-live="polite"></p><p class="hand" data-live="guest" aria-hidden="true"></p></div>
        <div class="letter-lines">${this.stamp("Геленджик")}
          <div class="row"><span class="label">Кому</span><span class="fixed">Ресторан «Рыбинск»</span></div>
          <div class="row when" role="group" aria-label="Когда"><span class="label">Когда</span>${field.chips}<label>Дата${field.date}</label><label>Время${field.time}</label></div>
          <div class="row guests"><span>Сколько нас</span>${field.stepper}</div>
          <label>От кого${field.guest}</label><label>Телефон${field.phone}</label>${field.agree}${field.submit("Подготовить письмо")}</div>
        ${field.result}</form>`
    },
    contacts: () => `<div class="contact-grid"><div class="return"><p class="eyebrow">Обратный адрес</p><p class="hand">Рыбинск</p></div>${contactCells}</div>${mapBlock}`
  },

  // 03 · Морской атлас. Каждый раздел — таблица атласа: номер, линейки, фигуры, шкалы.
  atlas: {
    plate: (n, title) => `<p class="plate-no" data-t="track">Табл. ${roman[n - 1]} &nbsp;·&nbsp; ${title}</p>`,
    head(n, name, title, note = "", extra = "") {
      return `<div class="plate-head">${this.plate(n, name)}<h2 data-t="track" data-d="200">${title}</h2>${note ? `<p class="head-note" data-t="fade" data-d="500">${note}</p>` : ""}${extra}<i class="rule" data-r="line"></i></div>`
    },
    hero() {
      const cover = winter ? (night ? "lights" : "dusk") : night ? "horizon" : "bay"
      return `<div class="atlas-title"><p class="plate-no" data-t="track">Табл. I &nbsp;·&nbsp; Чёрное море &nbsp;·&nbsp; 44°34′ N, 38°04′ E</p>
        <h1 data-t="track" data-d="350"><span>${formula[0]}</span> <i>${formula[1]}</i></h1>
        <p class="eyebrow" data-t="fade" data-d="1300">Ресторан Аркадия Новикова · Геленджик</p><p class="lead" data-t="fade" data-d="1500">${lead}</p>${actions}</div>
      <img class="shell scallop" data-r="fade" style="--d:900ms" src="media/scallop.webp" alt=""><img class="shell oyster" data-r="fade" style="--d:1100ms" src="media/oyster.webp" alt="">
      <figure class="atlas-plate"><svg class="arc" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true"><path d="M2 500A498 498 0 0 1 998 500" pathLength="180"/></svg>${picture(cover, heroAlt, true)}</figure>${base}`
    },
    about() {
      return `${this.head(2, "Лоция", "Пять <i>ориентиров</i>")}
      <div class="figs">${advantages.map((item, i) => `<article class="fig" id="adv-${i + 1}"><div class="fig-pic" data-r="photo" style="--d:${i * 110}ms">${picture(item.photo, item.alt)}</div>
        <p class="fig-no">Фиг. ${i + 1}</p><h3 data-t="fade" data-d="${i * 110}">${item.title} <i>${item.tail}</i></h3><p>${item.text}</p>${seasonNote(item)}</article>`).join("")}</div>`
    },
    menu() {
      return `${this.head(3, "Определитель блюд", "Меню <i>по таблице</i>", menuNote, '<img class="etching" data-r="fade" src="media/fish-etch.webp" alt="">')}
      <div class="table" data-zooms><ol>${content.dishes.map((dish, i) => `<li><button type="button" class="zoom" data-dish="${i}" aria-label="${dish.title}, ${rouble(dish.price)}. Открыть фотографию"><span class="medal">${picture(dish.photo, dish.title)}</span><span class="no">№ ${i + 1}</span><b>${dish.title}</b><small>${dish.note}</small><span class="price">${rouble(dish.price)}</span></button><i class="rule" data-r="line" style="--d:${i * 80}ms"></i></li>`).join("")}</ol>
        <div class="lunette" data-view aria-hidden="true">${content.dishes.map((dish, i) => `<div class="${i ? "" : "on"}">${picture(dish.photo, "")}</div>`).join("")}</div></div><div class="pdf">${pdf}</div>`
    },
    gallery() {
      return `${this.head(4, "Виды берега", `${winter ? "Зима" : "Лето"} <i>на берегу</i>`)}
      <div class="mosaic" data-zooms>${gallery.map(([src, caption], i) => `<figure data-r="photo" style="--d:${i % 3 * 110}ms">${zoom(src, caption)}<figcaption><span>Фиг. ${i + 1}</span>${caption}</figcaption></figure>`).join("")}</div>`
    },
    events() {
      return `${this.head(5, "Вместимость", "Банкеты <i>и праздники</i>", eventsNote)}
      <div class="scales-wrap"><div class="scales">${seats.map(([count, place], i) => `<div class="scale" style="--v:${count / 110}"><b data-count="${count}">${count}</b><span>${place}<small>мест</small></span><i data-r="line" style="--d:${i * 160}ms"></i></div>`).join("")}<p class="scale-note">Деление шкалы — десять мест</p>${eventsCall}</div>
        <div class="scales-pic" data-r="photo">${picture("celebration", "Банкетный стол на веранде с видом на бухту")}</div><img class="etching oyster-mark" data-r="fade" src="media/oyster.webp" alt=""></div>`
    },
    booking() {
      return `${this.head(6, "Судовой журнал", "Запись <i>на столик</i>", honest)}
      <form novalidate class="log"><div class="log-row when" role="group" aria-label="Когда"><span class="label">Когда</span>${field.chips}<label>Дата${field.date}</label><label>Время${field.time}</label></div>
        <div class="log-row guests"><span>Гостей</span>${field.stepper}</div><div class="log-row"><label>Имя${field.guest}</label><label>Телефон${field.phone}</label></div>
        ${field.agree}${field.submit("Сделать запись")}${field.result}
        <svg class="rose" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96"/><circle cx="100" cy="100" r="70" pathLength="72" stroke-dasharray=".2 1.8"/><path d="M100 4L112 88L196 100L112 112L100 196L88 112L4 100L88 88Z"/><path d="M100 100L140 60M100 100L60 60M100 100L60 140M100 100L140 140"/><text x="100" y="26" text-anchor="middle">N</text></svg></form>`
    },
    contacts() {
      return `${this.head(7, "Координаты", "44°34′ N <i>38°04′ E</i>")}<div class="contact-grid">${contactCells}<div class="contact-cta"><img src="media/brand.webp" alt="Рыбинск" width="1351" height="449" loading="lazy">${reserve}</div></div>${mapBlock}`
    },
    init() {
      if (reduce.matches) return
      // Арка с фотографией раскрывается до полного кадра, пока первый экран уходит вверх.
      onProgress([$(".atlas-plate")], (element, p, box) => element.style.setProperty("--open", Math.min(1, Math.max(0, scrollY / (innerHeight * 0.55))).toFixed(3)))
      onProgress([$(".rose")])
    }
  },

  // 04 · Кино. Титры, кадр 2.39:1, пять сцен с монтажной линейкой, субтитры вместо подписей.
  cinema: {
    hero() {
      const still = winter ? (night ? "lights" : "chairs") : "horizon"
      const media = night || winter
        ? `<div class="kenburns">${picture(still, heroAlt, true)}</div>`
        : `<video data-film="wave" muted loop playsinline preload="none" poster="media/sea.webp" aria-label="Чёрное море у берега Геленджика"></video><button class="film-toggle" type="button" aria-label="Пауза">${icon("pause")}</button>`
      return `<div class="cine-top"><p class="slate"><span>Сцена 01</span><span>Геленджик · ${night ? "вечер" : "день"}</span><span class="tc" data-tc>00:00:00:00</span></p>
        <h1 data-t="focus" data-d="200">${formula[0]} <i>${formula[1]}</i></h1></div>
      <div class="cine-frame" data-r="side">${media}<span class="ratio" aria-hidden="true">2.39 : 1</span></div>
      <div class="cine-sub"><p class="subtitle" data-t="sub" data-d="1300">${lead}</p>${actions}</div>${base}`
    },
    about: () => `${head("О ресторане", "Фильм <i>в пяти сценах</i>", "focus")}
      <div class="reelroom"><div class="player">
        <div class="player-frame">${advantages.map((item, i) => `<div class="${i ? "" : "on"}">${picture(item.photo, item.alt)}</div>`).join("")}<span class="slate-no">Сцена <b>01</b> / 05</span></div>
        <div class="player-sub">${advantages.map((item, i) => `<article class="${i ? "" : "on"}" id="adv-${i + 1}"><h3 data-split>${item.title} <i>${item.tail}</i></h3><p data-split>${item.text}</p>${seasonNote(item)}</article>`).join("")}</div>
        <ol class="timeline" aria-label="Сцены">${advantages.map((item, i) => `<li><button type="button" data-scene="${i}"><small>${two(i + 1)}</small>${item.short}</button></li>`).join("")}<i class="playhead" aria-hidden="true"></i></ol>
      </div></div>`,
    menu: () => `${head("Кухня и бар", "В <i>ролях</i>", "focus", menuNote)}
      <div class="cast" data-zooms><ol>${content.dishes.map((dish, i) => `<li><button type="button" class="zoom" data-dish="${i}" aria-label="${dish.title}, ${rouble(dish.price)}. Открыть фотографию"><span class="thumb">${picture(dish.photo, dish.title)}</span><small class="role">${dish.note}</small><b data-t="focus">${dish.title}</b><span class="price">${rouble(dish.price)}</span></button></li>`).join("")}</ol>
        <div class="cast-frame" data-view aria-hidden="true">${content.dishes.map((dish, i) => `<div class="${i ? "" : "on"}">${picture(dish.photo, "")}</div>`).join("")}</div></div><div class="pdf">${pdf}</div>`,
    gallery: () => `${head("Фотогалерея", "Раскадровка", "focus")}
      <div class="storyboard" data-zooms>${gallery.map(([src, caption], i) => `<figure data-r="side" style="--d:${i % 5 * 90}ms">${zoom(src, caption)}<figcaption><span>${two(i + 1)}A</span>${caption}</figcaption></figure>`).join("")}</div>`,
    events: () => `<div class="crowd-frame" data-r="side">${picture("celebration", "Банкетный стол на веранде с видом на бухту")}</div>
      <div class="crowd"><p class="eyebrow">Мероприятия</p><h2 data-t="focus">Массовые <i>сцены</i></h2><p class="subtitle" data-t="sub" data-d="500">${eventsNote}</p>
        <dl class="seats">${seats.map(([count, place]) => `<div><dd data-count="${count}">${count}</dd><dt>${place}<small>мест</small></dt></div>`).join("")}</dl>${eventsCall}</div>`,
    booking: () => `${head("Бронирование", "Билет <i>на сеанс</i>", "focus", honest)}
      <form novalidate class="ticket"><div class="ticket-main"><div class="when" role="group" aria-label="Когда"><span class="label">Когда</span>${field.chips}<label>Дата${field.date}</label><label>Сеанс${field.time}</label></div>
          <div class="guests"><span>Мест</span>${field.stepper}</div><label>Имя${field.guest}</label><label>Телефон${field.phone}</label>${field.agree}${field.submit("Подготовить билет")}</div>
        <div class="ticket-stub" aria-hidden="true"><img src="media/mark.webp" alt=""><dl><div><dt>Дата</dt><dd data-live="date"></dd></div><div><dt>Сеанс</dt><dd data-live="time"></dd></div><div><dt>Мест</dt><dd data-live="count"></dd></div></dl><p>Рыбинск · Геленджик</p></div>
        ${field.result}</form>`,
    contacts: () => `<div class="credits"><p class="eyebrow">Титры</p>
        <dl><div data-r="fade"><dt>Адрес</dt><dd>${address}<br>${routeLink}</dd></div>
        <div data-r="fade"><dt>Часы работы</dt><dd>Ежедневно${hoursList}</dd></div>
        <div data-r="fade"><dt>Телефон</dt><dd>${call}</dd></div>
        <div data-r="fade"><dt>Написать</dt><dd><div class="chats">${chats}</div><a class="under" href="mailto:${mail}">${mail}</a></dd></div></dl>
        <img class="credits-logo" src="media/brand.webp" alt="Рыбинск" width="1351" height="449" loading="lazy">${reserve}</div>${mapBlock}`,
    init() {
      // Монтажная линейка: прокрутка ведёт по пяти сценам, кадр и реплика меняются склейкой.
      const room = $(".reelroom"), frames = all(".player-frame > div"), subs = all(".player-sub article"), marks = all(".timeline button"), number = $(".slate-no b")
      let scene = 0
      const show = index => {
        if (index === scene) return
        frames.forEach((frame, i) => frame.classList.toggle("was", i === scene))
        scene = index
        frames.forEach((frame, i) => frame.classList.toggle("on", i === index))
        subs.forEach((sub, i) => sub.classList.toggle("on", i === index))
        number.textContent = two(index + 1)
      }
      const travel = () => room.offsetHeight - innerHeight
      onProgress([room], (element, p, box) => {
        const done = Math.min(0.9999, Math.max(0, -box.top / Math.max(1, travel())))
        element.style.setProperty("--done", done.toFixed(4))
        show(Math.floor(done * frames.length))
        marks.forEach((mark, i) => mark.setAttribute("aria-current", String(i === scene)))
      })
      const jump = index => scrollTo({ top: room.getBoundingClientRect().top + scrollY + (index + 0.5) / frames.length * travel(), behavior: reduce.matches ? "instant" : "smooth" })
      marks.forEach(mark => mark.onclick = () => jump(Number(mark.dataset.scene)))
      document.addEventListener("click", event => {
        const anchor = event.target.closest('a[href^="#adv-"]')
        if (!anchor) return
        event.preventDefault()
        jump(Number(anchor.hash.slice(5)) - 1)
      })
      // Тайм-код идёт, пока страница открыта.
      const code = $("[data-tc]"), started = performance.now()
      if (!reduce.matches) setInterval(() => {
        const frame = Math.floor((performance.now() - started) / 1000 * 24)
        code.textContent = [Math.floor(frame / 86400), Math.floor(frame / 1440) % 60, Math.floor(frame / 24) % 60, frame % 24].map(two).join(":")
      }, 1000 / 12)
      const film = $(".cine-frame video"), toggle = $(".film-toggle")
      if (film) {
        const paint = () => { toggle.innerHTML = icon(film.paused ? "play" : "pause"); toggle.setAttribute("aria-label", film.paused ? "Воспроизвести видео" : "Пауза") }
        film.onplay = film.onpause = paint; paint()
        toggle.onclick = () => {
          if (film.paused) { if (!film.hasAttribute("src")) film.src = `media/${film.dataset.film}.mp4`; delete film.dataset.paused; film.play().catch(paint) }
          else { film.dataset.paused = "yes"; film.pause() }
        }
      }
    }
  },

  // 05 · Альманах. Номер журнала: обложка с содержанием, колонтитулы, буквицы, купон и выходные данные.
  folio: {
    running: (rubric, page) => `<p class="running" data-page="${page}"><span>Рыбинск · ${issue}</span><span>${rubric}</span><b>${two(page)}</b></p>`,
    hero() {
      const cover = winter ? (night ? "sun" : "soft") : night ? "night" : "blue"
      const plates = [[cover, heroAlt, "Обложка. " + (winter ? "Веранда зимой" : night ? "Вечер в саду" : "Море за тонкой занавеской")], ...advantages.map(item => [item.photo, item.alt, item.title + " " + item.tail])]
      return `<div class="folio-copy"><p class="issue" data-t="slide">Геленджик &nbsp;/&nbsp; ${issue}</p><h1 data-t="flip" data-d="250">${formula[0]} <i>${formula[1]}</i></h1>
        <p class="lead" data-t="fade" data-d="1100">${lead}</p>
        <ol class="folio-contents" aria-label="Содержание">${advantages.map((item, i) => `<li data-r="fade" style="--d:${900 + i * 90}ms"><a href="#adv-${i + 1}" data-plate="${i + 1}"><small>${two(i + 1)}</small><span>${item.short}</span><em>стр. ${two(i + 2)}</em></a></li>`).join("")}</ol>${actions}</div>
      <div class="folio-plates" data-r="side">${plates.map(([src, alt, text], i) => `<figure data-plate="${i}" class="${i ? "" : "on"}">${picture(src, alt, !i)}<figcaption><span>Табл. ${two(i)}</span>${text}</figcaption></figure>`).join("")}</div>
      <div class="hero-base">${whereLine}${whenLine}</div>`
    },
    about() {
      return advantages.map((item, i) => `<article class="spread" id="adv-${i + 1}">${this.running(item.rubric, i + 2)}
        <div class="spread-pic" data-r="side">${picture(item.photo, item.alt)}<p class="caption">На фото: ${lower(item.alt)}</p></div>
        <div class="spread-text"><p class="numeral" aria-hidden="true" data-r="fade">${i + 1}</p><h3 data-t="flip">${item.title} <i>${item.tail}</i></h3><p class="dropcap" data-t="fade" data-d="350"><b class="cap">${item.text[0]}</b>${item.text.slice(1)}</p>${seasonNote(item)}</div></article>`).join("")
    },
    menu() {
      return `${this.running("Стол", 7)}${head("Рубрика · Стол", "Меню <i>номера</i>", "flip", menuNote)}
      <div class="columns" data-zooms><blockquote data-t="slide">«Рыба и&nbsp;морепродукты по‑средиземноморски»</blockquote>
        <ol class="pricelist">${content.dishes.map((dish, i) => `<li data-r="fade" style="--d:${i * 70}ms"><button type="button" class="zoom" data-dish="${i}" aria-label="${dish.title}, ${rouble(dish.price)}. Открыть фотографию"><span class="thumb">${picture(dish.photo, dish.title)}</span><b>${dish.title}</b><small>${dish.note}</small><span class="price">${rouble(dish.price)}</span></button></li>`).join("")}</ol>
        <div class="feature" data-view aria-hidden="true">${content.dishes.map((dish, i) => `<div class="${i ? "" : "on"}">${picture(dish.photo, "")}</div>`).join("")}</div></div><div class="pdf">${pdf}</div>`
    },
    gallery() {
      return `${this.running("Фоторепортаж", 8)}${head("Фоторепортаж", `${winter ? "Зима" : "Лето"} <i>на берегу</i>`, "flip")}
      <div class="report" data-zooms>${gallery.map(([src, caption], i) => `<figure data-r="side" style="--d:${i % 3 * 110}ms">${zoom(src, caption)}<figcaption><b>${i + 1}</b>${caption}</figcaption></figure>`).join("")}</div>`
    },
    events() {
      return `${this.running("Справка", 9)}<div class="brief-pic" data-r="side">${picture("celebration", "Банкетный стол на веранде с видом на бухту")}<p class="caption">На фото: банкетный стол на веранде</p></div>
      <div class="brief"><p class="eyebrow">Справка</p><h2 data-t="flip">За большим <i>столом</i></h2><p class="dropcap" data-t="fade" data-d="350"><b class="cap">${eventsNote[0]}</b>${eventsNote.slice(1)}</p>
        <dl class="seats">${seats.map(([count, place]) => `<div><dd data-count="${count}">${count}</dd><dt>${place}<small>мест</small></dt></div>`).join("")}</dl>${eventsCall}</div>`
    },
    booking() {
      return `${this.running("Купон", 10)}${head("Бронирование", "Купон <i>на столик</i>", "flip", honest)}
      <form novalidate class="coupon"><span class="cut" aria-hidden="true">${icon("scissors")}</span>
        <div class="when" role="group" aria-label="Когда"><span class="label">Когда</span>${field.chips}<label>Дата${field.date}</label><label>Время${field.time}</label></div>
        <div class="guests"><span>Гостей</span>${field.stepper}</div><label>Имя${field.guest}</label><label>Телефон${field.phone}</label>${field.agree}${field.submit("Заполнить купон")}${field.result}</form>`
    },
    contacts() {
      return `${this.running("Выходные данные", 11)}<div class="imprint"><div class="imprint-title"><p class="eyebrow">Выходные данные</p><img src="media/brand.webp" alt="Рыбинск" width="1351" height="449" loading="lazy">${reserve}</div>${contactCells}</div>${mapBlock}`
    },
    init() {
      const plates = all(".folio-plates figure")
      const show = index => plates.forEach((plate, i) => plate.classList.toggle("on", i === index))
      all(".folio-contents a").forEach(item => {
        item.addEventListener("pointerenter", event => { if (event.pointerType === "mouse") show(Number(item.dataset.plate)) })
        item.addEventListener("focus", () => show(Number(item.dataset.plate)))
      })
      $(".folio-contents").addEventListener("pointerleave", () => show(0))
      $(".folio-contents").addEventListener("focusout", event => { if (!event.currentTarget.contains(event.relatedTarget)) show(0) })
      // Корешок показывает номер страницы: цифра перелистывается вместе с разворотом.
      document.body.insertAdjacentHTML("beforeend", `<aside class="spine" aria-hidden="true"><img src="media/mark.webp" alt=""><span>${issue} · Геленджик</span><b>01</b></aside>`)
      const counter = $(".spine b")
      $(".hero").dataset.page = 1
      const pages = all("[data-page]")
      let waiting = false
      const turn = () => {
        waiting = false
        const line = innerHeight * .55
        const current = pages.findLast(page => page.getBoundingClientRect().top < line) ?? pages[0]
        const number = two(current.dataset.page)
        if (counter.textContent === number) return
        counter.textContent = number
        counter.classList.remove("turn"); void counter.offsetWidth; counter.classList.add("turn")
      }
      addEventListener("scroll", () => { if (!waiting) { waiting = true; requestAnimationFrame(turn) } }, { passive: true })
      turn()
    }
  }
}

mount(concepts[kind])
