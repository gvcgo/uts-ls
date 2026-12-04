import WebsockerClient from '../../../../uts/sdk/modules/DCloudUniWebsocket/WebsockerClient';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default interface WebSocketManagerListener {
    onError(param0: WebsockerClient, param1: string): void;
    onMessage(param0: WebsockerClient, param1: string): void;
    onClose(param0: WebsockerClient, param1: Number, param2: string): void;
    onOpen(param0: WebsockerClient, param1: Object): void;
}
