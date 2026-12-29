const CATEGORIES = [
  "ҚМЖ және сабақ жоспары",
  "Тәрбие сағаттары",
  "Мерекелік сценарийлер",
  "Тест және БЖБ/ТЖБ",
  "Портфолио үлгілері"
];

const DEFAULT_MATERIALS = [
  {
    id: 1,
    title: "Бастауыш сынып ҚМЖ жинағы",
    category: CATEGORIES[0],
    price: 1500,
    format: "PDF + DOC",
    description: "Жаңартылған бағдарламаға сай дайын үлгілер."
  },
  {
    id: 2,
    title: "«Отбасы мен мектеп» тәрбие сағаты",
    category: CATEGORIES[1],
    price: 1200,
    format: "DOC",
    description: "Ата-аналармен өткізуге арналған сценарий мен слайд бағыты."
  },
  {
    id: 3,
    title: "Мектеп іс-шараларының сценарийі",
    category: CATEGORIES[2],
    price: 1800,
    format: "PDF + DOC",
    description: "Көрініс, жүргізуші мәтіні және бағдарлама."
  },
  {
    id: 4,
    title: "Портфолио жинақтау нұсқаулығы",
    category: CATEGORIES[4],
    price: 2000,
    format: "PDF",
    description: "Санат көтеруге дайындыққа арналған құрылым."
  }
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
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveState(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

let materials = loadState(STORAGE_KEYS.materials, DEFAULT_MATERIALS);
let orders = loadState(STORAGE_KEYS.orders, []);
let kaspi = loadState(STORAGE_KEYS.kaspi, {
  owner: "Әкімші бөлімінде бапталады",
  phone: "+7 (700) 000-00-00"
});
let selectedCategory = "Бәрі";
let selectedMaterial = null;

const categoryGrid = document.getElementById("categoryGrid");
const categorySelect = document.getElementById("categorySelect");
const adminCategorySelect = document.getElementById("adminCategorySelect");
const materialsGrid = document.getElementById("materialsGrid");
const searchInput = document.getElementById("searchInput");

function renderCategories() {
  categoryGrid.innerHTML = CATEGORIES.map(
    (cat) => `
      <div class="card">
        <div>
          <span class="tag">Санат</span>
          <h3>${cat}</h3>
        </div>
        <button type="button" class="btn btn-outline" data-filter="${cat}">Қарау</button>
      </div>
    `
  ).join("");

  categorySelect.innerHTML =
    `<option value="Бәрі">Барлық санат</option>` +
    CATEGORIES.map((c) => `<option value="${c}">${c}</option>`).join("");
  categorySelect.value = selectedCategory;

  adminCategorySelect.innerHTML = CATEGORIES.map(
    (c) => `<option value="${c}">${c}</option>`
  ).join("");
}

function renderMaterials() {
  const q = (searchInput.value || "").trim().toLowerCase();
  const filtered = materials.filter((m) => {
    const matchCat = selectedCategory === "Бәрі" || m.category === selectedCategory;
    const matchQuery =
      !q ||
      m.title.toLowerCase().includes(q) ||
      m.category.toLowerCase().includes(q) ||
      (m.description || "").toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  if (!filtered.length) {
    materialsGrid.innerHTML = `<p class="muted">Сәйкес материал табылмады.</p>`;
    return;
  }

  materialsGrid.innerHTML = filtered
    .map(
      (m) => `
        <article class="card">
          <div>
            <span class="tag">${m.format}</span>
            <h3>${m.title}</h3>
            <p class="muted">${m.description || ""}</p>
            <small class="muted">${m.category}</small>
          </div>
          <div>
            <div class="price">${Number(m.price).toLocaleString("kk-KZ")} ₸</div>
            <button type="button" class="btn btn-primary" style="width:100%;margin-top:8px" data-order="${m.id}">
              Тапсырыс беру
            </button>
          </div>
        </article>
      `
    )
    .join("");
}

function renderKaspi() {
  document.getElementById("kaspiOwner").textContent = kaspi.owner;
  document.getElementById("kaspiPhone").textContent = kaspi.phone;
  const form = document.getElementById("kaspiForm");
  form.owner.value = kaspi.owner;
  form.phone.value = kaspi.phone;
}

function renderOrders() {
  document.getElementById("ordersCount").textContent = orders.length;
  const list = document.getElementById("ordersList");
  if (!orders.length) {
    list.innerHTML = `<p class="muted">Әзірге тапсырыс жоқ.</p>`;
    return;
  }
  list.innerHTML = orders
    .slice()
    .reverse()
    .map(
      (o) => `
        <div class="order-item">
          <strong>${o.materialTitle}</strong> (${o.price} ₸)<br />
          ${o.buyerName} — ${o.buyerPhone}
        </div>
      `
    )
    .join("");
}

categoryGrid.addEventListener("click", (e) => {
  const cat = e.target.dataset.filter;
  if (!cat) return;
  selectedCategory = cat;
  categorySelect.value = cat;
  renderMaterials();
  document.getElementById("materials").scrollIntoView({ behavior: "smooth" });
});

categorySelect.addEventListener("change", () => {
  selectedCategory = categorySelect.value;
  renderMaterials();
});

searchInput.addEventListener("input", renderMaterials);

materialsGrid.addEventListener("click", (e) => {
  const id = Number(e.target.dataset.order);
  if (!id) return;
  selectedMaterial = materials.find((m) => m.id === id);
  if (!selectedMaterial) return;
  document.getElementById("orderTitle").textContent = selectedMaterial.title;
  document.getElementById("orderMeta").textContent =
    `${selectedMaterial.category} • ${selectedMaterial.format} • ${selectedMaterial.price} ₸`;
  document.getElementById("orderModal").showModal();
});

document.getElementById("orderForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!selectedMaterial) return;
  const fd = new FormData(e.target);
  orders.push({
    id: Date.now(),
    materialTitle: selectedMaterial.title,
    price: selectedMaterial.price,
    buyerName: fd.get("buyerName"),
    buyerPhone: fd.get("buyerPhone")
  });
  saveState(STORAGE_KEYS.orders, orders);
  renderOrders();
  e.target.reset();
  document.getElementById("orderModal").close();
  alert("Тапсырыс қабылданды! Kaspi төлем бөлімін қараңыз.");
});

document.getElementById("openAdminBtn").addEventListener("click", () => {
  if (sessionStorage.getItem(STORAGE_KEYS.adminSession) === ADMIN_SESSION_VALUE) {
    openAdminPanel();
  } else {
    document.getElementById("loginError").textContent = "";
    document.getElementById("loginModal").showModal();
  }
});

async function sha256(text) {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function openAdminPanel() {
  renderOrders();
  document.getElementById("adminModal").showModal();
}

document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const password = document.getElementById("adminPassword").value;
  const hash = await sha256(password);
  if (hash === ADMIN_PASSWORD_HASH) {
    sessionStorage.setItem(STORAGE_KEYS.adminSession, ADMIN_SESSION_VALUE);
    document.getElementById("loginModal").close();
    e.target.reset();
    openAdminPanel();
  } else {
    document.getElementById("loginError").textContent = "Құпиясөз қате.";
  }
});

document.getElementById("logoutAdminBtn").addEventListener("click", () => {
  sessionStorage.removeItem(STORAGE_KEYS.adminSession);
  document.getElementById("adminModal").close();
});

document.getElementById("addMaterialForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const fd = new FormData(e.target);
  materials.push({
    id: Date.now(),
    title: fd.get("title"),
    category: fd.get("category"),
    price: Number(fd.get("price") || 0),
    format: fd.get("format"),
    description: fd.get("description") || ""
  });
  saveState(STORAGE_KEYS.materials, materials);
  renderMaterials();
  e.target.reset();
  alert("Материал қосылды.");
});

document.getElementById("kaspiForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const fd = new FormData(e.target);
  kaspi = {
    owner: fd.get("owner") || "Ұстаз әлемі",
    phone: fd.get("phone") || "+7 (700) 000-00-00"
  };
  saveState(STORAGE_KEYS.kaspi, kaspi);
  renderKaspi();
  alert("Kaspi деректері сақталды.");
});

document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.getElementById(btn.dataset.close).close();
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

renderCategories();
renderMaterials();
renderKaspi();
renderOrders();
