import { parseArgs } from "./cli";
import { BroadcastClient } from "./client";
import { BroadcastServer } from "./server";

const command = parseArgs();
if (command.status == "start") {
  const broadcastServer = new BroadcastServer(command.port);
}
if (command.status == "connect") {
  const client = new BroadcastClient(command.url);
  client.connect();
}
