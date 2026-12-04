import WebSocket from '../../../dc/squareup/okhttp3/WebSocket';
import ByteString from '../../../dc/squareup/okio/ByteString';
import Throwable from '../../../java/lang/Throwable';
import Response from '../../../dc/squareup/okhttp3/Response';
import Class from '../../../java/lang/Class';
export default class WebSocketListener {
    public static class: Class<WebSocketListener>;
    public constructor();
    public onClosed(param0: WebSocket, param1: number, param2: string): void;
    public onClosing(param0: WebSocket, param1: number, param2: string): void;
    public onMessage(param0: WebSocket, param1: ByteString): void;
    public onMessage(param0: WebSocket, param1: string): void;
    public onOpen(param0: WebSocket, param1: Response): void;
    public onFailure(param0: WebSocket, param1: Throwable, param2: Response): void;
}
