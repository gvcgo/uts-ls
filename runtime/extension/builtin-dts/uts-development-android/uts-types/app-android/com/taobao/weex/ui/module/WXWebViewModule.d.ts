import { Action } from '../../../../../com/taobao/weex/ui/module/WXWebViewModule/Action';
import WXModule from '../../../../../com/taobao/weex/common/WXModule';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
export default class WXWebViewModule extends WXModule {
    public static class: Class<WXWebViewModule>;
    public constructor();
    public reload(param0: string): void;
    public postMessage(param0: string, param1: Object): void;
    public goForward(param0: string): void;
    public goBack(param0: string): void;
}
