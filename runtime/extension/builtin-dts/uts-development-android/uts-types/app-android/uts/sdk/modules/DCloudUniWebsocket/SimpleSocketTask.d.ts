import Function1 from '../../../../kotlin/jvm/functions/Function1';
import OnSocketMessageCallbackResult from '../../../../uts/sdk/modules/DCloudUniWebsocket/OnSocketMessageCallbackResult';
import OnSocketOpenCallbackResult from '../../../../uts/sdk/modules/DCloudUniWebsocket/OnSocketOpenCallbackResult';
import WebsockerClient from '../../../../uts/sdk/modules/DCloudUniWebsocket/WebsockerClient';
import CloseSocketOptions from '../../../../uts/sdk/modules/DCloudUniWebsocket/CloseSocketOptions';
import SendSocketMessageOptions from '../../../../uts/sdk/modules/DCloudUniWebsocket/SendSocketMessageOptions';
import SocketTask from '../../../../uts/sdk/modules/DCloudUniWebsocket/SocketTask';
import GeneralCallbackResult from '../../../../uts/sdk/modules/DCloudUniWebsocket/GeneralCallbackResult';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class SimpleSocketTask implements SocketTask {
    public static class: Class<SimpleSocketTask>;
    public constructor(param0: WebsockerClient);
    public dispatchError(param0: GeneralCallbackResult): void;
    public dispatchMessage(param0: OnSocketMessageCallbackResult): void;
    public dispatchClose(param0: Object): void;
    public close(param0: CloseSocketOptions): void;
    public onClose(param0: Function1<any>): void;
    public dispatchOpen(param0: OnSocketOpenCallbackResult): void;
    public onOpen(param0: Function1<any>): void;
    public send(param0: SendSocketMessageOptions): void;
    public onMessage(param0: Function1<any>): void;
    public onError(param0: Function1<any>): void;
}
