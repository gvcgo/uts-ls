import CloseSocketOptions from '../../../../uts/sdk/modules/DCloudUniWebsocket/CloseSocketOptions';
import SendSocketMessageOptions from '../../../../uts/sdk/modules/DCloudUniWebsocket/SendSocketMessageOptions';
import Function1 from '../../../../kotlin/jvm/functions/Function1';
import Class from '../../../../java/lang/Class';
export default interface SocketTask {
    close(param0: CloseSocketOptions): void;
    onClose(param0: Function1<any>): void;
    onOpen(param0: Function1<any>): void;
    send(param0: SendSocketMessageOptions): void;
    onMessage(param0: Function1<any>): void;
    onError(param0: Function1<any>): void;
}
