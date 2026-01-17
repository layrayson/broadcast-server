import { createServer } from "http";
import { Server, Socket } from "socket.io";
import { OnDisConnectData, OnMessageData } from "./types";

interface ClientInfo {
  id: string;
  createdAt: Date;
  username?: string;
}

export class BroadcastServer {
  private io: Server;
  private httpServer: ReturnType<typeof createServer>;
  private clients: Map<string, ClientInfo> = new Map();
  private port: number;

  constructor(port: number = 8080) {
    this.port = port;
    this.httpServer = createServer();

    this.io = new Server(this.httpServer, {
      cors: {
        origin: "*",
        methods: ["GET", "POST"],
      },
    });

    this.setupServer();
  }

  private setupServer() {
    this.io.on("connection", (socket) => {
      this.handleSocketConnection(socket);
    });

    this.httpServer.listen(this.port, () => {
      console.log(`✅ Server is running on http://localhost:${this.port}`);
      console.log("Waiting for clients to connect...\n");
    });
  }

  private i = 0;

  private handleSocketConnection(socket: Socket) {
    const clientId = socket.id;

    const client: ClientInfo = {
      id: clientId,
      createdAt: new Date(),
    };

    this.clients.set(clientId, client);

    console.log(`${clientId} joined`);

    socket.on("message", (data) => this.handleMessage(data));
    socket.on("disconnect", (reason) => {
      this.handleDisConnect(socket, reason);
    });
    socket.on("error", (error: Error) => {
      console.error(`❌ Error from client ${clientId}:`, error.message);
    });
  }

  private handleMessage(data: OnMessageData) {
    this.io.emit("message", {
      ...data,
      timestamp: data.createdAt,
    });
  }
  private handleDisConnect(socket: Socket, reason: string) {
    const clientId = socket.id;

    this.clients.delete(clientId);

    this.io.emit("user-left", {
      text: `${clientId} left at ${new Date()}`,
      reason,
    });
  }
}
