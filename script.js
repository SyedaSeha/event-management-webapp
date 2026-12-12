
// Initial Events
let events = [
    {
        id: 1,
        name: "Tech Innovation Conference",
        date: "2027-01-15",
        description: "A conference about modern technology and innovation."
    },
    {
        id: 2,
        name: "Music Festival",
        date: "2027-02-20",
        description: "Enjoy live music performances and entertainment."
    },
    {
        id: 3,
        name: "Web Development Workshop",
        date: "2026-11-10",
        description: "Learn HTML, CSS and JavaScript basics."
    }
];

// Get HTML Elements
const eventList = document.getElementById("eventList");
const eventForm = document.getElementById("eventForm");
const searchInput = document.getElementById("searchInput");
const message = document.getElementById("message");

// Convert date into local date
function getToday() {
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    return today;
}

// Display Events
function displayEvents(eventArray = events) {

    eventList.innerHTML = "";

    if (eventArray.length === 0) {
        eventList.innerHTML = "<p>No events found.</p>";
        return;
    }

    eventArray.forEach(function(event) {

        const card = document.createElement("div");

        card.className = "event-card";

        const eventDate = new Date(event.date + "T00:00:00");

        // Highlight past events
        if (eventDate < getToday()) {
            card.classList.add("past");
        }

        card.innerHTML = `
            <h3>${escapeHTML(event.name)}</h3>
            <p><strong>Date:</strong> ${event.date}</p>
            <p>${escapeHTML(event.description)}</p>
            <button class="delete-btn" data-id="${event.id}">
                Delete Event
            </button>
        `;

        eventList.appendChild(card);

    });

}

// Prevent HTML injection in user-entered text
function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function(character) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}

// Sort Events by Date
function sortEvents() {

    events.sort(function(a, b) {
        return a.date.localeCompare(b.date);
    });

}

// Add New Event
eventForm.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("eventName").value.trim();
    const date = document.getElementById("eventDate").value;
    const description = document.getElementById("eventDescription").value.trim();

    // Form Validation
    if (!name || !date || !description) {

        message.textContent = "Warning! Please fill in all fields.";
        message.style.color = "red";

        return;
    }

    // Create New Event
    const newEvent = {
        id: Date.now(),
        name: name,
        date: date,
        description: description
    };

    events.push(newEvent);

    // Sort after adding
    sortEvents();

    displayEvents();

    eventForm.reset();

    message.textContent = "Event added successfully!";
    message.style.color = "green";

});

// Delete Event
eventList.addEventListener("click", function(e) {

    if (e.target.classList.contains("delete-btn")) {

        const eventId = Number(e.target.dataset.id);

        events = events.filter(function(event) {
            return event.id !== eventId;
        });

        displayEvents();

    }

});

// Search Events by Name or Date
searchInput.addEventListener("input", function() {

    const searchText = searchInput.value.toLowerCase().trim();

    const filteredEvents = events.filter(function(event) {

        return event.name.toLowerCase().includes(searchText) ||
               event.date.includes(searchText);

    });

    displayEvents(filteredEvents);

});

// Initial Display
sortEvents();
displayEvents();
