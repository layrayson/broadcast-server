# Broadcast Server

A real-time WebSocket broadcast server built with Socket.IO and TypeScript.

**Project:** https://roadmap.sh/projects/broadcast-server

---

## Installation

```bash
npm install
npm run build
npm link
```

---

## Usage

### Start Server

```bash
broadcast-server start 8080
```

### Connect Client

```bash
broadcast-server connect
```

---

## Commands

### Server

```bash
broadcast-server start [port]          # Start server (default: 8080)
broadcast-server start --port [port]   # Start with named argument
```

### Client

```bash
broadcast-server connect                # Connect to localhost:8080
broadcast-server connect [url]          # Connect to custom URL
broadcast-server connect --url [url]    # Connect with named argument
```

### Help

```bash
broadcast-server help
```

---

## Client Commands

While connected:

- `/help` - Show help message
- `/name <username>` - Change your username
- `/quit` or `/exit` - Disconnect and exit

---

## Example

**Terminal 1 - Server:**

```bash
$ broadcast-server start 8080
🚀 Starting broadcast server on port 8080...
✅ Server is running on http://localhost:8080
```

**Terminal 2 - Client 1:**

```bash
$ broadcast-server connect
Enter your username: Alice
Alice: Hello everyone!
```

**Terminal 3 - Client 2:**

```bash
$ broadcast-server connect
Enter your username: Bob
Bob: Hi Alice!
```

---

## Development

```bash
npm run dev:server    # Run server with hot reload
npm run dev:client    # Run client with hot reload
```

---

## Tech Stack

- Node.js
- TypeScript
- Socket.IO
- Readline
