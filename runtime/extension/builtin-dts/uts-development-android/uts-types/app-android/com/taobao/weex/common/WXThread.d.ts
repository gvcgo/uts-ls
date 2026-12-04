import WXSDKInstance from '../../../../com/taobao/weex/WXSDKInstance';
import HandlerThread from '../../../../android/os/HandlerThread';
import Handler from '../../../../android/os/Handler';
import Callback from '../../../../android/os/Handler/Callback';
import Class from '../../../../java/lang/Class';
import Runnable from '../../../../java/lang/Runnable';
export default class WXThread extends HandlerThread {
    public static class: Class<WXThread>;
    public constructor(param0: string, param1: Callback);
    public constructor(param0: string, param1: number);
    public constructor(param0: string);
    public constructor(param0: string, param1: number, param2: Callback);
    public isWXThreadAlive(): boolean;
    public getHandler(): Handler;
    public quit(): boolean;
    public static secure(param0: Runnable): Runnable;
    public static secure(param0: Callback): Callback;
    public static secure(param0: Runnable, param1: WXSDKInstance, param2: string): Runnable;
}
