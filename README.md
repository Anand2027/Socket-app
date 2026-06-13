# Easy Real-Time Chat with Socket.IO

This beginner project uses:

- Node.js: runs JavaScript on the server
- Express: serves the frontend files
- Socket.IO: sends events between browser and server in real time

## Run the project

```powershell
npm install
npm start
```

Open `http://localhost:3000` in two browser tabs.

## Message flow

1. The browser creates a connection with `io()`.
2. The browser sends a `send-message` event.
3. The server receives that event.
4. The server sends a `receive-message` event to every connected browser.
5. Each browser adds the message to its page.

## Important Socket.IO methods

```js
socket.emit("event-name", data);
```

Sends an event.

```js
socket.on("event-name", (data) => {});
```

Listens for an event.

```js
io.emit("event-name", data);
```

Sends an event to every connected user.
