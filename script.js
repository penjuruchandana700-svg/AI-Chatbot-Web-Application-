
const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const typing = document.getElementById("typing");
const clearBtn = document.getElementById("clearBtn");

// Add a message to chat
function addMessage(message, className) {

    const messageDiv = document.createElement("div");

    messageDiv.classList.add("message", className);

    // Safe text rendering
    messageDiv.textContent = message;

    chatBox.appendChild(messageDiv);

    chatBox.scrollTop = chatBox.scrollHeight;
}

// Generate chatbot response
function getBotResponse(input) {

    const msg = input.toLowerCase().trim();

    if (/\b(hi|hello|hey)\b/.test(msg)) {
        return "Hello! 👋 How can I help you?";
    }

    else if (msg.includes("your name")) {
        return "I am AI Assistant, your virtual chatbot!";
    }

    else if (msg.includes("how are you")) {
        return "I am doing great! Thanks for asking. 😊";
    }

    else if (msg.includes("what is ai")) {
        return "Artificial Intelligence (AI) is the ability of machines to perform tasks that normally require human intelligence.";
    }

    else if (msg.includes("machine learning")) {
        return "Machine Learning is a branch of AI that allows computers to learn from data and improve their performance.";
    }

    else if (msg.includes("javascript")) {
        return "JavaScript is a programming language used to create interactive websites and web applications.";
    }

    else if (msg.includes("html")) {
        return "HTML stands for HyperText Markup Language. It is used to structure web pages.";
    }

    else if (msg.includes("css")) {
        return "CSS stands for Cascading Style Sheets. It is used to design and style web pages.";
    }

    else if (msg.includes("project")) {
        return "This is an AI Chatbot Web Application developed using HTML, CSS and JavaScript.";
    }

    else if (msg.includes("help")) {
        return "Sure! Ask me about AI, HTML, CSS, JavaScript or Machine Learning.";
    }

    else if (msg.includes("thank")) {
        return "You're welcome! 😊 Happy to help.";
    }

    else if (msg.includes("bye")) {
        return "Goodbye! Have a wonderful day. 👋";
    }

    else if (msg.includes("time")) {
        return "Your current system time is " +
            new Date().toLocaleTimeString();
    }

    else if (msg.includes("date")) {
        return "Today's date is " +
            new Date().toLocaleDateString();
    }

    else {
        return "Interesting question! I am a demo chatbot. Please ask me about AI, HTML, CSS, JavaScript or Machine Learning.";
    }
}

// Send message
function sendMessage() {

    const message = userInput.value.trim();

    if (message === "") {
        return;
    }

    addMessage(message, "user-message");

    userInput.value = "";

    typing.style.display = "block";

    sendBtn.disabled = true;

    setTimeout(() => {

        typing.style.display = "none";

        const response = getBotResponse(message);

        addMessage(response, "bot-message");

        sendBtn.disabled = false;

        userInput.focus();

    }, 1000);
}

// Send button click
sendBtn.addEventListener("click", sendMessage);

// Enter key
userInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});

// Clear chat
clearBtn.addEventListener("click", function() {

    chatBox.innerHTML = "";

    addMessage(
        "Hello! 👋 Welcome to AI Chatbot. How can I help you?",
        "bot-message"
    );

});
