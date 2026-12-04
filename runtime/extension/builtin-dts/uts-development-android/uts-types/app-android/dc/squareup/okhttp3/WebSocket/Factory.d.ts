import WebSocket from '../../../../dc/squareup/okhttp3/WebSocket';
import WebSocketListener from '../../../../dc/squareup/okhttp3/WebSocketListener';
import Request from '../../../../dc/squareup/okhttp3/Request';
import Class from '../../../../java/lang/Class';
export default interface Factory {
    newWebSocket(param0: Request, param1: WebSocketListener): WebSocket;
}
