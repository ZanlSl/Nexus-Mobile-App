import { createServer } from "http";
import { createApp } from "./loaders/express";
import { initSocket } from "./loaders/socket";
import { config } from "./config";

const app = createApp();
const server = createServer(app);
initSocket(server);

server.listen(config.port, () => {
  console.log(`🚀 Server listening on port ${config.port}`);
});
