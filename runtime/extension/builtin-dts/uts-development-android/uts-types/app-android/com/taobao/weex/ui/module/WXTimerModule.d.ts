import WXJSObject from '../../../../../com/taobao/weex/bridge/WXJSObject';
import SparseArray from '../../../../../android/util/SparseArray';
import Destroyable from '../../../../../com/taobao/weex/common/Destroyable';
import Message from '../../../../../android/os/Message';
import Handler from '../../../../../android/os/Handler';
import WXModule from '../../../../../com/taobao/weex/common/WXModule';
import Class from '../../../../../java/lang/Class';
import Callback from '../../../../../android/os/Handler/Callback';
export default class WXTimerModule extends WXModule implements Destroyable, Callback {
    public static class: Class<WXTimerModule>;
    public constructor();
    public clearTimeout(param0: number): void;
    public clearInterval(param0: number): void;
    public destroy(): void;
    public setHandler(param0: Handler): void;
    public setTimeout(param0: number, param1: number): void;
    public setInterval(param0: number, param1: number): void;
    public handleMessage(param0: Message): boolean;
}
