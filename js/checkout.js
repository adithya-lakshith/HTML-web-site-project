const methodButtons = document.querySelectorAll(".method");
const cardFields = document.getElementById("cardFields");
const otherFields = document.getElementById("otherFields");
const methodInfo = document.getElementById("methodInfo");
const paymentForm = document.getElementById("paymentForm");
const formMessage = document.getElementById("formMessage");

let selectedMethod = "card";

const methodMessages = {
  qr: "Use your banking app or FriMi to scan the payment QR code. This sample page does not generate a real QR code.",
  bank: "Transfer the amount to the boarding provider’s bank account. Add your transaction reference below. This sample page does not process transfers."
};

methodButtons.forEach((button) => {
  button.addEventListener("click", () => {
    methodButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    selectedMethod = button.dataset.method;
    const isCard = selectedMethod === "card";

    cardFields.hidden = !isCard;
    otherFields.hidden = isCard;
    methodInfo.textContent = methodMessages[selectedMethod] || "";
    formMessage.textContent = "";
    formMessage.className = "form-message";
  });
});

// Add spaces to the card number for easier reading (demo UI only).
document.getElementById("cardNumber").addEventListener("input", (event) => {
  const digits = event.target.value.replace(/\D/g, "").slice(0, 16);
  event.target.value = digits.replace(/(.{4})/g, "$1 ").trim();
});

document.getElementById("expiry").addEventListener("input", (event) => {
  let value = event.target.value.replace(/\D/g, "").slice(0, 4);
  if (value.length > 2) value = value.slice(0, 2) + "/" + value.slice(2);
  event.target.value = value;
});

paymentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (selectedMethod === "card") {
    const name = document.getElementById("cardName").value.trim();
    const number = document.getElementById("cardNumber").value.replace(/\s/g, "");
    const expiry = document.getElementById("expiry").value.trim();
    const cvv = document.getElementById("cvv").value.trim();

    if (!name || !number || !expiry || !cvv) {
      showMessage("Please fill in all card details.", "error");
      return;
    }

    if (!/^\d{16}$/.test(number)) {
      showMessage("Please enter a valid 16-digit card number.", "error");
      return;
    }

    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
      showMessage("Enter the expiry date in MM/YY format.", "error");
      return;
    }

    if (!/^\d{3,4}$/.test(cvv)) {
      showMessage("Please enter a valid 3 or 4 digit CVV.", "error");
      return;
    }
  }

  const payButton = paymentForm.querySelector('.pay-button');
  if (payButton.disabled) return;
  payButton.disabled = true;
  payButton.classList.add('payment-processing');
  payButton.textContent = 'Processing demo payment...';
  paymentForm.setAttribute('aria-busy', 'true');
  showMessage('Please wait — redirecting to your student portal.', 'success');
  window.setTimeout(() => { window.location.href = 'student-portal.html'; }, 1800);
});

function showMessage(message, type) {
  formMessage.textContent = message;
  formMessage.className = "form-message " + type;
}

document.querySelector('[data-uni-event="1"]').addEventListener("click", function(event) { openLogin(); });