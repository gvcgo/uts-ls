import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import InterceptionHandler from '../../../../com/taobao/weex/utils/WXInterception/InterceptionHandler';
export default class WXInterception {
    public static class: Class<WXInterception>;
    static InterceptionHandler: typeof InterceptionHandler;
    public static proxy<T>(param0: Object, param1: Class<any>, param2: InterceptionHandler<any>): Object;
    public static proxy<T>(param0: Object, param1: InterceptionHandler<any>, param2: Class<any>[]): Object;
}
