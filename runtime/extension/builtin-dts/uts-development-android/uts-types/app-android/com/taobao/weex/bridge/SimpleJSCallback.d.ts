import InvokerCallback from '../../../../com/taobao/weex/bridge/SimpleJSCallback/InvokerCallback';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class SimpleJSCallback implements io.dcloud.feature.uniapp.bridge.UniJSCallback {
    public static class: Class<SimpleJSCallback>;
    public mInstanceId: string;
    public mCallbackId: string;
    public constructor(param0: string, param1: string);
    public setInvokerCallback(param0: InvokerCallback): void;
    public invoke(param0: Object): void;
    public getCallbackId(): string;
    public invokeAndKeepAlive(param0: Object): void;
}
