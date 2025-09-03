const passwordInput = document.getElementById("password");

const lengthRequirement = document.getElementById("length");
const uppercaseRequirement = document.getElementById("uppercase");
const lowercaseRequirement = document.getElementById("lowercase");
const numberRequirement = document.getElementById("number");
const symbolRequirement = document.getElementById("symbol");

const strengthText = document.getElementById("strength-text");

passwordInput.addEventListener("input", () => {
  const password = passwordInput.value;

  // Requisitos
  const hasLength = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSymbol = /[^A-Za-z0-9]/.test(password);

  toggleClass(lengthRequirement, hasLength);
  toggleClass(uppercaseRequirement, hasUpper);
  toggleClass(lowercaseRequirement, hasLower);
  toggleClass(numberRequirement, hasNumber);
  toggleClass(symbolRequirement, hasSymbol);

  // Nível da força da senha
  const score = [hasLength, hasUpper, hasLower, hasNumber, hasSymbol].filter(Boolean).length;

  switch (score) {
    case 0:
    case 1:
    case 2:
      strengthText.textContent = "Fraca";
      strengthText.style.color = "red";
      break;
    case 3:
    case 4:
      strengthText.textContent = "Média";
      strengthText.style.color = "orange";
      break;
    case 5:
      strengthText.textContent = "Forte";
      strengthText.style.color = "green";
      break;
  }
});

function toggleClass(element, condition) {
  if (condition) {
    element.classList.add("valid");
  } else {
    element.classList.remove("valid");
  }
}
