

        function showTab(activeId) {
            const tabIds = ["booking", "pay", "maintenance", "fav"];
            tabIds.forEach((id) => {
                const element = document.getElementById(id);
                if (element) {
                    element.style.display =
                        id === activeId ? "block" : "none";
                }
            });

            document.querySelectorAll(".tab").forEach((button) => {
                button.classList.toggle(
                    "active",
                    button.dataset.tab === activeId
                );
            });
        }

        function booking() {
            showTab("booking");
        }

        function fav() {
            showTab("fav");
        }

        function pay() {
            showTab("pay");
        }

        function maintence() {
            showTab("maintenance");
        }


        document.addEventListener("DOMContentLoaded", function () {
            booking();
            document.getElementById("maintenanceForm").addEventListener("submit", function (event) {
                event.preventDefault();
                document.getElementById("formMessage").textContent =
                    "Your maintenance request has been submitted successfully!";
                this.reset();
            });
        });
    
document.querySelector('[data-uni-event="1"]').addEventListener("click", function(event) { openLogin(); });
document.querySelector('[data-uni-event="2"]').addEventListener("click", function(event) { booking(); });
document.querySelector('[data-uni-event="3"]').addEventListener("click", function(event) { pay(); });
document.querySelector('[data-uni-event="4"]').addEventListener("click", function(event) { maintence(); });