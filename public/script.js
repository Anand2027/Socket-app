// Server ke saath real-time connection banao.
const socket = io();

// Har browser tab ki apni unique ID hogi.
const clientId = crypto.randomUUID();

const messageForm = document.querySelector("#message-form");
const messageInput = document.querySelector("#message-input");
const usernameInput = document.querySelector("#username");
const messagesContainer = document.querySelector("#messages");

messageForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const username = usernameInput.value.trim() || "Anonymous";
  const message = messageInput.value.trim();

  if (message === "") {
    return;
  }

  const messageData = {
    username: username,
    message: message,
    senderId: clientId,
  };

  // "send-message" event server ko bhejo.
  socket.emit("send-message", messageData);

  messageInput.value = "";
  messageInput.focus();
});

// Server jab "receive-message" bheje, message screen par dikhao.
socket.on("receive-message", (messageData) => {
  const messageRow = document.createElement("div");
  const messageBubble = document.createElement("div");
  const nameElement = document.createElement("span");
  const textElement = document.createElement("p");

  // Agar senderId meri client ID hai, message right side dikhega.
  const isMyMessage = messageData.senderId === clientId;

  messageRow.className = isMyMessage
    ? "message-row my-message"
    : "message-row other-message";

  messageBubble.className = "message-bubble";
  nameElement.className = "message-name";
  nameElement.textContent = isMyMessage ? "You" : messageData.username;
  textElement.textContent = messageData.message;

  messageBubble.append(nameElement, textElement);
  messageRow.appendChild(messageBubble);
  messagesContainer.appendChild(messageRow);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
});
