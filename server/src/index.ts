import http from "http";
import SocketService from "./services/socket.js";


// functional approach
// const app = express();
// const server = createServer(app);
// const io = new Server(server);
// export default io

async function init() {
  const socketService = new SocketService();

  const httpServer = http.createServer();
  const PORT = process.env.PORT ? process.env.PORT : 8000;

  socketService.io.attach(httpServer);  

  httpServer.listen(PORT, () =>
    console.log(`HTTP Server started at PORT:${PORT}`)
  );

  socketService.iniitListeners();
}

init();
