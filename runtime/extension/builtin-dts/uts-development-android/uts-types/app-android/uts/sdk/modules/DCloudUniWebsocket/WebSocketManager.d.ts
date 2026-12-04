import Companion from '../../../../uts/sdk/modules/DCloudUniWebsocket/WebSocketManager/Companion';
import Function1 from '../../../../kotlin/jvm/functions/Function1';
import WebSocketManagerListener from '../../../../uts/sdk/modules/DCloudUniWebsocket/WebSocketManagerListener';
import WebsockerClient from '../../../../uts/sdk/modules/DCloudUniWebsocket/WebsockerClient';
import CloseSocketOptions from '../../../../uts/sdk/modules/DCloudUniWebsocket/CloseSocketOptions';
import ConnectSocketOptions from '../../../../uts/sdk/modules/DCloudUniWebsocket/ConnectSocketOptions';
import SendSocketMessageOptions from '../../../../uts/sdk/modules/DCloudUniWebsocket/SendSocketMessageOptions';
import SocketTask from '../../../../uts/sdk/modules/DCloudUniWebsocket/SocketTask';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default class WebSocketManager implements WebSocketManagerListener {
    public static class: Class<WebSocketManager>;
    public static Companion: Companion;
    static Companion: typeof Companion;
    public constructor();
    public onSocketError(param0: Function1<any>): void;
    public sendSocketMessage(param0: SendSocketMessageOptions): void;
    public onMessage(param0: WebsockerClient, param1: string): void;
    public onClose(param0: WebsockerClient, param1: Number, param2: string): void;
    public onOpen(param0: WebsockerClient, param1: Object): void;
    public connectSocket(param0: ConnectSocketOptions): SocketTask;
    public onSocketOpen(param0: Function1<any>): void;
    public onError(param0: WebsockerClient, param1: string): void;
    public closeSocket(param0: CloseSocketOptions): void;
    public onSocketMessage(param0: Function1<any>): void;
    public onSocketClose(param0: Function1<any>): void;
    public getTaskWithClient(param0: WebsockerClient): SocketTask | undefined;
}
