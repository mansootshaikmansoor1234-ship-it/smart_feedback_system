let allFeedback = JSON.parse(localStorage.getItem("allFeedback")) || [];

// Load dynamic questions
function loadQuestions() {
    let category = document.getElementById("category").value;
    let qDiv = document.getElementById("questions");

    if (category === "website") {
        qDiv.innerHTML = `
            <label>Is the website easy to use?</label><br>
            <input type="radio" name="q1" value="Yes"> Yes
            <input type="radio" name="q1" value="No"> No
        `;
    }
    else if (category === "service") {
        qDiv.innerHTML = `
            <label>Rate our service:</label>
            <select id="serviceRate">
                <option>Excellent</option>
                <option>Good</option>
                <option>Bad</option>
            </select>
        `;
    }
    else if (category === "support") {
        qDiv.innerHTML = `
            <label>Support response:</label><br>
            <input type="checkbox" value="Fast"> Fast
            <input type="checkbox" value="Average"> Average
            <input type="checkbox" value="Slow"> Slow
        `;
    } else {
        qDiv.innerHTML = "";
    }
}

// Submit form
document.getElementById("form").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let category = document.getElementById("category").value;
    let message = document.getElementById("message").value.trim();

    let error = document.getElementById("error");
    let success = document.getElementById("success");
    let popup = document.getElementById("popup");

    error.innerText = "";
    success.innerText = "";

    // Validation
    if (!name || !email || !category) {
        error.innerText = "Fill all required fields!";
        return;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        error.innerText = "Invalid email!";
        return;
    }

    let data = {
        name,
        email,
        category,
        message,
        time: new Date().toLocaleString()
    };

    // Save data
    allFeedback.push(data);
    localStorage.setItem("allFeedback", JSON.stringify(allFeedback));

    // ✅ SUCCESS MESSAGE
    success.innerText = "🎉 Feedback submitted successfully!";

    // ✅ POPUP
    popup.style.display = "block";
    setTimeout(() => {
        popup.style.display = "none";
    }, 3000);

    displayData();
    this.reset();
});

// Display history
function displayData() {
    let history = document.getElementById("history");
    history.innerHTML = "";

    allFeedback.forEach(f => {
        history.innerHTML += `
            <div class="card">
                <b>${f.name}</b> (${f.category})<br>
                ${f.message}<br>
                <small>${f.time}</small>
            </div>
        `;
    });
}
displayData();

// Search
function searchData() {
    let value = document.getElementById("search").value.toLowerCase();
    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        card.style.display = card.innerText.toLowerCase().includes(value) ? "block" : "none";
    });
}

// Dark mode
function toggleDarkMode() {
    document.body.classList.toggle("dark");
}

// Export JSON
function exportData() {
    let dataStr = JSON.stringify(allFeedback);
    let blob = new Blob([dataStr], {type: "application/json"});
    let url = URL.createObjectURL(blob);

    let a = document.createElement("a");
    a.href = url;
    a.download = "feedback.json";
    a.click();
}