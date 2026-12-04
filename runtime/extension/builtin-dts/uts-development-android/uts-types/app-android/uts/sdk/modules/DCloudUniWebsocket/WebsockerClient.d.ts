import Companion from '../../../../uts/sdk/modules/DCloudUniWebsocket/WebsockerClient/Companion';
import CloseSocketOptions from '../../../../uts/sdk/modules/DCloudUniWebsocket/CloseSocketOptions';
import ConnectSocketOptions from '../../../../uts/sdk/modules/DCloudUniWebsocket/ConnectSocketOptions';
import SendSocketMessageOptions from '../../../../uts/sdk/modules/DCloudUniWebsocket/SendSocketMessageOptions';
import Class from '../../../../java/lang/Class';
import WebSocketManagerListener from '../../../../uts/sdk/modules/DCloudUniWebsocket/WebSocketManagerListener';
import WebsocketDelegate from '../../../../uts/sdk/modules/DCloudUniWebsocket/WebsocketDelegate';
export default class WebsockerClient {
    public static class: Class<WebsockerClient>;
    public static Companion: Companion;
    static Companion: typeof Companion;
    public constructor(param0: ConnectSocketOptions, param1: WebSocketManagerListener);
    public close(param0: CloseSocketOptions): void;
    public send(param0: SendSocketMessageOptions): void;
    public connect(): void;
}
