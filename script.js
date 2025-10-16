// Seletores
const form = document.getElementById("form-endereco");
const cepEl = document.getElementById("cep");
const ufEl = document.getElementById("uf");
const logradouroEl = document.getElementById("logradouro");
const numeroEl = document.getElementById("numero");

// ===== Máscaras e comportamentos em tempo real =====

// CEP: máscara 00000-000 enquanto digita
cepEl.addEventListener("input", () => {
  const onlyDigits = cepEl.value.replace(/\D/g, "").slice(0, 8); // no máx 8 dígitos
  let masked = onlyDigits;
  if (onlyDigits.length > 5) {
    masked = `${onlyDigits.slice(0, 5)}-${onlyDigits.slice(5)}`;
  }
  cepEl.value = masked;
});

// UF: sempre maiúsculo
ufEl.addEventListener("input", () => {
  ufEl.value = ufEl.value.toUpperCase().slice(0, 2);
});

// Número: só dígitos
numeroEl.addEventListener("input", () => {
  numeroEl.value = numeroEl.value.replace(/\D/g, "");
});

// ===== Validações =====
function validarCEP(valor) {
  // Regex com grupos (00000-000)
  const cepRegex = /^(\d{5})-(\d{3})$/;
  return cepRegex.test(valor);
}

function validarUF(valor) {
  // Apenas 2 letras maiúsculas
  const ufRegex = /^[A-Z]{2}$/;
  return ufRegex.test(valor);
}

function validarLogradouro(valor) {
  return typeof valor === "string" && valor.trim().length >= 5;
}

function validarNumero(valor) {
  // somente dígitos e pelo menos 1
  return /^\d+$/.test(valor);
}

// ===== Submit =====
form.addEventListener("submit", (e) => {
  e.preventDefault(); // controle total do envio

  const errors = [];

  // Coleta de valores
  const cep = cepEl.value.trim();
  const uf = ufEl.value.trim();
  const logradouro = logradouroEl.value.trim();
  const numero = numeroEl.value.trim();
  const complemento = document.getElementById("complemento")?.value ?? "";

  // Validações de obrigatórios
  if (!cep) errors.push("CEP é obrigatório.");
  if (!logradouro) errors.push("Logradouro é obrigatório.");
  if (!numero) errors.push("Número é obrigatório.");
  if (!uf) errors.push("UF é obrigatória.");

  // Validações de formato
  if (cep && !validarCEP(cep)) {
    errors.push("CEP inválido. Use o formato 00000-000.");
  }

  if (logradouro && !validarLogradouro(logradouro)) {
    errors.push("Logradouro deve conter ao menos 5 caracteres.");
  }

  if (numero && !validarNumero(numero)) {
    errors.push("Número deve conter apenas dígitos.");
  }

  if (uf && !validarUF(uf)) {
    errors.push("UF inválida. Use 2 letras maiúsculas (ex.: SP, RJ, MG).");
  }

  // Regras de alerta: um alert para cada campo inválido
  if (errors.length > 0) {
    // Exibe um alert para cada erro (como exigido)
    errors.forEach((msg) => alert(msg));
    return; // impede o envio quando inválido
  }

  // Se chegou aqui, está tudo válido
  alert("Endereço cadastrado com sucesso");

  // Aqui você poderia:
  // - enviar para backend via fetch
  // - resetar o formulário, etc.
  // form.reset();
});
