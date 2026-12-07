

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
            preventDefault();
            alert("Property details submitted successfully!");
        }

    
        function openLogin() {
            window.location.href = "login.html"
        }
