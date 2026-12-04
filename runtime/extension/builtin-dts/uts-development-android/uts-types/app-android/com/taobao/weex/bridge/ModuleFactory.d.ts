import JavascriptInvokable from '../../../../com/taobao/weex/bridge/JavascriptInvokable';
import WXModule from '../../../../com/taobao/weex/common/WXModule';
import Class from '../../../../java/lang/Class';
export default interface ModuleFactory<T> extends JavascriptInvokable {
    buildInstance(): WXModule;
}
