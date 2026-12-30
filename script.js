// WhatsApp Clone - JavaScript

document.addEventListener("DOMContentLoaded", function () {

    const messageInput = document.getElementById("messageInput");
    const sendButton = document.getElementById("sendButton");
    const chatMessages = document.getElementById("chatMessages");
    const chatList = document.getElementById("chatList");
    const searchInput = document.getElementById("searchInput");
    const chatName = document.getElementById("chatName");
    const newChatButton = document.getElementById("newChatButton");

    let currentChat = "Ali";

    // Send Message
    function sendMessage() {

        const message = messageInput.value.trim();

        if (message === "") {
            return;
        }

        const messageElement = document.createElement("div");
        messageElement.className = "message sent";

        const textElement = document.createElement("p");
        textElement.textContent = message;

        const timeElement = document.createElement("small");

        timeElement.textContent = new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });

        messageElement.appendChild(textElement);
        messageElement.appendChild(timeElement);

        chatMessages.appendChild(messageElement);

        messageInput.value = "";

        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Send Button
    sendButton.addEventListener("click", sendMessage);

    // Enter Key
    messageInput.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {
            sendMessage();
        }

    });

    // Search Contacts
    searchInput.addEventListener("input", function () {

        const searchText = searchInput.value.toLowerCase();

        const contacts = chatList.querySelectorAll(".contact");

        contacts.forEach(function (contact) {

            const name = contact.textContent.toLowerCase();

            contact.style.display = name.includes(searchText)
                ? "flex"
                : "none";

        });

    });

    // Select Contact
    chatList.addEventListener("click", function (event) {

        const contact = event.target.closest(".contact");

        if (!contact) {
            return;
        }

        const name = contact.querySelector("h3");

        if (!name) {
            return;
        }

        currentChat = name.textContent;

        chatName.textContent = currentChat;

        // Clear previous chat messages
        chatMessages.innerHTML = "";

    });

    // Create New Chat
    newChatButton.addEventListener("click", function () {

        const name = prompt("Enter contact name:");

        if (!name || name.trim() === "") {
            return;
        }

        const contactName = name.trim();

        const contact = document.createElement("div");
        contact.className = "contact";

        const avatar = document.createElement("div");
        avatar.className = "avatar";
        avatar.textContent = contactName.charAt(0).toUpperCase();

        const info = document.createElement("div");
        info.className = "contact-info";

        const heading = document.createElement("h3");
        heading.textContent = contactName;

        const preview = document.createElement("p");
        preview.textContent = "Start a conversation";

        info.appendChild(heading);
        info.appendChild(preview);

        contact.appendChild(avatar);
        contact.appendChild(info);

        chatList.prepend(contact);

        currentChat = contactName;
        chatName.textContent = currentChat;
        chatMessages.innerHTML = "";

    });

    console.log("WhatsApp Clone loaded successfully!");

});