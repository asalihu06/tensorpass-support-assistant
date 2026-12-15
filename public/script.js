
const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const chatMessages = document.getElementById("chat-messages");
const sendButton = document.getElementById("send-button");
const suggestions = document.querySelectorAll(".suggestion");

// Display a message
function displayMessage(message, sender) {
  const messageElement = document.createElement("div");

  messageElement.classList.add("message", sender);
  messageElement.textContent = message;

  chatMessages.appendChild(messageElement);

  // Scroll to the latest message
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Handle user questions
function handleQuestion(question) {
  if (!question.trim()) return;

  displayMessage(question, "user");

  userInput.value = "";

  // Temporary response until AI Connect is integrated
  setTimeout(() => {
    displayMessage(
      "Thanks for your question. Our TensorPass support assistant is being set up. Please try again shortly.",
      "assistant"
    );
  }, 700);
}

// Handle form submission
chatForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const question = userInput.value.trim();

  if (!question) return;

  handleQuestion(question);
});

// Handle suggested questions
suggestions.forEach((suggestion) => {
  suggestion.addEventListener("click", () => {
    handleQuestion(suggestion.textContent);
  });
});
