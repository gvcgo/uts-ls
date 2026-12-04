import IWebSocketAdapter from '../../../../../com/taobao/weex/appfram/websocket/IWebSocketAdapter';
import WebSocketEventListener from '../../../../../com/taobao/weex/appfram/websocket/WebSocketModule/WebSocketEventListener';
import DestroyableModule from '../../../../../com/taobao/weex/WXSDKEngine/DestroyableModule';
import Class from '../../../../../java/lang/Class';
import JSCallback from '../../../../../com/taobao/weex/bridge/JSCallback';
export default class WebSocketModule extends DestroyableModule {
    public static class: Class<WebSocketModule>;
    public constructor();
    public close(param0: string, param1: string): void;
    public destroy(): void;
    public onopen(param0: JSCallback): void;
    public onmessage(param0: JSCallback): void;
    public onerror(param0: JSCallback): void;
    public onclose(param0: JSCallback): void;
    public send(param0: string): void;
    public WebSocket(param0: string, param1: string, param2: string): void;
    public WebSocket(param0: string, param1: string): void;
}
