function openLogin() { window.location.href = "login.html"; }
function openBoarding() { window.location.href = "find-boarding.html"; }

// Link only the Sarasavi Uyana listing on the find-boarding page.
if (location.pathname.split('/').pop() === 'find-boarding.html') {
  document.addEventListener('click', function (event) {
    const card = event.target.closest('.boarding-card, .boarding-item, .property-card, article');
    if (card && /Sarasavi Uyana/i.test(card.textContent)) {
      event.preventDefault();
      location.href = 'details.html';
    }
  });
}
