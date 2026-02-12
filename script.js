const modal = document.getElementById("myModal");
const openModalBtn = document.getElementById("openModalBtn");
const closeModalBtn = document.getElementsByClassName("close")[0];
const closeBtn = document.getElementById("closeBtn");

openModalBtn.onclick = function () {
    modal.style.display = "flex";
}

closeModalBtn.onclick = function () {
    modal.style.display = "none";
}

closeBtn.onclick = function () {
    modal.style.display = "none";
}
window.onclick = function (event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}


// Service costs mapping
const serviceCosts = {
    "Eyebrow Shaping": "Rs.50/- ",
    "Facial": "Rs.500/- ",
    "Clean-Up": "Rs.350/- to Rs.1250/- ",
    "Waxing": "Rs.300/- "
};

// Show modal on page load
window.onload = function () {
    // Set current year in footer
    document.getElementById('currentYear').textContent = new Date().getFullYear();
};

// Form submission to WhatsApp
document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    const service = document.getElementById('serviceType').value;
    const cost = serviceCosts[service] || 'N/A';

    // Construct WhatsApp message including cost
    const message = `New Beautician Request:\nName: ${name}\nPhone: ${phone}\nAddress: ${address}\nService: ${service}\nEstimated Cost: ${cost}`;
    const whatsappUrl = `https://wa.me/+919167443268?text=${encodeURIComponent(message)}`; // Replace 1234567890 with your number

    // Open WhatsApp
    window.open(whatsappUrl, '_blank');

    // Clear form
    this.reset();
    document.getElementById('serviceCostDisplay').textContent = 'Service Cost: Select a service to see the cost.';
});