const COURSES = [
  { title: "Бастауыш сынып мұғаліміне", category: "Біліктілік", price: "Тегін" },
  { title: "Орыс тілінде оқытатын сыныптарға", category: "Біліктілік", price: "Тегін" },
  { title: "Мектеп әкімшілігіне", category: "Басқару", price: "Тегін" },
  { title: "Тәрбие жұмысы және сынып жетекшілік", category: "Тәрбие", price: "Тегін" },
  { title: "Аттестацияға дайындық", category: "Аттестация", price: "Тегін" },
  { title: "Жаңартылған білім мазмұны", category: "Біліктілік", price: "Тегін" }
];

const STORAGE_KEYS = {
  materials: "ustaz_materials_v1",
  orders: "ustaz_orders_v1",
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

let materials = loadState(STORAGE_KEYS.materials, [
  { id: 1, title: "Бастауыш сынып ҚМЖ жинағы", category: "ҚМЖ және сабақ жоспары", price: 1500, format: "PDF + DOC", description: "Жаңартылған бағдарламаға сай дайын үлгілер." }
]);
let orders = loadState(STORAGE_KEYS.orders, []);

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
  document.getElementById("materialCount").textContent = materials.length;
  document.getElementById("orderCount").textContent = orders.length;
  document.getElementById("ordersList").innerHTML = orders.length
    ? orders.slice().reverse().map((order) => `<div class="order-item"><strong>${order.title}</strong><br />${order.buyerName} — ${order.buyerPhone}</div>`).join("")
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
    category: fd.get("category"),
    price: Number(fd.get("price") || 0),
    format: fd.get("format"),
    description: fd.get("description") || ""
  });
  saveState(STORAGE_KEYS.materials, materials);
  event.target.reset();
  openAdminPanel();
});

document.querySelectorAll("[data-close]").forEach((button) => {
  button.addEventListener("click", () => document.getElementById(button.dataset.close).close());
});
