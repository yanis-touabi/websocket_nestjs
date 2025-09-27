import { OnModuleInit } from '@nestjs/common';
import {
  MessageBody,
  SubscribeMessage,
  // SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway()
export class ChatGateway implements OnModuleInit {
  @WebSocketServer()
  server: Server;

  onModuleInit() {
    this.server.on('connection', (client) => {
      console.log('client connected: ', client.id);
    });
  }

  @SubscribeMessage('newSentMessage')
  handleEvent(@MessageBody() message: string) {
    this.server.emit('newSentMessage', message);
  }

  @SubscribeMessage('sentSingleClient')
  sentSingleClient(
    @MessageBody() data: { targetClientId: string; message: string },
  ) {
    // const targetClient = this.server.sockets.sockets.get(
    //   data.targetClientId,
    // );

    // if (targetClient) {
    //   targetClient.emit('sentSingleClient', data.message);
    // } else {
    //   // Optional: handle the case when the client doesn't exist
    //   console.warn(`Client with id ${data.targetClientId} not found`);
    // }

    this.server
      .to(data.targetClientId)
      .emit('sentSingleClient', data.message);
  }
}
