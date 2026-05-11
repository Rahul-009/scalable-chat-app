import {Server} from 'socket.io'
import {Redis} from "ioredis";

const pub = new Redis({
  host: "localhost",
  port: 6379,
  username: "default",
  password: "",
});

const sub = new Redis({
  host: "localhost",
  port: 6379,
  username: "default",
  password: "",
});

class SocketService {
    private _io: Server;

    constructor() {
        console.log("Init Socket Service")
        this._io = new Server({
                cors: {
                    allowedHeaders: ["*"],
                    origin: "*",
                }
        });
        sub.subscribe("MESSAGES");
    }

    public iniitListeners(){
        const io = this.io;
        console.log("Init Socket Listeners...")

        io.on("connection", socket => {
            console.log("New socket connected", socket.id)
            socket.on("event:message", async ({message}:{message:string}) => {
                console.log("New massage recv.", message)
                // publish message to redis
                await pub.publish('MESSAGES', JSON.stringify({message}))
            })
        })

        sub.on("message", async (channel, message) => {
            if(channel === "MESSAGES"){
                console.log("New message from redis", message)
                io.emit("message", message)
                console.log("Message produced to kafka broker")
            }
        })
    }


    get io(){
        return this._io;
    }
}
        
export default SocketService;
        