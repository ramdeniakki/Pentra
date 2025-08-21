import { jwt, JwtPayload } from 'jsonwebtoken';
import { WebSocketServer } from "ws";
import { JWT_SCRET } from './config';

const wss = new WebSocketServer({port:8080});
wss.on('connection',function connection(ws,request){
    const url =request.url;
    if(!url){
        return
    }

    const queryparam = new URLSearchParams(url.split('?')[1]);
    const token =queryparam.get('token');
    const decode = jwt.verfiy(token,JWT_SCRET)

// @ts-ignore
    if(!decoded || !(decoded as JwtPayload).userId){
        ws.close();
        return;
    }
    ws.on('message',function message(data){
        ws.send('Pong');
    })
})
