const form = document.getElementById("bookingForm");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message");

    try {
        const response = await fetch("/api/bookings", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                phone,
                service
            })
        });

        const result = await response.json();

        message.textContent = result.message;

        if (response.ok) {
            form.reset();
        }
    } catch (error) {
        message.textContent = "Booking failed. Please try again.";
    }
});