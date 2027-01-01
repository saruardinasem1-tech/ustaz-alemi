import { firebaseConfig } from "./firebase-config.js";

const form = document.getElementById("authForm");
const status = document.getElementById("authStatus");
const phoneInput = form.elements.phone;
const nameInput = form.elements.displayName;
const codeInput = form.elements.verificationCode;
const codeStep = document.getElementById("authCodeStep");
const sendButton = document.getElementById("sendAuthCode");
const verifyButton = document.getElementById("verifyAuthCode");
const changePhoneButton = document.getElementById("changeAuthPhone");
const signOutButton = document.getElementById("signOutAuth");

function showStatus(message, kind = "") {
  status.textContent = message;
  status.className = `auth-status${kind ? ` ${kind}` : ""}`;
}

function isConfigured() {
  return ["apiKey", "authDomain", "projectId", "appId"]
    .every((key) => typeof firebaseConfig[key] === "string" && firebaseConfig[key].trim());
}

if (!isConfigured()) {
  showStatus("SMS-код жіберу үшін сайт иесі Firebase жобасын баптауы керек.");
  sendButton.disabled = true;
} else {
  try {
  const [appSdk, authSdk] = await Promise.all([
    import("https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js"),
    import("https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js")
  ]);
  const app = appSdk.initializeApp(firebaseConfig);
  const auth = authSdk.getAuth(app);
  const { onAuthStateChanged, RecaptchaVerifier, signInWithPhoneNumber, signOut, updateProfile } = authSdk;
  let confirmation = null;
  let verifier = null;

  function normalizePhone(value) {
    const trimmed = value.trim();
    const digits = trimmed.replace(/\D/g, "");
    if (/^\+/.test(trimmed)) return `+${digits}`;
    if (digits.length === 10) return `+7${digits}`;
    if (digits.length === 11 && digits.startsWith("8")) return `+7${digits.slice(1)}`;
    if (digits.length === 11 && digits.startsWith("7")) return `+${digits}`;
    return "";
  }

  function friendlyError(error) {
    const messages = {
      "auth/invalid-phone-number": "Телефон нөмірінің пішімі дұрыс емес.",
      "auth/too-many-requests": "Сұрау саны көп. Біраз уақыттан кейін қайталап көріңіз.",
      "auth/quota-exceeded": "SMS жіберу лимиті аяқталды. Кейінірек қайталап көріңіз.",
      "auth/invalid-verification-code": "SMS-код қате. Қайта тексеріңіз.",
      "auth/code-expired": "Кодтың мерзімі аяқталды. Жаңа код сұратыңыз.",
      "auth/captcha-check-failed": "Тексеру сәтсіз аяқталды. Бетті жаңартып көріңіз.",
      "auth/operation-not-allowed": "Firebase-та телефон арқылы кіру қосылмаған.",
      "auth/unauthorized-domain": "Бұл домен Firebase-та рұқсат етілмеген."
    };
    return messages[error.code] || "Қате орын алды. Қайталап көріңіз.";
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const phone = normalizePhone(phoneInput.value);
    if (!phone) {
      showStatus("Қазақстан нөмірін +7XXXXXXXXXX пішімінде енгізіңіз.", "error");
      phoneInput.focus();
      return;
    }

    sendButton.disabled = true;
    showStatus("SMS-код жіберілуде...");
    try {
      verifier ??= new RecaptchaVerifier(auth, "recaptcha-container", { size: "invisible" });
      confirmation = await signInWithPhoneNumber(auth, phone, verifier);
      phoneInput.value = phone;
      phoneInput.readOnly = true;
      nameInput.readOnly = true;
      codeInput.required = true;
      codeStep.hidden = false;
      sendButton.hidden = true;
      codeInput.focus();
      showStatus("SMS-код жіберілді. Телефоныңызға келген 6 таңбалы кодты енгізіңіз.", "success");
    } catch (error) {
      verifier?.clear();
      verifier = null;
      showStatus(friendlyError(error), "error");
    } finally {
      sendButton.disabled = false;
    }
  });

  verifyButton.addEventListener("click", async () => {
    const code = codeInput.value.trim();
    if (!/^\d{6}$/.test(code) || !confirmation) {
      showStatus("SMS-тегі 6 таңбалы кодты енгізіңіз.", "error");
      codeInput.focus();
      return;
    }

    verifyButton.disabled = true;
    showStatus("Код тексерілуде...");
    try {
      const result = await confirmation.confirm(code);
      if (nameInput.value.trim() && result.user.displayName !== nameInput.value.trim()) {
        await updateProfile(result.user, { displayName: nameInput.value.trim() });
      }
      showStatus(`Тіркелу сәтті аяқталды. Қош келдіңіз, ${result.user.displayName || result.user.phoneNumber}!`, "success");
      form.reset();
      codeStep.hidden = true;
      sendButton.hidden = false;
      phoneInput.readOnly = false;
      nameInput.readOnly = false;
      codeInput.required = false;
      confirmation = null;
    } catch (error) {
      showStatus(friendlyError(error), "error");
    } finally {
      verifyButton.disabled = false;
    }
  });

  changePhoneButton.addEventListener("click", () => {
    confirmation = null;
    codeStep.hidden = true;
    sendButton.hidden = false;
    phoneInput.readOnly = false;
    nameInput.readOnly = false;
    codeInput.required = false;
    codeInput.value = "";
    showStatus("Телефон нөмірін өзгертіп, жаңа код сұрата аласыз.");
    phoneInput.focus();
  });

  signOutButton.addEventListener("click", async () => {
    try {
      await signOut(auth);
      showStatus("Аккаунттан шықтыңыз.");
    } catch (error) {
      showStatus(friendlyError(error), "error");
    }
  });

  onAuthStateChanged(auth, (user) => {
    signOutButton.hidden = !user;
    if (user && !confirmation) {
      showStatus(`Сіз жүйеге кірдіңіз: ${user.displayName || user.phoneNumber}.`, "success");
    }
  });
  } catch {
    showStatus("SMS қызметіне қосыла алмады. Интернетті және Firebase баптауын тексеріңіз.", "error");
    sendButton.disabled = true;
  }
}
