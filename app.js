import express from "express";
import { Server } from "socket.io";
import http from "http";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const PORT = 5000;
const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, './frontend')));


io.on("connection", (socket) => {
     console.log("user is Connected", socket.id);

     socket.on("disconnect", () => {
          console.log("user is Disconnected", socket.id);   
     });
});


server.listen(PORT, (err) => {
     if(err){
          console.log(err);
          return;
     }

     console.log("Server is Running!");
});