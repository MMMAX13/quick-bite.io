function showDetails(title, description) {
    alert(title + ": " + description);
}

const regForm = document.getElementById('registrationForm');

if (regForm) {
    regForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.getElementById('userName').value;
        const email = document.getElementById('userEmail').value;
        const event = document.getElementById('eventSelect').value;

        const receipt = document.createElement('div');
        receipt.className = "alert alert-info border-2";

        receipt.innerHTML = "<h4>Registration Successful!</h4><hr>" +
            "<p><strong>Attendee:</strong> " + name + "</p>" +
            "<p><strong>Confirmation sent to:</strong> " + email + "</p>" +
            "<p><strong>Event:</strong> " + event + "</p>";

        const container = document.getElementById('receiptContainer');
        container.innerHTML = '';
        container.appendChild(receipt);

        regForm.reset();
    });
}