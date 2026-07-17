const input = document.getElementById("messageInput");
const button = document.getElementById("sendButton");
const reply = document.getElementById("messages");

function addMessage(text, sender) {
    const div = document.createElement("div");

    div.classList.add("message");

    if (sender === "user") {
        div.classList.add("user");
    } else {
        div.classList.add("bot");
    }

    div.textContent = text;

    messages.appendChild(div);

    messages.scrollTop = messages.scrollHeight;
}

async function sendMessage() {
    const message = input.value.trim();

    if (message === "") return;

    addMessage(message, "user");

    const response = await fetch("/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            message
        })
    });

    const data = await response.json();

    addMessage(data.reply, "bot");

    input.value = "";
    input.focus();
}

button.addEventListener("click", sendMessage);

input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        sendMessage();
    }
});