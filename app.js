/* ==========================================================================
   CONTACT_CONFIG — рабочие контакты Telegram и MAX.
   Все кнопки и ссылки на сайте обновятся автоматически.
   ========================================================================== */
const CONTACT_CONFIG = {
  telegramHandle: "@potanin_ai",
  telegramUrl: "https://t.me/potanin_ai",
  maxLabel: "Написать в MAX",
  maxUrl: "https://max.ru/u/f9LHodD0cOLuT9rNGoTNhNN-uaWO8J7-sayhrx4tjIe-8b6UZPeOKhPGd38",
};

/* ==========================================================================
   Демо-сценарии (вымышленные данные для наглядного интерактива)
   ========================================================================== */
const DEMO_SCENARIOS = {
  montage: {
    kpTitle: "Коммерческое предложение № Д-104",
    rawText:
      "«Добрый день! Посчитайте, пожалуйста, комплект профиля А — 4 штуки, блок крепления Б — 2 штуки, плюс монтаж на объекте и доставку по городу».",
    rawVoice:
      "«Алло, добрый день, надиктую быстро: нужен комплект профиля А четыре штуки, блок крепления Б две штуки, ещё монтаж посчитайте и доставку по городу. Жду КП».",
    items: [
      { id: "m1", name: "Комплект профиля А", unit: "шт.", price: 6500, qty: 4 },
      { id: "m2", name: "Блок крепления Б", unit: "шт.", price: 3200, qty: 2 },
      { id: "m3", name: "Монтаж базовый", unit: "усл.", price: 8500, qty: 1 },
      { id: "m4", name: "Доставка по городу", unit: "рейс", price: 2200, qty: 1 },
    ],
  },
  wholesale: {
    kpTitle: "Коммерческое предложение № Д-219",
    rawText:
      "«Нужна партия на склад: короб упаковочный М (паллета) — 3 шт., лента усиленная (короб) — 5 шт. и поддон складской — 3 шт. Соберите счёт-КП на организацию».",
    rawVoice:
      "«Привет, скиньте расчёт на склад: упаковочный короб М три паллеты, усиленной ленты пять коробов и три поддона к ним. На бланке, как обычно».",
    items: [
      { id: "w1", name: "Короб упаковочный М (паллета)", unit: "шт.", price: 11400, qty: 3 },
      { id: "w2", name: "Лента усиленная (короб)", unit: "шт.", price: 2400, qty: 5 },
      { id: "w3", name: "Поддон складской", unit: "шт.", price: 950, qty: 3 },
    ],
  },
  rent: {
    kpTitle: "Коммерческое предложение № Д-308",
    rawText:
      "«На завтра нужна машина с манипулятором на 2 смены, подача за КАД 15 км и такелажная оснастка — 1 комплект. Посчитайте по стандартному тарифу».",
    rawVoice:
      "«На завтра надо манипулятор на две смены, ехать пятнадцать километров за КАД, и оснастку такелажную один комплект накиньте. Сколько выйдет?»",
    items: [
      { id: "r1", name: "Смена базового тарифа", unit: "смена", price: 16500, qty: 2 },
      { id: "r2", name: "Подача за пределы города", unit: "км", price: 140, qty: 15 },
      { id: "r3", name: "Дополнительная оснастка", unit: "компл.", price: 3000, qty: 1 },
    ],
  },
  incomplete: {
    kpTitle: "Коммерческое предложение № Д-412",
    rawText:
      "«Добрый день! Нужен комплект профиля А и доставка по городу. Посчитайте, пожалуйста, сколько выйдет».",
    rawVoice:
      "«Добрый день, подскажите по цене: нужен комплект профиля А с доставкой по городу. Жду расчёт».",
    missingItemId: "i1",
    items: [
      { id: "i1", name: "Комплект профиля А", unit: "шт.", price: 6500, qty: null },
      { id: "i2", name: "Доставка по городу", unit: "рейс", price: 2200, qty: 1 },
    ],
  },
};

const state = {
  scenarioKey: "montage",
  mode: "text",
  quantities: {},
};

function formatDemoAmount(num) {
  return new Intl.NumberFormat("ru-RU").format(num) + "\u00A0у. е.";
}

function getScenarioState(key) {
  if (!state.quantities[key]) {
    state.quantities[key] = {};
    DEMO_SCENARIOS[key].items.forEach((item) => {
      state.quantities[key][item.id] = item.qty;
    });
  }
  return state.quantities[key];
}

function renderDemo() {
  const scenario = DEMO_SCENARIOS[state.scenarioKey];
  const qtyMap = getScenarioState(state.scenarioKey);

  // Step 1: raw message & voice transcript label
  const voiceChip = document.getElementById("demoVoiceChip");
  const rawEl = document.getElementById("demoRawMessage");
  if (state.mode === "voice") {
    voiceChip.classList.add("visible");
    rawEl.textContent = scenario.rawVoice;
  } else {
    voiceChip.classList.remove("visible");
    rawEl.textContent = scenario.rawText;
  }

  const missingItems = scenario.items.filter((item) => qtyMap[item.id] === null);
  const hasMissing = missingItems.length > 0;

  // Missing quantity alert in Step 2
  const missingAlert = document.getElementById("demoMissingAlert");
  if (hasMissing) {
    const firstMissing = missingItems[0];
    missingAlert.classList.add("visible");
    missingAlert.innerHTML = `
      <div><strong>Не указано количество.</strong> Уточните, сколько единиц нужно по позиции «${firstMissing.name}».</div>
      <div class="missing-alert-actions">
        <button type="button" class="quick-qty-btn" data-set-qty="1" data-id="${firstMissing.id}">Указать 1 шт.</button>
        <button type="button" class="quick-qty-btn" data-set-qty="3" data-id="${firstMissing.id}">Указать 3 шт.</button>
        <button type="button" class="quick-qty-btn" data-set-qty="5" data-id="${firstMissing.id}">Указать 5 шт.</button>
      </div>
    `;
  } else {
    missingAlert.classList.remove("visible");
    missingAlert.innerHTML = "";
  }

  // Step 2 & Step 3 rendering
  const calcList = document.getElementById("demoCalcList");
  const kpLines = document.getElementById("demoKpLines");
  const totalBar = document.getElementById("demoTotalBar");
  const totalLabel = document.getElementById("demoTotalLabel");
  const totalVal = document.getElementById("demoTotalVal");
  const verifyBox = document.getElementById("demoVerifyBox");
  const verifyText = document.getElementById("demoVerifyText");
  const kpTotalRow = document.getElementById("demoKpTotalRow");
  const kpTotal = document.getElementById("demoKpTotal");
  const kpTitle = document.getElementById("demoKpTitle");

  calcList.innerHTML = "";
  kpLines.innerHTML = "";
  kpTitle.textContent = scenario.kpTitle;

  let total = 0;

  scenario.items.forEach((item) => {
    const qty = qtyMap[item.id];
    const isMissing = qty === null;
    const rowSum = isMissing ? null : qty * item.price;
    if (!isMissing) total += rowSum;

    const row = document.createElement("div");
    row.className = isMissing ? "calc-row is-missing" : "calc-row";
    row.innerHTML = `
      <div class="calc-item-info">
        <div class="calc-item-name">${item.name}</div>
        <div class="calc-item-rate">${formatDemoAmount(item.price)} / ${item.unit}</div>
      </div>
      <div class="stepper" aria-label="Количество для ${item.name}">
        <button type="button" data-action="dec" data-id="${item.id}" aria-label="Уменьшить количество ${item.name}">−</button>
        <span class="${isMissing ? "missing-val" : ""}">${isMissing ? "—" : qty}</span>
        <button type="button" data-action="inc" data-id="${item.id}" aria-label="Увеличить количество ${item.name}">+</button>
      </div>
      <div class="calc-row-sum ${isMissing ? "is-pending" : ""}">${isMissing ? "не указано" : formatDemoAmount(rowSum)}</div>
    `;
    calcList.appendChild(row);
  });

  // Optional reset button for incomplete scenario after user fills quantity
  if (scenario.missingItemId && !hasMissing) {
    const resetWrap = document.createElement("div");
    resetWrap.className = "reset-missing-wrap";
    resetWrap.innerHTML = `<button type="button" class="reset-missing-btn" data-reset-missing="${scenario.missingItemId}">Сбросить количество</button>`;
    calcList.appendChild(resetWrap);
  }

  if (hasMissing) {
    totalBar.classList.add("is-pending");
    totalLabel.textContent = "Итог не рассчитан";
    totalVal.textContent = "До уточнения количества";

    verifyBox.classList.add("is-pending");
    verifyBox.firstElementChild.textContent = "!";
    verifyText.textContent =
      "Не указано количество. Уточните, сколько единиц нужно — до этого итог и черновик КП не формируются.";

    kpTotalRow.classList.add("is-hidden");
    const pendingBox = document.createElement("div");
    pendingBox.className = "kp-pending-box";
    pendingBox.innerHTML =
      "<strong>Черновик КП ожидает уточнения.</strong><br/>Не указано количество. Уточните, сколько единиц нужно на шаге 02, чтобы рассчитать итог и показать предпросмотр КП.";
    kpLines.appendChild(pendingBox);
  } else {
    totalBar.classList.remove("is-pending");
    totalLabel.textContent = "Сумма заказа в примере";
    totalVal.textContent = formatDemoAmount(total);

    verifyBox.classList.remove("is-pending");
    verifyBox.firstElementChild.textContent = "✓";
    verifyText.textContent =
      "В рабочей версии вы проверяете позиции и количество до сборки документа";

    kpTotalRow.classList.remove("is-hidden");

    scenario.items.forEach((item) => {
      const qty = qtyMap[item.id];
      if (qty > 0) {
        const kpRow = document.createElement("div");
        kpRow.className = "kp-line";
        kpRow.innerHTML = `
          <span>${item.name} (${qty} ${item.unit})</span>
          <span class="kp-line-sum">${formatDemoAmount(qty * item.price)}</span>
        `;
        kpLines.appendChild(kpRow);
      }
    });

    if (kpLines.children.length === 0) {
      const emptyLine = document.createElement("div");
      emptyLine.className = "kp-line";
      emptyLine.innerHTML = `<span>Добавьте хотя бы одну позицию в расчёт</span><span class="kp-line-sum">0 у. е.</span>`;
      kpLines.appendChild(emptyLine);
    }

    kpTotal.textContent = formatDemoAmount(total);
  }
}

function initDemo() {
  if (!document.getElementById("demoCalcList")) return;
  renderDemo();

  document.querySelectorAll(".demo-tab[data-scenario]").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".demo-tab").forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      state.scenarioKey = tab.dataset.scenario;
      renderDemo();
    });
  });

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".mode-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      state.mode = btn.dataset.mode;
      renderDemo();
    });
  });

  document.getElementById("demoMissingAlert").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-set-qty]");
    if (!btn) return;
    const id = btn.dataset.id;
    const val = Number(btn.dataset.setQty);
    const qtyMap = getScenarioState(state.scenarioKey);
    qtyMap[id] = val;
    renderDemo();
  });

  document.getElementById("demoCalcList").addEventListener("click", (e) => {
    const resetBtn = e.target.closest("button[data-reset-missing]");
    if (resetBtn) {
      const id = resetBtn.dataset.resetMissing;
      const qtyMap = getScenarioState(state.scenarioKey);
      qtyMap[id] = null;
      renderDemo();
      return;
    }

    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const id = btn.dataset.id;
    const action = btn.dataset.action;
    const qtyMap = getScenarioState(state.scenarioKey);
    const current = qtyMap[id];

    if (current === null) {
      if (action === "inc") {
        qtyMap[id] = 1;
      }
      renderDemo();
      return;
    }

    if (action === "inc") qtyMap[id] = Math.min(99, current + 1);
    if (action === "dec") qtyMap[id] = Math.max(0, current - 1);
    renderDemo();
  });
}

const LEGAL_CASES = {
  contract: {
    source:
      "Договор поставки № [номер], п. 6.4: «При нарушении срока приёмки Покупатель уплачивает штраф 15% от общей цены договора за каждый факт нарушения. Поставщик вправе в одностороннем порядке изменить цену товара, уведомив за 3 календарных дня».",
    meta: "Загружен обезличенный текст договора и внутренний чек-лист юриста из 14 пунктов.",
    findings: [
      {
        tag: "Риск · п. 6.4",
        kind: "is-risk",
        text: "<strong>Штраф 15% от всей суммы договора</strong> за задержку приёмки несоразмерен нарушению. Предложение: снизить до 0,1% от стоимости непринятой партии за день просрочки, но не более 5%.",
      },
      {
        tag: "Риск · п. 6.4",
        kind: "is-risk",
        text: "<strong>Одностороннее изменение цены за 3 дня</strong> создаёт непредсказуемые расходы. Предложение: зафиксировать цену в спецификации, менять её только по допсоглашению сторон.",
      },
      {
        tag: "Черновик",
        kind: "is-draft",
        text: "Собрана таблица для протокола разногласий (текущая редакция / редакция Покупателя / обоснование со ссылкой на ст. 310 и ст. 333 ГК РФ).",
      },
    ],
    check:
      "На проверку юристу: актуальность редакций ст. 310 и ст. 333 ГК РФ и согласование лимита неустойки с доверителем.",
  },
  criminal: {
    source:
      "Загружены обезличенные фрагменты: протокол осмотра места происшествия (л. д. 14–18), допрос свидетеля А (л. д. 42–45) и допрос свидетеля Б (л. д. 61–64). Задача: свести хронологию и выписать расхождения.",
    meta: "Помощник работает строго по загруженным листам дела с указанием источника каждой цитаты.",
    findings: [
      {
        tag: "Нестыковка · время",
        kind: "is-risk",
        text: "<strong>Расхождение на 45 минут:</strong> свидетель А указывает прибытие на объект в 18:10 (л. д. 43), тогда как в протоколе осмотра время фиксации следов — 17:25 (л. д. 15).",
      },
      {
        tag: "Нестыковка · детали",
        kind: "is-risk",
        text: "<strong>Противоречие по составу присутствующих:</strong> свидетель Б называет троих участников встречи (л. д. 62), свидетель А — двоих (л. д. 44).",
      },
      {
        tag: "Сводка",
        kind: "is-draft",
        text: "Собрана таблица хронологии со ссылками на листы дела и черновик вопросов для ходатайства об очной ставке.",
      },
    ],
    check:
      "На проверку адвокату: сверка номеров листов дела с оригиналами томов и решение о заявлении ходатайства по УПК РФ.",
  },
  claim: {
    source:
      "Запрос доверителя: «Подрядчик сорвал срок ремонта на 24 дня, аванс 480 000 ₽ оплачен по договору от [дата], акты не подписаны. Нужен черновик досудебной претензии и расчёт неустойки».",
    meta: "Подставлены шаблон досудебной претензии бюро и условия договора подряда.",
    findings: [
      {
        tag: "Структура",
        kind: "is-draft",
        text: "<strong>Собран черновик претензии</strong> с фабулой, хронологией оплат, перечнем нарушенных пунктов договора и требованием об устранении просрочки или возврате аванса.",
      },
      {
        tag: "Расчёт",
        kind: "is-draft",
        text: "<strong>Вынесена формула неустойки</strong> по условиям договора (0,1% за день × 24 дня) с пометкой проверить, подпадает ли спор под Закон о защите прав потребителей или общие нормы ГК РФ.",
      },
      {
        tag: "Пробел в файлах",
        kind: "is-risk",
        text: "<strong>Не приложены платёжное поручение и переписка о переносе сроков</strong> — добавлен список приложений, которые нужно запросить у доверителя до отправки.",
      },
    ],
    check:
      "На проверку юристу: квалификация отношений (ГК РФ / ЗоЗПП), точный календарный расчёт дней просрочки и реквизиты сторон.",
  },
};

function initLegalDemo() {
  const tabs = document.querySelectorAll(".legal-tab[data-legal-case]");
  const sourceEl = document.getElementById("legalCaseSource");
  const metaEl = document.getElementById("legalCaseMeta");
  const findingsEl = document.getElementById("legalCaseFindings");
  const checkEl = document.getElementById("legalCaseCheck");
  if (!tabs.length || !sourceEl || !findingsEl || !checkEl) return;

  function renderLegalCase(key) {
    const data = LEGAL_CASES[key];
    if (!data) return;
    sourceEl.textContent = data.source;
    if (metaEl) metaEl.textContent = data.meta;
    findingsEl.innerHTML = data.findings
      .map(
        (item) => `
          <li>
            <span class="legal-tag ${item.kind}">${item.tag}</span>
            <span>${item.text}</span>
          </li>
        `
      )
      .join("");
    checkEl.lastElementChild.textContent = data.check;
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      renderLegalCase(tab.dataset.legalCase);
    });
  });
}

function initContacts() {
  const linkTg = document.getElementById("linkTelegram");
  const textTg = document.getElementById("textTelegram");
  const linkMax = document.getElementById("linkMax");
  const textMax = document.getElementById("textMax");

  if (linkTg && textTg) {
    linkTg.href = CONTACT_CONFIG.telegramUrl;
    textTg.textContent = CONTACT_CONFIG.telegramHandle;
  }
  if (linkMax && textMax) {
    linkMax.href = CONTACT_CONFIG.maxUrl;
    textMax.textContent = CONTACT_CONFIG.maxLabel;
  }
}

function updateBriefCopyForService(serviceValue) {
  const isLegal = Boolean(serviceValue && serviceValue.startsWith("«АСТРЕЯ» для юристов:"));
  const isOzon = Boolean(serviceValue && serviceValue.startsWith("«ПУЛЬС» для Ozon:"));
  const isSetup = Boolean(serviceValue && serviceValue.startsWith("Базовая настройка"));
  const isAgy = Boolean(serviceValue && serviceValue.startsWith("Antigravity:"));
  const isSub = Boolean(serviceValue && serviceValue.startsWith("Подписка:"));
  const businessLabel = document.getElementById("briefBusinessLabel");
  const businessInput = document.getElementById("briefBusiness");
  const processLabel = document.getElementById("briefProcessLabel");
  const processInput = document.getElementById("briefProcess");

  if (!businessLabel || !businessInput || !processLabel || !processInput) return;

  if (isOzon) {
    businessLabel.textContent = "Категория товаров и сколько примерно SKU?";
    businessInput.placeholder =
      "Например: товары для дома, 45 SKU, один кабинет FBO…";
    processLabel.textContent = "Как сейчас считаете прибыль и что смущает?";
    processInput.placeholder =
      "Например: ведём Excel раз в месяц, есть дашборд, но не видно чистую маржу после рекламы и возвратов…";
  } else if (isLegal) {
    businessLabel.textContent = "Ваша специализация или формат практики";
    businessInput.placeholder =
      "Например: адвокат по уголовным делам (УПК), арбитраж, договорная работа, юрбюро…";
    processLabel.textContent = "Какие задачи хотите ускорить?";
    processInput.placeholder =
      "Например: установить АСТРЕЮ, подобрать нейродвижок, разбирать тома дел, оформлять иски по ГОСТ…";
  } else if (isAgy) {
    businessLabel.textContent = "Какая у вас система и есть ли подписка?";
    businessInput.placeholder =
      "Например: macOS / Windows · Pro (2 900 ₽) или AI Ultra 5× (11 000 ₽), нужна ли настройка среды…";
    processLabel.textContent = "Какие задачи планируете решать в Antigravity?";
    processInput.placeholder =
      "Например: проекты, выбор моделей, настройка доступа…";
  } else if (isSub) {
    businessLabel.textContent = "Какой сервис и тариф интересуют?";
    businessInput.placeholder =
      "Например: Claude Pro / Max, ChatGPT Plus / Pro (Codex) или Google AI, нужна ли карта на ваше имя…";
    processLabel.textContent = "Для каких задач нужна подписка?";
    processInput.placeholder =
      "Например: код, документы, аналитика, нужна ли также настройка на Windows или macOS…";
  } else if (isSetup) {
    businessLabel.textContent = "Какая у вас ОС и какие нейросети интересуют?";
    businessInput.placeholder =
      "Например: Windows 11 / macOS · Claude, ChatGPT, Antigravity, Kimi или Qwen…";
    processLabel.textContent = "Для каких задач планируете использовать нейросеть?";
    processInput.placeholder =
      "Например: работа с документами, кодом, аналитикой, нужна помощь с выбором движка…";
  } else {
    businessLabel.textContent = "Что вы продаёте?";
    businessInput.placeholder =
      "Например: поставка стройматериалов, монтаж конструкций, опт упаковки…";
    processLabel.textContent = "Как сейчас считаете заявки или обрабатываете обращения?";
    processInput.placeholder =
      "Например: заявки приходят в мессенджер, вручную смотрим прайс в Excel и переносим в бланк КП…";
  }
}

const SERVICE_PARAM_MAP = {
  kp: "Расчёт заявок и черновик КП — 19 000 ₽",
  "ozon-audit": "«ПУЛЬС» для Ozon: диагностика прибыли 7 дней — 12 900 ₽",
  "ozon-contour": "«ПУЛЬС» для Ozon: внедрение ИИ-контура (оценка после разбора)",
  "legal-setup": "«АСТРЕЯ» для юристов: персональная установка — 7 900 ₽",
  "legal-practice": "«АСТРЕЯ» для юристов: для кабинета / бюро — от 19 000 ₽",
  "antigravity-pro": "Antigravity: подписка Google AI Pro — 2 900 ₽ / мес",
  "antigravity-ultra": "Antigravity: подписка Google AI Ultra 5× — 11 000 ₽ / мес",
  "claude-pro": "Подписка: Claude Pro ($20) — 2 900 ₽ / мес",
  "claude-max": "Подписка: Claude Max ($100) — 11 000 ₽ / мес",
  "codex-20": "Подписка: ChatGPT Plus / Codex ($20) — 2 900 ₽ / мес",
  "codex-100": "Подписка: ChatGPT Pro / Codex ($100) — 11 000 ₽ / мес",
  subscriptions: "Подписка: подбор сервиса и тарифа",
  "antigravity-help": "Antigravity: консультация",
  "antigravity-setup": "Antigravity: настройка и обучение — 2 900 ₽ вместо 4 900 ₽ (разово, до 31.12.2026)",
  setup: "Базовая настройка нейросети с минимальным риском блокировки — 4 900 ₽",
  inbox: "Помощник для входящих обращений (оценка после разбора)",
  exec: "Личный ИИ-ассистент руководителя (оценка после разбора)",
  integrations: "Интеграции и нестандартные процессы (оценка после разбора)",
};

function initServiceSelection() {
  const select = document.getElementById("briefService");
  if (select) {
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get("service");
    if (serviceParam && SERVICE_PARAM_MAP[serviceParam]) {
      select.value = SERVICE_PARAM_MAP[serviceParam];
    }
    updateBriefCopyForService(select.value);
    select.addEventListener("change", () => {
      updateBriefCopyForService(select.value);
    });
    document.querySelectorAll("#heroPilotCta, #demoPilotCta").forEach((link) => {
      link.addEventListener("click", () => {
        select.selectedIndex = 0;
        updateBriefCopyForService(select.value);
      });
    });
  }

  document.querySelectorAll(".select-service-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.dataset.service;
      const contactEl = document.getElementById("contact");
      if (select && value) {
        select.value = value;
        updateBriefCopyForService(select.value);
      }
      if (contactEl) {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        contactEl.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
      }
    });
  });
}

function initBriefForm() {
  const form = document.getElementById("briefForm");
  const output = document.getElementById("briefOutput");
  const preview = document.getElementById("briefPreviewText");
  const copyBtn = document.getElementById("copyBriefBtn");
  const selectBtn = document.getElementById("selectBriefBtn");
  const telegramDraft = document.getElementById("openBriefTelegram");
  const copyStatus = document.getElementById("copyStatus");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const service = document.getElementById("briefService").value;
    const business = document.getElementById("briefBusiness").value.trim();
    const process = document.getElementById("briefProcess").value.trim();
    const hasFiles = document.getElementById("briefHasFiles").checked;

    const isLegal = service.startsWith("«АСТРЕЯ» для юристов:");
    const isOzon = service.startsWith("«ПУЛЬС» для Ozon:");
    const isSetup = service.startsWith("Базовая настройка");
    const isAgy = service.startsWith("Antigravity:");
    const isSub = service.startsWith("Подписка:");
    const q1 = isOzon
      ? "Категория и количество SKU"
      : isLegal
      ? "Специализация / практика"
      : isAgy
      ? "ОС и тариф Antigravity"
      : isSub
      ? "Сервис и тариф"
      : isSetup
      ? "ОС и интересующие нейросети"
      : "Что продаём";
    const q2 = isOzon
      ? "Как считаем прибыль сейчас"
      : isLegal
      ? "Какие задачи хотим ускорить"
      : isAgy
      ? "Задачи в Antigravity"
      : isSub
      ? "Для каких задач нужна подписка"
      : isSetup
      ? "Для каких задач нужна нейросеть"
      : "Как сейчас считаем заявки / обрабатываем обращения";
    const lines = [
      "Здравствуйте, Никита! Хочу обсудить задачу.",
      "",
      `Направление: ${service}`,
      `${q1}: ${business || "расскажу в переписке"}`,
      `${q2}: ${process || "расскажу в переписке"}`,
      `Пример без данных клиентов: ${hasFiles ? "есть, могу прислать" : "пока нет"}`,
    ];

    preview.value = lines.join("\n");
    if (telegramDraft) {
      const url = new URL(CONTACT_CONFIG.telegramUrl);
      url.searchParams.set("text", preview.value);
      telegramDraft.href = url.href;
    }
    output.classList.add("visible");
    copyStatus.textContent = "";
  });

  function selectTextManually() {
    preview.focus();
    preview.select();
    preview.setSelectionRange(0, preview.value.length);
  }

  selectBtn.addEventListener("click", () => {
    selectTextManually();
    copyStatus.textContent = "Текст выделен — нажмите Ctrl+C / ⌘C";
  });

  copyBtn.addEventListener("click", async () => {
    const text = preview.value;
    if (!text) return;

    let copied = false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      selectTextManually();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
    }

    if (copied) {
      copyStatus.textContent = "Сообщение скопировано ✓";
    } else {
      selectTextManually();
      copyStatus.textContent = "Текст выделен — скопируйте вручную (Ctrl+C / ⌘C)";
    }
  });
}

function initFaq() {
  const items = document.querySelectorAll(".faq-item");
  if (items.length) document.documentElement.classList.add("faq-js");
  items.forEach((item) => {
    const btn = item.querySelector(".faq-q");
    const panel = item.querySelector(".faq-a");
    if (item.classList.contains("open")) {
      panel.style.maxHeight = panel.scrollHeight + "px";
    }

    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      items.forEach((other) => {
        other.classList.remove("open");
        other.querySelector(".faq-q").setAttribute("aria-expanded", "false");
        other.querySelector(".faq-a").style.maxHeight = "0px";
      });
      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  });

  window.addEventListener("resize", () => {
    items.forEach((item) => {
      if (item.classList.contains("open")) {
        const panel = item.querySelector(".faq-a");
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  });
}

function initNav() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("siteNav");
  if (!toggle || !nav) return;

  const megaWrap = nav.querySelector("[data-mega-wrap]");
  const megaTrigger = megaWrap ? megaWrap.querySelector(".nav-trigger") : null;
  const desktopMq = window.matchMedia ? window.matchMedia("(min-width: 981px)") : null;
  let hoverCloseTimer = null;
  let openedByHoverAt = 0;

  function isDesktop() {
    return desktopMq ? desktopMq.matches : window.innerWidth >= 981;
  }

  function clearHoverTimer() {
    if (hoverCloseTimer) {
      clearTimeout(hoverCloseTimer);
      hoverCloseTimer = null;
    }
  }

  function openMega(byHover = false) {
    if (!megaWrap || !megaTrigger) return;
    clearHoverTimer();
    const wasOpen = megaWrap.classList.contains("mega-open");
    megaWrap.classList.add("mega-open");
    megaTrigger.setAttribute("aria-expanded", "true");
    if (byHover && !wasOpen) {
      openedByHoverAt = Date.now();
    }
  }

  function closeMega() {
    if (!megaWrap || !megaTrigger) return;
    clearHoverTimer();
    megaWrap.classList.remove("mega-open");
    megaTrigger.setAttribute("aria-expanded", "false");
    openedByHoverAt = 0;
  }

  function closeNav() {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    closeMega();
  }

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    if (!isOpen) closeMega();
  });

  if (megaWrap && megaTrigger) {
    megaTrigger.addEventListener("click", (e) => {
      e.preventDefault();
      if (isDesktop() && openedByHoverAt && Date.now() - openedByHoverAt < 350) {
        openedByHoverAt = 0;
        openMega(false);
        return;
      }
      if (megaWrap.classList.contains("mega-open")) {
        closeMega();
      } else {
        openMega(false);
      }
    });

    megaWrap.addEventListener("pointerenter", (e) => {
      if (!isDesktop() || e.pointerType === "touch") return;
      openMega(true);
    });

    megaWrap.addEventListener("pointerleave", (e) => {
      if (!isDesktop() || e.pointerType === "touch") return;
      clearHoverTimer();
      hoverCloseTimer = setTimeout(closeMega, 160);
    });

    document.addEventListener("click", (e) => {
      if (megaWrap.classList.contains("mega-open") && !megaWrap.contains(e.target)) {
        closeMega();
      }
    });

    if (desktopMq && desktopMq.addEventListener) {
      desktopMq.addEventListener("change", closeMega);
    }
  }

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (nav.classList.contains("open")) {
      closeNav();
      toggle.focus();
    } else if (megaWrap && megaWrap.classList.contains("mega-open")) {
      closeMega();
      if (megaTrigger) megaTrigger.focus();
    }
  });
}

function initReveal() {
  const nodes = document.querySelectorAll(".reveal");
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    nodes.forEach((n) => n.classList.add("in"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
  );

  nodes.forEach((n) => observer.observe(n));
}

function initShotLightbox() {
  const lightbox = document.getElementById("shotLightbox");
  const img = document.getElementById("shotLightboxImg");
  const cap = document.getElementById("shotLightboxCaption");
  const closeBtn = document.getElementById("shotLightboxClose");
  if (!lightbox || !img) return;

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-zoom-src]").forEach((btn) => {
    btn.addEventListener("click", () => {
      img.src = btn.dataset.zoomSrc;
      img.alt = btn.dataset.zoomCaption || "Экран программы";
      if (cap) cap.textContent = btn.dataset.zoomCaption || "";
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  closeBtn?.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
  });
}

function initLeadModal() {
  const LEAD_API_URL = "https://api.potanin.online/lead.php";
  const SERVICE_OPTIONS = [
    { key: "kp", label: "Расчёт заявок и черновик КП — 19 000 ₽" },
    { key: "ozon-audit", label: "«ПУЛЬС» для Ozon: диагностика прибыли 7 дней — 12 900 ₽" },
    { key: "ozon-contour", label: "«ПУЛЬС» для Ozon: внедрение ИИ-контура (оценка после разбора)" },
    { key: "legal-personal", label: "«АСТРЕЯ» для юристов: персональная установка — 7 900 ₽" },
    { key: "legal-office", label: "«АСТРЕЯ» для юристов: для кабинета / бюро — от 19 000 ₽" },
    { key: "antigravity-pro", label: "Antigravity: подписка Google AI Pro — 2 900 ₽ / мес" },
    { key: "antigravity-ultra", label: "Antigravity: подписка Google AI Ultra 5× — 11 000 ₽ / мес" },
    { key: "claude-pro", label: "Подписка: Claude Pro ($20) — 2 900 ₽ / мес" },
    { key: "claude-max", label: "Подписка: Claude Max ($100) — 11 000 ₽ / мес" },
    { key: "codex-20", label: "Подписка: ChatGPT Plus / Codex ($20) — 2 900 ₽ / мес" },
    { key: "codex-100", label: "Подписка: ChatGPT Pro / Codex ($100) — 11 000 ₽ / мес" },
    { key: "subscriptions", label: "Подписка: подбор сервиса и тарифа" },
    { key: "antigravity-help", label: "Antigravity: консультация" },
    { key: "antigravity-setup", label: "Antigravity: настройка — 2 900 ₽ (до 31.12)" },
    { key: "setup", label: "Настройка нейросети / Claude Code с нуля — 4 900 ₽" },
    { key: "inbox", label: "Помощник для входящих обращений" },
    { key: "assistant", label: "Личный ИИ-ассистент / автоматизация под ключ" },
  ];

  const backdrop = document.createElement("div");
  backdrop.className = "lead-modal-backdrop";
  backdrop.id = "leadModalBackdrop";
  backdrop.setAttribute("aria-hidden", "true");
  backdrop.innerHTML = `
    <div class="lead-modal" role="dialog" aria-modal="true" aria-labelledby="leadModalTitle">
      <button type="button" class="lead-modal-close" id="leadModalClose" aria-label="Закрыть окно">×</button>
      <div id="leadFormView">
        <div class="lead-modal-badge">Быстрая заявка</div>
        <h2 class="lead-modal-title" id="leadModalTitle">Обсудить задачу</h2>
        <p class="lead-modal-sub">Оставьте контакт и пару слов о задаче — отвечу лично и скажу, как её лучше решить.</p>
        <form id="leadModalForm" novalidate>
          <input type="text" name="website" class="lead-hp" tabindex="-1" autocomplete="off" />
          <div class="form-group">
            <label class="form-label" for="leadService">Направление</label>
            <select class="form-select" id="leadService" name="service">
              ${SERVICE_OPTIONS.map((o) => `<option value="${o.label}">${o.label}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Куда вам ответить?</label>
            <div class="lead-channel-pills" role="group" aria-label="Способ связи">
              <button type="button" class="lead-channel-pill active" data-channel="Telegram">Telegram</button>
              <button type="button" class="lead-channel-pill" data-channel="MAX">MAX</button>
              <button type="button" class="lead-channel-pill" data-channel="Телефон">Телефон</button>
            </div>
            <input class="form-input" id="leadContact" name="contact" type="text" required maxlength="150" placeholder="@username или +7 999 000-00-00" autocomplete="tel" />
          </div>
          <div class="form-group">
            <label class="form-label" for="leadName">Как к вам обращаться? <span style="color:var(--text-muted);font-weight:400;">(необязательно)</span></label>
            <input class="form-input" id="leadName" name="name" type="text" maxlength="100" placeholder="Имя" autocomplete="name" />
          </div>
          <div class="form-group">
            <label class="form-label" for="leadMessage">Коротко о задаче <span style="color:var(--text-muted);font-weight:400;">(необязательно)</span></label>
            <textarea class="form-textarea" id="leadMessage" name="message" maxlength="1500" placeholder="Например: нужен ИИ-агент под расчёт заявок из прайса или настройка Claude Code на MacBook…"></textarea>
          </div>
          <div class="lead-error" id="leadError" role="alert"></div>
          <button type="submit" class="btn btn-primary" id="leadSubmitBtn" style="width:100%;">Отправить заявку →</button>
          <p class="lead-modal-foot">Заявка придёт напрямую мне в Telegram. Без спама и менеджеров.</p>
        </form>
      </div>
      <div class="lead-success" id="leadSuccessView">
        <div class="lead-success-icon">✓</div>
        <h3>Заявка отправлена</h3>
        <p>Уведомление уже у меня в Telegram. Свяжусь с вами выбранным способом в ближайшее время.</p>
        <div class="lead-success-actions">
          <button type="button" class="btn btn-primary" id="leadDoneBtn">Вернуться на сайт</button>
          <a href="https://t.me/potanin_ai" target="_blank" rel="noopener" class="btn btn-ghost">Написать сразу в Telegram ↗</a>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(backdrop);

  const formView = backdrop.querySelector("#leadFormView");
  const successView = backdrop.querySelector("#leadSuccessView");
  const form = backdrop.querySelector("#leadModalForm");
  const closeBtn = backdrop.querySelector("#leadModalClose");
  const doneBtn = backdrop.querySelector("#leadDoneBtn");
  const serviceSel = backdrop.querySelector("#leadService");
  const contactInput = backdrop.querySelector("#leadContact");
  const nameInput = backdrop.querySelector("#leadName");
  const messageInput = backdrop.querySelector("#leadMessage");
  const errorBox = backdrop.querySelector("#leadError");
  const submitBtn = backdrop.querySelector("#leadSubmitBtn");
  const channelBtns = Array.from(backdrop.querySelectorAll(".lead-channel-pill"));
  let activeChannel = "Telegram";

  const placeholders = {
    Telegram: "@username или +7 999 000-00-00",
    MAX: "+7 999 000-00-00 (номер в MAX)",
    "Телефон": "+7 999 000-00-00",
  };

  channelBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeChannel = btn.dataset.channel || "Telegram";
      channelBtns.forEach((b) => b.classList.toggle("active", b === btn));
      contactInput.placeholder = placeholders[activeChannel] || "@username или телефон";
      contactInput.focus();
    });
  });

  function detectService(href) {
    const byKey = (k) => SERVICE_OPTIONS.find((o) => o.key === k)?.label;
    try {
      const url = new URL(href || window.location.href, window.location.origin);
      const q = (url.searchParams.get("service") || "").toLowerCase();
      if (q === "setup") return byKey("setup");
      if (q === "antigravity-pro" || q === "antigravity") return byKey("antigravity-pro");
      if (q === "antigravity-ultra") return byKey("antigravity-ultra");
      if (q === "claude-pro") return byKey("claude-pro");
      if (q === "claude-max") return byKey("claude-max");
      if (q === "codex-20") return byKey("codex-20");
      if (q === "codex-100") return byKey("codex-100");
      if (q === "subscriptions") return byKey("subscriptions");
      if (q === "antigravity-help") return byKey("antigravity-help");
      if (q === "antigravity-setup") return byKey("antigravity-setup");
      if (q === "legal-personal" || q === "legal-setup" || q === "legal") return byKey("legal-personal");
      if (q === "legal-office" || q === "legal-practice") return byKey("legal-office");
      if (q === "kp") return byKey("kp");
      if (q === "ozon-audit" || q === "ozon") return byKey("ozon-audit");
      if (q === "ozon-contour") return byKey("ozon-contour");
      if (q === "inbox") return byKey("inbox");
      if (q === "assistant" || q === "exec" || q === "integrations") return byKey("assistant");
    } catch (_) {}
    const p = window.location.pathname;
    if (p.startsWith("/ozon")) return byKey("ozon-audit");
    if (p.startsWith("/antigravity")) return byKey("antigravity-setup");
    if (p.startsWith("/subscriptions")) return byKey("subscriptions");
    if (p.startsWith("/setup")) return byKey("setup");
    if (p.startsWith("/legal")) return byKey("legal-personal");
    return byKey("kp");
  }

  const defaultMessageHint = messageInput.placeholder;
  function updateMessageHint() {
    if (serviceSel.value.startsWith("«ПУЛЬС» для Ozon:")) {
      messageInput.placeholder = "разбор — например: товары для дома, ~40 SKU, хочу понять реальную маржу после рекламы и возвратов.";
    } else if (serviceSel.value.startsWith("Antigravity:")) {
      messageInput.placeholder = "Например: Windows 11, переход в Antigravity, подписка Pro уже есть.";
    } else if (serviceSel.value.startsWith("Подписка:")) {
      messageInput.placeholder = "Например: нужен Claude Pro или ChatGPT Plus, есть ли свой аккаунт и нужна ли карта на ваше имя.";
    } else {
      messageInput.placeholder = defaultMessageHint;
    }
  }
  serviceSel.addEventListener("change", updateMessageHint);

  function openModal(sourceHref) {
    errorBox.classList.remove("visible");
    errorBox.textContent = "";
    formView.style.display = "";
    successView.classList.remove("visible");
    serviceSel.value = detectService(sourceHref);
    updateMessageHint();
    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    setTimeout(() => contactInput.focus(), 80);
  }

  function closeModal() {
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  closeBtn.addEventListener("click", closeModal);
  doneBtn.addEventListener("click", closeModal);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && backdrop.classList.contains("open")) closeModal();
  });

  // Intercept CTA buttons pointing to /contact/ across all pages (nav "Контакты" stays a normal link)
  document.querySelectorAll('a.btn[href^="/contact"], a.header-cta[href^="/contact"], [data-open-lead]').forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      openModal(el.getAttribute("href") || el.dataset.service || "");
    });
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    errorBox.classList.remove("visible");
    const contact = contactInput.value.trim();
    if (!contact) {
      errorBox.textContent = "Укажите контакт (Telegram, MAX или телефон), чтобы я мог ответить.";
      errorBox.classList.add("visible");
      contactInput.focus();
      return;
    }

    const origText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "Отправляю…";

    try {
      const resp = await fetch(LEAD_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: nameInput.value.trim(),
          contact,
          channel: activeChannel,
          service: serviceSel.value,
          message: messageInput.value.trim(),
          page: window.location.pathname + window.location.search,
          website: form.querySelector('input[name="website"]').value,
        }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok || !data.ok) {
        throw new Error(data.error || "Не удалось отправить заявку. Напишите напрямую в Telegram @potanin_ai.");
      }
      form.reset();
      formView.style.display = "none";
      successView.classList.add("visible");
    } catch (err) {
      errorBox.textContent = err.message || "Не удалось отправить заявку. Напишите в Telegram @potanin_ai.";
      errorBox.classList.add("visible");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = origText;
    }
  });
}

function initOzonDemo() {
  const shell = document.getElementById("ozonDemoShell");
  if (!shell) return;

  const baseSkus = [
    { id: "org", name: "Органайзер для косметики · 3 секции", price: 1990, qty: 118, commRate: 0.15, acqRate: 0.015, logFixed: 86, ads: 159, ret: 63, cogs: 760, img: "" },
    { id: "mug", name: "Термокружка 500 мл", price: 1790, qty: 86, commRate: 0.15, acqRate: 0.015, logFixed: 91, ads: 172, ret: 54, cogs: 863, img: "/assets/ozon-tumbler.webp" },
    { id: "mat", name: "Коврик для йоги", price: 1290, qty: 63, commRate: 0.15, acqRate: 0.015, logFixed: 108, ads: 142, ret: 155, cogs: 715, img: "/assets/ozon-mat.webp" },
    { id: "set", name: "Набор органайзеров · 2 шт", price: 3590, qty: 27, commRate: 0.15, acqRate: 0.015, logFixed: 131, ads: 180, ret: 89, cogs: 1495, img: "" },
  ];

  const ozState = {
    taxRate: 0.06,
    selectedId: "mat",
    overrides: {},
  };

  const fmt = (n) => {
    const sign = n < 0 ? "−" : "";
    return sign + new Intl.NumberFormat("ru-RU").format(Math.abs(Math.round(n))) + "\u00A0₽";
  };
  const fmtPct = (n) => (Math.abs(n) < 0.05 ? "0,0%" : (n < 0 ? "−" : "") + Math.abs(n).toFixed(1).replace(".", ",") + "%");

  function calcSku(sku) {
    const ov = ozState.overrides[sku.id] || {};
    const price = ov.price !== undefined ? ov.price : sku.price;
    const noAds = Boolean(ov.noAds);
    const comm = Math.round(price * sku.commRate);
    const acq = Math.round(price * sku.acqRate);
    const log = sku.logFixed + acq;
    const ads = noAds ? 0 : sku.ads;
    const ret = sku.ret;
    const cogs = sku.cogs;
    const tax = Math.round(price * ozState.taxRate);
    const profit = price - comm - log - ads - ret - cogs - tax;
    const fixed = sku.logFixed + ads + ret + cogs;
    const denom = 1 - sku.commRate - sku.acqRate - ozState.taxRate;
    const breakEven = Math.ceil(fixed / denom);
    return { price, noAds, comm, acq, log, ads, ret, cogs, tax, profit, margin: price ? (profit / price) * 100 : 0, breakEven };
  }

  const tbody = document.getElementById("ozonSkuTbody");
  const kpiRev = document.getElementById("ozonKpiRev");
  const kpiAvg = document.getElementById("ozonKpiAvg");
  const kpiHold = document.getElementById("ozonKpiHold");
  const kpiSeller = document.getElementById("ozonKpiSeller");
  const kpiProfit = document.getElementById("ozonKpiProfit");
  const kpiMargin = document.getElementById("ozonKpiMargin");
  const stripTitle = document.getElementById("ozonStripTitle");
  const stripHint = document.getElementById("ozonStripHint");
  const stripEl = document.getElementById("ozonStrip");
  const legendEl = document.getElementById("ozonLegend");
  const lossPill = document.getElementById("ozonLossPill");
  const unitTitle = document.getElementById("ozonUnitTitle");
  const unitImg = document.getElementById("ozonUnitImg");
  const unitPrice = document.getElementById("ozonUnitPrice");
  const unitProfit = document.getElementById("ozonUnitProfit");
  const unitMargin = document.getElementById("ozonUnitMargin");
  const priceRange = document.getElementById("ozonPriceRange");
  const priceVal = document.getElementById("ozonPriceVal");
  const beBtn = document.getElementById("ozonBeBtn");
  const noAdsToggle = document.getElementById("ozonNoAdsToggle");
  const resetBtn = document.getElementById("ozonResetSkuBtn");
  const wfEl = document.getElementById("ozonWaterfall");
  const wfNote = document.getElementById("ozonWfNote");

  function render() {
    const totals = { qty: 0, rev: 0, comm: 0, log: 0, ads: 0, ret: 0, cogs: 0, tax: 0, profit: 0 };
    let lossCount = 0;

    tbody.innerHTML = "";
    baseSkus.forEach((sku) => {
      const c = calcSku(sku);
      const rev = c.price * sku.qty;
      const prof = c.profit * sku.qty;
      if (prof < 0) lossCount += 1;
      totals.qty += sku.qty;
      totals.rev += rev;
      totals.comm += c.comm * sku.qty;
      totals.log += c.log * sku.qty;
      totals.ads += c.ads * sku.qty;
      totals.ret += c.ret * sku.qty;
      totals.cogs += c.cogs * sku.qty;
      totals.tax += c.tax * sku.qty;
      totals.profit += prof;

      const tr = document.createElement("tr");
      const isSelected = sku.id === ozState.selectedId;
      if (isSelected) tr.classList.add("active");
      tr.setAttribute("tabindex", "0");
      tr.setAttribute("aria-selected", String(isSelected));
      tr.innerHTML = `
        <td>${sku.name}${prof < 0 ? '<span class="ozon-loss-tag">УБЫТОК</span>' : ""}</td>
        <td class="mono">${fmt(c.price)}</td>
        <td class="mono">${sku.qty}</td>
        <td class="mono ${c.profit < 0 ? "is-neg" : "is-pos"}">${fmtPct(c.margin)}</td>
        <td class="mono ${prof < 0 ? "is-neg" : "is-pos"}">${fmt(prof)}</td>
      `;
      const selectSku = () => {
        ozState.selectedId = sku.id;
        render();
      };
      tr.addEventListener("click", selectSku);
      tr.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectSku();
        }
      });
      tbody.appendChild(tr);
    });

    const hold = totals.comm + totals.log;
    const seller = totals.ads + totals.ret + totals.cogs + totals.tax;
    const overallMargin = totals.rev ? (totals.profit / totals.rev) * 100 : 0;

    kpiRev.textContent = fmt(totals.rev);
    kpiAvg.textContent = `${totals.qty} заказов · ср. чек ${fmt(totals.rev / totals.qty)}`;
    kpiHold.textContent = fmt(hold);
    kpiSeller.textContent = fmt(seller);
    kpiProfit.textContent = fmt(totals.profit);
    kpiMargin.textContent = `${fmtPct(overallMargin)} от выручки · налог ${Math.round(ozState.taxRate * 100)}%`;

    stripTitle.textContent = `Куда ушли ${fmt(totals.rev)}`;
    stripHint.textContent = `с каждых 100 ₽ остаётся ${(overallMargin).toFixed(1).replace(".", ",")} ₽`;

    if (lossCount > 0) {
      lossPill.textContent = `${lossCount} SKU в минусе`;
      lossPill.classList.remove("is-ok");
    } else {
      lossPill.textContent = "Все SKU в плюсе";
      lossPill.classList.add("is-ok");
    }

    const segs = [
      { label: "Комиссия Ozon", val: totals.comm, color: "#4f8df5" },
      { label: "Логистика и эквайринг", val: totals.log, color: "#6ea8fe" },
      { label: "Реклама", val: totals.ads, color: "#9b87f5" },
      { label: "Возвраты", val: totals.ret, color: "#f06575" },
      { label: "Себестоимость", val: totals.cogs, color: "#6b7688" },
      { label: `Налог ${Math.round(ozState.taxRate * 100)}%`, val: totals.tax, color: "#d6b98c" },
      { label: "Осталось вам", val: Math.max(0, totals.profit), rawVal: totals.profit, color: totals.profit < 0 ? "#f06575" : "#34d399" },
    ];
    stripEl.innerHTML = segs
      .filter((s) => s.val > 0)
      .map((s) => `<div class="ozon-strip-seg" style="flex-grow:${s.val};background:${s.color}" title="${s.label}: ${fmt(s.rawVal !== undefined ? s.rawVal : s.val)}"></div>`)
      .join("");
    legendEl.innerHTML = segs
      .map((s) => {
        const displayVal = s.rawVal !== undefined ? s.rawVal : s.val;
        return `<span class="ozon-legend-item"><i class="ozon-legend-dot" style="background:${s.color}"></i>${s.label} <strong class="mono">${fmtPct((displayVal / totals.rev) * 100)}</strong></span>`;
      })
      .join("");

    // Selected SKU panel
    const sku = baseSkus.find((s) => s.id === ozState.selectedId) || baseSkus[0];
    const c = calcSku(sku);
    unitTitle.textContent = sku.name;
    if (sku.img) {
      unitImg.src = sku.img;
      unitImg.alt = sku.name;
      unitImg.hidden = false;
    } else {
      unitImg.hidden = true;
    }
    unitPrice.textContent = fmt(c.price);
    unitProfit.textContent = fmt(c.profit);
    unitProfit.className = `mono ${c.profit < 0 ? "is-neg" : "is-pos"}`;
    unitMargin.textContent = fmtPct(c.margin);
    unitMargin.className = `ozon-unit-margin mono ${c.profit < 0 ? "is-neg" : ""}`;

    const defaultMin = Math.max(500, Math.floor((sku.price * 0.7) / 10) * 10);
    const defaultMax = Math.ceil((sku.price * 1.45) / 10) * 10;
    priceRange.min = String(Math.min(defaultMin, Math.floor(c.breakEven / 10) * 10));
    priceRange.max = String(Math.max(defaultMax, Math.ceil(c.breakEven / 10) * 10));
    priceRange.value = String(c.price);
    priceVal.textContent = fmt(c.price);
    noAdsToggle.checked = c.noAds;
    beBtn.textContent = `Безубыток (${fmt(c.breakEven)})`;

    const maxBar = Math.max(c.price, Math.abs(c.profit), 1);
    const rows = [
      { name: "Цена продажи", val: c.price, color: "#4f8df5", txt: fmt(c.price) },
      { name: "Комиссия Ozon (15%)", val: c.comm, color: "#5c8dff", txt: "−" + fmt(c.comm) },
      { name: "Логистика и эквайринг", val: c.log, color: "#6ea8fe", txt: "−" + fmt(c.log) },
      { name: "Реклама", val: c.ads, color: "#9b87f5", txt: c.ads ? "−" + fmt(c.ads) : "0\u00A0₽" },
      { name: "Возвраты", val: c.ret, color: "#f06575", txt: "−" + fmt(c.ret) },
      { name: "Себестоимость", val: c.cogs, color: "#6b7688", txt: "−" + fmt(c.cogs) },
      { name: `Налог (${Math.round(ozState.taxRate * 100)}%)`, val: c.tax, color: "#d6b98c", txt: c.tax ? "−" + fmt(c.tax) : "0\u00A0₽" },
      { name: "Осталось с заказа", val: Math.abs(c.profit), color: c.profit < 0 ? "#f06575" : "#34d399", txt: fmt(c.profit), isResult: true, isNeg: c.profit < 0 },
    ];
    wfEl.innerHTML = rows
      .map((r) => {
        const pct = Math.max(r.val > 0 ? 2 : 0, Math.min(100, (r.val / maxBar) * 100));
        return `<div class="ozon-wf-row${r.isResult ? " is-result" : ""}${r.isNeg ? " is-neg" : ""}">
          <span class="ozon-wf-name">${r.name}</span>
          <span class="ozon-wf-track"><i class="ozon-wf-fill" style="width:${pct.toFixed(1)}%;background:${r.color}"></i></span>
          <span class="ozon-wf-val">${r.txt}</span>
        </div>`;
      })
      .join("");
    wfNote.textContent = `Безубыток при текущих расходах и налоге ${Math.round(ozState.taxRate * 100)}%: ${fmt(c.breakEven)}. За ${sku.qty} заказов в примере: ${fmt(c.profit * sku.qty)}.`;
  }

  shell.querySelectorAll(".ozon-tax-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      ozState.taxRate = Number(btn.dataset.tax);
      shell.querySelectorAll(".ozon-tax-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      render();
    });
  });

  priceRange.addEventListener("input", () => {
    ozState.overrides[ozState.selectedId] = ozState.overrides[ozState.selectedId] || {};
    ozState.overrides[ozState.selectedId].price = Number(priceRange.value);
    render();
  });

  noAdsToggle.addEventListener("change", () => {
    ozState.overrides[ozState.selectedId] = ozState.overrides[ozState.selectedId] || {};
    ozState.overrides[ozState.selectedId].noAds = noAdsToggle.checked;
    render();
  });

  beBtn.addEventListener("click", () => {
    const sku = baseSkus.find((s) => s.id === ozState.selectedId);
    if (!sku) return;
    const c = calcSku(sku);
    ozState.overrides[sku.id] = ozState.overrides[sku.id] || {};
    ozState.overrides[sku.id].price = c.breakEven;
    render();
  });

  resetBtn.addEventListener("click", () => {
    delete ozState.overrides[ozState.selectedId];
    render();
  });

  render();
}

document.addEventListener("DOMContentLoaded", () => {
  initContacts();
  initDemo();
  initOzonDemo();
  initLegalDemo();
  initShotLightbox();
  initServiceSelection();
  initBriefForm();
  initFaq();
  initNav();
  initReveal();
  initLeadModal();
});
