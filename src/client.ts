import { io, Socket } from "socket.io-client";
import * as readline from "readline";
import { OnMessageData } from "./types";

export class BroadcastClient {
  private socket: Socket | null = null;
  private url: string;
  private clientId: string = "";
  private rl: readline.Interface;

  constructor(url: string = "http://localhost:8080") {
    this.url = url;
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
  }

  public connect() {
    this.socket = io(this.url, {
      reconnection: true, // Auto-reconnect
      reconnectionDelay: 1000, // Wait 1s before reconnecting
      reconnectionAttempts: 5, // Try 5 times
    });

    this.startInputLoop();
    this.socket.on("message", (data: OnMessageData) => {
      console.log(JSON.stringify(data));
    });
    this.socket.on("disconnect", (reason: string) => {
      this.handleDisconnect(reason);
    });
  }

  private startInputLoop(): void {
    this.showPrompt();

    this.rl.on("line", (input: string) => {
      const trimmed = input.trim();

      if (trimmed === "") {
        this.showPrompt();
        return;
      }

      // Handle special commands
      if (
        trimmed.toLowerCase() === "/quit" ||
        trimmed.toLowerCase() === "/exit"
      ) {
        this.disconnect();
        return;
      }

      if (trimmed.toLowerCase() === "/help") {
        this.showHelp();
        this.showPrompt();
        return;
      }

      // Send message to server
      this.sendMessage(trimmed);
      this.showPrompt();
    });
  }

  public sendMessage(text: string) {
    if (this.socket && this.socket.connected) {
      // Emit 'message' event to server
      this.socket?.emit("message", {
        text,
        createdAt: new Date(),
        user: this.socket.id,
      });
    } else {
      console.log("❌ Not connected to server");
    }
  }
  private showPrompt(): void {
    const displayName = this.socket?.id || "You";
    process.stdout.write(`${displayName}: `);
  }

  private showHelp(): void {
    console.log("\n📖 Available commands:");
    console.log("  /help           - Show this help message");
    console.log("  /name <name>    - Change your username");
    console.log("  /quit or /exit  - Disconnect and exit");
    console.log(
      "\nJust type a message and press Enter to broadcast it to all clients.\n"
    );
  }
  private handleDisconnect(reason: string): void {
    console.log(`\n🔌 Disconnected: ${reason}`);

    if (reason === "io server disconnect") {
      // Server disconnected us, don't try to reconnect
      this.cleanup();
    } else {
      console.log("🔄 Attempting to reconnect...");
    }
  }
  public disconnect(): void {
    console.log("\n👋 Disconnecting...");

    if (this.socket) {
      this.socket.disconnect();
    }

    this.cleanup();
  }

  private cleanup(): void {
    if (this.rl) {
      this.rl.close();
    }

    process.exit(0);
  }
}
