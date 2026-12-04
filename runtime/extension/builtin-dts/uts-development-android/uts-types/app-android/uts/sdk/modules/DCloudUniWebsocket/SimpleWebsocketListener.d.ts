import Throwable from '../../../../java/lang/Throwable';
import WebSocketManagerListener from '../../../../uts/sdk/modules/DCloudUniWebsocket/WebSocketManagerListener';
import WebsockerClient from '../../../../uts/sdk/modules/DCloudUniWebsocket/WebsockerClient';
import Looper from '../../../../android/os/Looper';
import Class from '../../../../java/lang/Class';
import WebsocketDelegate from '../../../../uts/sdk/modules/DCloudUniWebsocket/WebsocketDelegate';
export default class SimpleWebsocketListener extends okhttp3.WebSocketListener {
    public static class: Class<SimpleWebsocketListener>;
    public constructor(param0: WebSocketManagerListener, param1: WebsocketDelegate, param2: WebsockerClient);
    public onMessage(param0: okhttp3.WebSocket, param1: okio.ByteString): void;
    public onClosing(param0: okhttp3.WebSocket, param1: number, param2: string): void;
    public onFailure(param0: okhttp3.WebSocket, param1: Throwable, param2: okhttp3.Response | undefined): void;
    public onMessage(param0: okhttp3.WebSocket, param1: string): void;
    public onOpen(param0: okhttp3.WebSocket, param1: okhttp3.Response): void;
    public onClosed(param0: okhttp3.WebSocket, param1: number, param2: string): void;
}
