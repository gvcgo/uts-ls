import IWebSocketAdapter from '../../../../../com/taobao/weex/appfram/websocket/IWebSocketAdapter';
import Class from '../../../../../java/lang/Class';
export default interface IWebSocketAdapterFactory {
    createWebSocketAdapter(): IWebSocketAdapter;
}
