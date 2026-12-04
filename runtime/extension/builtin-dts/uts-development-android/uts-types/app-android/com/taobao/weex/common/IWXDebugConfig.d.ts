import WXBridgeManager from '../../../../com/taobao/weex/bridge/WXBridgeManager';
import WXDebugJsBridge from '../../../../com/taobao/weex/bridge/WXDebugJsBridge';
import Class from '../../../../java/lang/Class';
export default interface IWXDebugConfig {
    getWXDebugJsBridge(): WXDebugJsBridge;
    getWXJSManager(): WXBridgeManager;
}
