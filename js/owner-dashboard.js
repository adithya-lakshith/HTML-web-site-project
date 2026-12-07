

        function approve(button) {
            let row = button.parentElement.parentElement;
            let status = row.querySelector(".status");
            status.textContent = "Approved";
            status.className = "status approved";
            row.querySelectorAll("button").forEach(btn => {
                btn.remove();
            });
            updatePending();
        }

        function decline(button) {
            let row = button.parentElement.parentElement;
            let status = row.querySelector(".status");
            status.textContent = "Declined";
            status.className = "status declined";
            row.querySelectorAll("button").forEach(btn => {
                btn.remove();
            });
            updatePending();

        }

        function sub(){
            event.preventDefault();
            alert("Property details submitted successfully!");
        }

    
/*document.querySelector('[data-uni-event="1"]').addEventListener("click", function(event) { openLogin(); });
document.querySelector('[data-uni-event="2"]').addEventListener("click", function(event) { approve(this); });
document.querySelector('[data-uni-event="3"]').addEventListener("click", function(event) { decline(this); });
document.querySelector('[data-uni-event="4"]').addEventListener("click", function(event) { approve(this); });
document.querySelector('[data-uni-event="5"]').addEventListener("click", function(event) { decline(this); });
document.querySelector('[data-uni-event="6"]').addEventListener("click", function(event) { sub(); });