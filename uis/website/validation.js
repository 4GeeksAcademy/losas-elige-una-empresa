const form = document.querySelector("#application-form");
const statusMessage = document.querySelector("#form-status");
const servicesGroup = document.querySelector("#services-group");
const validators = {
  "full-name": (input) => {
    const value = input.value.trim();
    if (!value) return "Escribe tu nombre y apellidos.";
    if (value.length < 2) return "El nombre debe tener al menos 2 caracteres.";
    return "";
  },
  "work-email": (input) => {
    if (!input.value.trim()) return "Escribe tu correo electrónico de contacto.";
    if (!input.validity.valid) return "Introduce un correo válido, por ejemplo nombre@empresa.com.";
    return "";
  },
  phone: (input) => {
    if (!input.value.trim()) return "";
    const digits = input.value.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15 || !input.validity.valid) {
      return "Introduce un teléfono con entre 7 y 15 dígitos; puedes usar +, espacios, paréntesis, puntos o guiones.";
    }
    return "";
  },
  company: (input) => {
    const value = input.value.trim();
    if (!value) return "Escribe el nombre de tu empresa o marca.";
    if (value.length < 2) return "El nombre de empresa debe tener al menos 2 caracteres.";
    return "";
  },
  country: () => "",
  "monthly-orders": (input) => {
    if (!input.value.trim()) return "";
    const value = Number(input.value);
    if (!Number.isFinite(value) || value < 0) return "El volumen debe ser un número igual o mayor que cero.";
    if (!Number.isInteger(value)) return "Indica un número entero de pedidos, sin decimales.";
    return "";
  },
  subject: (input) => input.value.length <= 100 ? "" : "El asunto no puede superar los 100 caracteres.",
  message: (input) => {
    const value = input.value.trim();
    if (!value) return "Cuéntanos brevemente qué necesitas resolver.";
    if (value.length < 10) return "Añade un poco más de contexto (al menos 10 caracteres).";
    if (input.value.length > 1000) return "El mensaje no puede superar los 1000 caracteres.";
    return "";
  },
  consent: (input) => input.checked ? "" : "Debes confirmar que puedes compartir estos datos para enviar la consulta.",
};

function showError(input, message) {
  const error = document.querySelector(`#${input.id}-error`);
  input.setAttribute("aria-invalid", message ? "true" : "false");
  error.textContent = message;
  error.classList.toggle("hidden", !message);
  input.classList.toggle("border-rose-700", Boolean(message));
  input.classList.toggle("focus:border-rose-700", Boolean(message));
  input.classList.toggle("focus:ring-rose-700/20", Boolean(message));
  input.classList.toggle("border-slate-300", !message);
}

function validateField(input) {
  const validate = validators[input.id];
  if (!validate) return true;
  const message = validate(input);
  showError(input, message);
  return !message;
}

function clearStatus() {
  statusMessage.textContent = "";
  statusMessage.classList.add("hidden");
  statusMessage.classList.remove("border-emerald-300", "bg-emerald-50", "text-emerald-900");
}

function validateServices() {
  const error = document.querySelector("#services-error");
  const selected = form.querySelector('input[name="services"]:checked');
  const message = selected ? "" : "Selecciona al menos un servicio de interés.";
  servicesGroup.setAttribute("aria-invalid", message ? "true" : "false");
  error.textContent = message;
  error.classList.toggle("hidden", !message);
  return !message;
}

function focusFirstServiceOption() {
  form.querySelector('input[name="services"]')?.focus();
}

form.addEventListener("input", (event) => {
  const input = event.target;
  if (input.id in validators && input.dataset.touched === "true") validateField(input);
  clearStatus();
});

form.addEventListener("change", (event) => {
  const input = event.target;
  if (input.id in validators) {
    input.dataset.touched = "true";
    validateField(input);
  }
  if (input.name === "services") {
    validateServices();
    clearStatus();
  }
});

form.addEventListener("blur", (event) => {
  const input = event.target;
  if (input.id in validators) {
    input.dataset.touched = "true";
    validateField(input);
  }
}, true);

form.addEventListener("submit", (event) => {
  event.preventDefault();

  // Check the service group first so its required error is shown even when
  // other required fields are still empty.
  const servicesValid = validateServices();
  if (!servicesValid) {
    clearStatus();
    focusFirstServiceOption();
    return;
  }

  const fields = [...form.querySelectorAll("input[id], select[id], textarea[id]")]
    .filter((input) => input.id in validators);
  const valid = fields.map((input) => {
    input.dataset.touched = "true";
    return validateField(input);
  }).every(Boolean);

  if (!valid) {
    clearStatus();
    const firstInvalid = fields.find((input) => input.getAttribute("aria-invalid") === "true");
    firstInvalid?.focus();
    return;
  }

  statusMessage.textContent = "¡Gracias! La validación se completó correctamente. Esta demostración no ha enviado ni guardado tus datos.";
  statusMessage.classList.remove("hidden");
  statusMessage.classList.add("border-emerald-300", "bg-emerald-50", "text-emerald-900");
  statusMessage.focus();
});

form.addEventListener("reset", () => {
  window.setTimeout(() => {
    for (const input of form.querySelectorAll("input[id], select[id], textarea[id]")) {
      if (input.id in validators) {
        input.dataset.touched = "false";
        showError(input, "");
      }
    }
    document.querySelector("#services-error").textContent = "";
    document.querySelector("#services-error").classList.add("hidden");
    servicesGroup.setAttribute("aria-invalid", "false");
    clearStatus();
  }, 0);
});
