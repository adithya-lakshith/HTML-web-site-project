
    
    
  
document.querySelectorAll(".boarding-item").forEach(card => { card.addEventListener("click", () => { window.location.href = "details.html"; }); });
document.querySelector('[data-uni-event="1"]').addEventListener("click", function(event) { openLogin(); });
document.querySelector('[data-uni-event="2"]').addEventListener("click", function(event) { openBoarding(); });