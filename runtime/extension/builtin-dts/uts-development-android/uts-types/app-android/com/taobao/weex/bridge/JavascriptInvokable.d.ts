import Invoker from '../../../../com/taobao/weex/bridge/Invoker';
import Class from '../../../../java/lang/Class';
export default interface JavascriptInvokable {
    getMethodInvoker(param0: string): Invoker;
    getMethods(): string[];
}
