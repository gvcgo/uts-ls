import EventListener from '../../../../../com/taobao/weex/appfram/websocket/IWebSocketAdapter/EventListener';
import Class from '../../../../../java/lang/Class';
export default interface IWebSocketAdapter {
    static HEADER_SEC_WEBSOCKET_PROTOCOL: string;
    static EventListener: typeof EventListener;
    close(param0: number, param1: string): void;
    send(param0: string): void;
    destroy(): void;
    connect(param0: string, param1: string, param2: string, param3: EventListener): void;
    connect(param0: string, param1: string, param2: EventListener): void;
}
