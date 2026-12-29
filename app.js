const COURSES = [
  { title: "Бастауыш сынып мұғаліміне", category: "Біліктілік", price: "Тегін" },
  { title: "Орыс тілінде оқытатын сыныптарға", category: "Біліктілік", price: "Тегін" },
  { title: "Мектеп әкімшілігіне", category: "Басқару", price: "Тегін" },
  { title: "Тәрбие жұмысы және сынып жетекшілік", category: "Тәрбие", price: "Тегін" },
  { title: "Аттестацияға дайындық", category: "Аттестация", price: "Тегін" },
  { title: "Жаңартылған білім мазмұны", category: "Біліктілік", price: "Тегін" }
];

const SUBJECTS = [
  "Барлық пән",
  "Бастауыш сынып",
  "Қазақ тілі мен әдебиеті",
  "Орыс тілі мен әдебиеті",
  "Ағылшын тілі",
  "Математика",
  "Алгебра және геометрия",
  "Қазақстан тарихы",
  "Дүниежүзі тарихы",
  "География",
  "Биология",
  "Физика",
  "Химия",
  "Информатика",
  "Жаратылыстану",
  "Көркем еңбек",
  "Музыка",
  "Дене шынықтыру",
  "Мектепке дейінгі тәрбие",
  "Педагогика және тәрбие"
];

const AUDIENCES = ["Барлық сынып", "Мектепке дейінгі топ", "1-4 сынып", "5-6 сынып", "7-9 сынып", "10-11 сынып", "Мұғалімдер"];

const SAMPLE_MATERIALS = [
  { id: "sample-primary", title: "Бастауышқа арналған пәндік тапсырмалар жинағы", subject: "Бастауыш сынып", audience: "1-4 сынып", price: 0, format: "PDF + DOC", description: "Оқу сауаттылығы, есептеу, дүниетану және қалыптастырушы бағалау тапсырмалары.", type: "Тапсырмалар жинағы" },
  { id: "sample-kazakh", title: "Қазақ тілі: мәтінмен жұмыс және грамматика", subject: "Қазақ тілі мен әдебиеті", audience: "5-6 сынып", price: 0, format: "PDF + DOC", description: "Оқылым, сөз таптары, сөйлем құрау және қысқа жазылымға арналған жұмыс парақтары.", type: "Жұмыс парағы" },
  { id: "sample-kazlit", title: "Қазақ әдебиеті: кейіпкер мен шығарма талдауы", subject: "Қазақ тілі мен әдебиеті", audience: "7-9 сынып", price: 0, format: "PDF + DOC", description: "Шығарманы талдауға, дәйексөзбен дәлелдеуге және пікір жазуға арналған үлгілер.", type: "Талдау тапсырмалары" },
  { id: "sample-russian", title: "Русский язык: чтение и развитие речи", subject: "Орыс тілі мен әдебиеті", audience: "5-6 сынып", price: 0, format: "PDF + DOC", description: "Текст, словарная работа, грамматика и задания для развития связной речи.", type: "Рабочие листы" },
  { id: "sample-english", title: "English: vocabulary and speaking practice", subject: "Ағылшын тілі", audience: "5-6 сынып", price: 0, format: "PDF + DOC", description: "Тақырыптық сөздік, жұптық сөйлесу тапсырмасы және өзіндік бағалау парағы.", type: "Activity pack" },
  { id: "sample-math", title: "Математика: есептер мен логикалық тапсырмалар", subject: "Математика", audience: "5-6 сынып", price: 0, format: "PDF + DOC", description: "Қайталау есебі, мәтіндік есеп, логика және жауапты түсіндіру тапсырмалары.", type: "Есептер жинағы" },
  { id: "sample-algebra", title: "Алгебра және геометрия: тақырыптық қайталау", subject: "Алгебра және геометрия", audience: "7-9 сынып", price: 0, format: "PDF + DOC", description: "Формула қолдану, теңдеу шешу, геометриялық дәлел және өзіндік тексеру.", type: "Қайталау парағы" },
  { id: "sample-kzhistory", title: "Қазақстан тарихы: дерекпен жұмыс", subject: "Қазақстан тарихы", audience: "7-9 сынып", price: 0, format: "PDF + DOC", description: "Тарихи дерек, хронология және себеп-салдар байланысын талдауға арналған сұрақтар.", type: "Дерек талдау" },
  { id: "sample-worldhistory", title: "Дүниежүзі тарихы: уақыт сызығы және салыстыру", subject: "Дүниежүзі тарихы", audience: "10-11 сынып", price: 0, format: "PDF + DOC", description: "Оқиғаларды кезеңдеу, тарихи үдерістерді салыстыру және дәлелді жауап беру үлгісі.", type: "Тақырыптық жинақ" },
  { id: "sample-geography", title: "География: карта және деректерді түсіндіру", subject: "География", audience: "7-9 сынып", price: 0, format: "PDF + DOC", description: "Картамен жұмыс, диаграмма оқу және географиялық қорытынды жазу тапсырмалары.", type: "Практикалық жұмыс" },
  { id: "sample-biology", title: "Биология: бақылау, модельдеу және терминдер", subject: "Биология", audience: "7-9 сынып", price: 0, format: "PDF + DOC", description: "Биологиялық үдерісті модельдеу, терминдерді бекіту және бақылау нәтижесін жазу.", type: "Зертханалық жұмыс" },
  { id: "sample-physics", title: "Физика: формула, өлшем және тәжірибе", subject: "Физика", audience: "7-9 сынып", price: 0, format: "PDF + DOC", description: "Өлшем бірліктері, формуланы түрлендіру және тәжірибе нәтижесін кестелеу.", type: "Практикалық жұмыс" },
  { id: "sample-chemistry", title: "Химия: реакция теңдеулері мен қауіпсіздік", subject: "Химия", audience: "7-9 сынып", price: 0, format: "PDF + DOC", description: "Реакция теңдеулерін теңестіру, заттарды жіктеу және зертхана қауіпсіздігі.", type: "Жаттығу парағы" },
  { id: "sample-computer", title: "Информатика: алгоритм және цифрлық сауат", subject: "Информатика", audience: "5-6 сынып", price: 0, format: "PDF + DOC", description: "Алгоритм құру, ақпаратты қауіпсіз пайдалану және қадамдық практикалық тапсырма.", type: "Практикалық тапсырма" },
  { id: "sample-nature", title: "Жаратылыстану: зерттеу және бақылау күнделігі", subject: "Жаратылыстану", audience: "1-4 сынып", price: 0, format: "PDF + DOC", description: "Бақылау сұрағы, болжам, нәтиже және қорытынды жазуға арналған балаларға түсінікті үлгі.", type: "Зерттеу парағы" },
  { id: "sample-art", title: "Көркем еңбек: жоба және бағалау критерийлері", subject: "Көркем еңбек", audience: "5-6 сынып", price: 0, format: "PDF + DOC", description: "Жобаны жоспарлау, материал таңдау, жұмыс кезеңдері және өзіндік бағалау.", type: "Жоба парағы" },
  { id: "sample-music", title: "Музыка: тыңдау және шығармашылық тапсырмалар", subject: "Музыка", audience: "1-4 сынып", price: 0, format: "PDF + DOC", description: "Музыканы тыңдау, ырғақты ажырату және әсерді сөзбен сипаттау тапсырмалары.", type: "Сабақ тапсырмалары" },
  { id: "sample-pe", title: "Дене шынықтыру: қауіпсіздік және қозғалыс дағдылары", subject: "Дене шынықтыру", audience: "5-6 сынып", price: 0, format: "PDF + DOC", description: "Қауіпсіздік ережелері, қыздыру жаттығулары және дағдыны бақылау кестесі.", type: "Сабақ жоспары" },
  { id: "sample-preschool", title: "Мектепалды даярлық: тіл, санау және ұсақ моторика", subject: "Мектепке дейінгі тәрбие", audience: "Мектепке дейінгі топ", price: 0, format: "PDF + DOC", description: "Ойын арқылы тіл дамыту, санау және қол моторикасына арналған қысқа тапсырмалар.", type: "Дидактикалық жинақ" },
  { id: "sample-teacher", title: "Сабақты жоспарлау және бағалау құралдары", subject: "Педагогика және тәрбие", audience: "Мұғалімдер", price: 0, format: "PDF + DOC", description: "Сабақ мақсаты, саралау, кері байланыс және бағалау критерийлеріне арналған шаблондар.", type: "Мұғалімге арналған шаблон" }
];

const STORAGE_KEYS = {
  materials: "ustaz_materials_v1",
  orders: "ustaz_orders_v1",
  kaspi: "ustaz_kaspi_v1",
  adminSession: "ustaz_admin_session_v1"
};

const ADMIN_PASSWORD_HASH = "836f6cc034b34c72c2261454a350659b7930f19512035ed3ab78d53a945e487e";
const ADMIN_SESSION_VALUE = "authenticated";

function loadState(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function saveState(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

const storedMaterials = loadState(STORAGE_KEYS.materials, null);
let materials = Array.isArray(storedMaterials)
  ? [...storedMaterials, ...SAMPLE_MATERIALS.filter((sample) => !storedMaterials.some((item) => item.id === sample.id))]
  : SAMPLE_MATERIALS;
let orders = loadState(STORAGE_KEYS.orders, []);
let kaspi = loadState(STORAGE_KEYS.kaspi, { owner: "", phone: "", link: "" });
let selectedMaterial = null;

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function showView(name) {
  document.querySelectorAll("[data-view-panel]").forEach((panel) => {
    panel.classList.toggle("active", panel.dataset.viewPanel === name);
  });
  document.querySelectorAll(".bottom-nav button").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === name);
  });
  if (name === "menu") {
    openDrawer();
    return;
  }
  closeDrawer();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openDrawer() {
  document.getElementById("drawer").classList.add("open");
  document.getElementById("drawer").setAttribute("aria-hidden", "false");
}

function closeDrawer() {
  document.getElementById("drawer").classList.remove("open");
  document.getElementById("drawer").setAttribute("aria-hidden", "true");
}

document.querySelectorAll("[data-view]").forEach((control) => {
  control.addEventListener("click", () => {
    const view = control.dataset.view;
    showView(view);
  });
});

document.getElementById("openMenu").addEventListener("click", openDrawer);
document.getElementById("closeMenu").addEventListener("click", closeDrawer);
document.getElementById("drawer").addEventListener("click", (event) => {
  if (event.target === document.getElementById("drawer")) closeDrawer();
});

function renderCourses(query = "") {
  const normalized = query.trim().toLowerCase();
  const filtered = COURSES.filter((course) =>
    !normalized || course.title.toLowerCase().includes(normalized) || course.category.toLowerCase().includes(normalized)
  );
  document.getElementById("courseGrid").innerHTML = filtered.map((course) => `
    <article class="course-card">
      <span>${course.category}</span>
      <h3>${course.title}</h3>
      <p>Аудио-видео сабақтар, практикалық материалдар және тестілеу.</p>
      <strong>${course.price}</strong>
    </article>
  `).join("");
}

renderCourses();
document.getElementById("courseSearchButton").addEventListener("click", () => {
  renderCourses(document.getElementById("courseSearch").value);
});
document.getElementById("courseSearch").addEventListener("input", (event) => renderCourses(event.target.value));

function initializeMaterialFilters() {
  const subjectFilter = document.getElementById("subjectFilter");
  const audienceFilter = document.getElementById("audienceFilter");
  const adminSubjectSelect = document.getElementById("adminSubjectSelect");
  subjectFilter.innerHTML = SUBJECTS.map((subject) => `<option value="${escapeHTML(subject)}">${escapeHTML(subject)}</option>`).join("");
  audienceFilter.innerHTML = ["Барлық аудитория", ...AUDIENCES].map((audience) => `<option value="${escapeHTML(audience)}">${escapeHTML(audience)}</option>`).join("");
  adminSubjectSelect.innerHTML = SUBJECTS.filter((subject) => subject !== "Барлық пән")
    .map((subject) => `<option value="${escapeHTML(subject)}">${escapeHTML(subject)}</option>`).join("");
}

function renderMaterials() {
  const query = document.getElementById("materialSearch").value.trim().toLocaleLowerCase("kk");
  const subject = document.getElementById("subjectFilter").value;
  const audience = document.getElementById("audienceFilter").value;
  const filtered = materials.filter((material) => {
    const materialSubject = material.subject || material.category || "";
    const text = [material.title, materialSubject, material.audience, material.description, material.type].join(" ").toLocaleLowerCase("kk");
    const matchesSubject = subject === "Барлық пән" || materialSubject === subject;
    const matchesAudience = audience === "Барлық аудитория" || material.audience === audience || material.audience === "Барлық сынып";
    return matchesSubject && matchesAudience && (!query || text.includes(query));
  });
  document.getElementById("materialResultsCount").textContent = `${filtered.length} материал табылды`;
  document.getElementById("materialsGrid").innerHTML = filtered.length
    ? filtered.map((material) => {
      const url = material.downloadUrl && /^https:\/\//i.test(material.downloadUrl) ? material.downloadUrl : "";
      return `
        <article class="material-card">
          <div class="material-card-top"><span class="material-tag">${escapeHTML(material.type || material.format || "Оқу материалы")}</span><span class="material-price">${Number(material.price) > 0 ? `${Number(material.price).toLocaleString("kk-KZ")} ₸` : "Үлгі материал"}</span></div>
          <h3>${escapeHTML(material.title)}</h3>
          <p>${escapeHTML(material.description || "Мұғалімге арналған оқу-әдістемелік материал.")}</p>
          <div class="material-meta"><span>${escapeHTML(materialSubjectLabel(material))}</span><span>${escapeHTML(material.audience || "Барлық сынып")}</span><span>${escapeHTML(material.format || "PDF + DOC")}</span></div>
          ${url ? `<a class="material-link" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">Файлды ашу ↗</a>` : `<button class="material-order" type="button" data-material-id="${escapeHTML(material.id)}">Материалды сұрату</button>`}
        </article>`;
    }).join("")
    : `<p class="empty-state">Бұл сүзгі бойынша материал табылмады. Басқа пәнді немесе сыныпты таңдап көріңіз.</p>`;
}

function materialSubjectLabel(material) {
  return material.subject || material.category || "Жалпы";
}

initializeMaterialFilters();
renderMaterials();
document.getElementById("materialSearch").addEventListener("input", renderMaterials);
document.getElementById("subjectFilter").addEventListener("change", renderMaterials);
document.getElementById("audienceFilter").addEventListener("change", renderMaterials);
document.getElementById("materialsGrid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-material-id]");
  if (!button) return;
  selectedMaterial = materials.find((material) => String(material.id) === button.dataset.materialId);
  if (!selectedMaterial) return;
  document.getElementById("orderMaterialDetails").textContent =
    `${selectedMaterial.title} · ${materialSubjectLabel(selectedMaterial)} · ${Number(selectedMaterial.price) > 0 ? `${selectedMaterial.price} ₸` : "үлгі материал"}`;
  document.getElementById("orderModal").showModal();
});

function renderKaspi() {
  const form = document.getElementById("kaspiForm");
  form.elements.owner.value = kaspi.owner || "";
  form.elements.phone.value = kaspi.phone || "";
  form.elements.link.value = kaspi.link || "";
  const panel = document.getElementById("publicKaspiDetails");
  panel.innerHTML = kaspi.owner && kaspi.phone
    ? `<div><small>Алушы</small><strong>${escapeHTML(kaspi.owner)}</strong></div><div><small>Kaspi нөмірі</small><strong>${escapeHTML(kaspi.phone)}</strong></div>${kaspi.link && /^https:\/\//i.test(kaspi.link) ? `<a class="kaspi-link" href="${escapeHTML(kaspi.link)}" target="_blank" rel="noopener noreferrer">Kaspi төлеміне өту ↗</a>` : "<p>Аударым түсініктемесіне материал атауын жазыңыз.</p>"}`
    : "<p>Kaspi төлем деректері әзірге енгізілмеген. Әкімші деректерді қосқаннан кейін осында көрсетіледі.</p>";
}

renderKaspi();

document.getElementById("authForm").addEventListener("submit", (event) => {
  event.preventDefault();
  alert("Кіру деректері қабылданды.");
});

document.getElementById("quizForm").addEventListener("submit", (event) => {
  event.preventEvent?.();
  event.preventDefault();
  const answer = new FormData(event.target).get("answer");
  document.getElementById("quizResult").textContent = answer
    ? (answer === "3" ? "Дұрыс жауап!" : "Қайта байқап көріңіз.")
    : "Жауап нұсқасын таңдаңыз.";
});

async function sha256(text) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function openAdminPanel() {
  renderKaspi();
  document.getElementById("materialCount").textContent = materials.length;
  document.getElementById("orderCount").textContent = orders.length;
  document.getElementById("ordersList").innerHTML = orders.length
    ? orders.slice().reverse().map((order) => `<div class="order-item"><strong>${escapeHTML(order.title)}</strong><br />${escapeHTML(order.buyerName)} — ${escapeHTML(order.buyerPhone)}</div>`).join("")
    : "<p class=\"error-text\">Тапсырыс әлі жоқ.</p>";
  document.getElementById("adminModal").showModal();
}

document.getElementById("openAdmin").addEventListener("click", () => {
  if (sessionStorage.getItem(STORAGE_KEYS.adminSession) === ADMIN_SESSION_VALUE) openAdminPanel();
  else {
    document.getElementById("loginError").textContent = "";
    document.getElementById("adminLoginModal").showModal();
  }
});

document.getElementById("openAdminFromDrawer").addEventListener("click", () => {
  closeDrawer();
  document.getElementById("openAdmin").click();
});

document.getElementById("adminLoginForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const password = document.getElementById("adminPassword").value;
  if (await sha256(password) === ADMIN_PASSWORD_HASH) {
    sessionStorage.setItem(STORAGE_KEYS.adminSession, ADMIN_SESSION_VALUE);
    document.getElementById("adminLoginModal").close();
    event.target.reset();
    openAdminPanel();
  } else {
    document.getElementById("loginError").textContent = "Құпиясөз қате.";
  }
});

document.getElementById("logoutAdmin").addEventListener("click", () => {
  sessionStorage.removeItem(STORAGE_KEYS.adminSession);
  document.getElementById("adminModal").close();
});

document.getElementById("addMaterialForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const fd = new FormData(event.target);
  materials.push({
    id: Date.now(),
    title: fd.get("title"),
    subject: fd.get("subject"),
    audience: fd.get("audience"),
    price: Number(fd.get("price") || 0),
    format: fd.get("format"),
    description: fd.get("description") || "",
    downloadUrl: fd.get("downloadUrl") || ""
  });
  saveState(STORAGE_KEYS.materials, materials);
  renderMaterials();
  event.target.reset();
  document.getElementById("adminSubjectSelect").value = SUBJECTS[1];
  openAdminPanel();
});

document.getElementById("kaspiForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.target);
  kaspi = {
    owner: String(formData.get("owner") || "").trim(),
    phone: String(formData.get("phone") || "").trim(),
    link: String(formData.get("link") || "").trim()
  };
  if (kaspi.link && !/^https:\/\//i.test(kaspi.link)) {
    alert("Kaspi сілтемесі https:// арқылы басталуы керек.");
    return;
  }
  saveState(STORAGE_KEYS.kaspi, kaspi);
  renderKaspi();
  alert("Kaspi деректері осы браузерде сақталды.");
});

document.getElementById("orderForm").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!selectedMaterial) return;
  const formData = new FormData(event.target);
  orders.push({
    id: Date.now(),
    title: selectedMaterial.title,
    buyerName: String(formData.get("buyerName") || "").trim(),
    buyerPhone: String(formData.get("buyerPhone") || "").trim()
  });
  saveState(STORAGE_KEYS.orders, orders);
  event.target.reset();
  document.getElementById("orderModal").close();
  alert(kaspi.owner && kaspi.phone
    ? `Тапсырыс осы құрылғыда сақталды. Төлем деректері: ${kaspi.owner}, ${kaspi.phone}.`
    : "Тапсырыс осы құрылғыда сақталды. Kaspi деректері әлі енгізілмеген.");
});

document.querySelectorAll("[data-close]").forEach((button) => {
  button.addEventListener("click", () => document.getElementById(button.dataset.close).close());
});
