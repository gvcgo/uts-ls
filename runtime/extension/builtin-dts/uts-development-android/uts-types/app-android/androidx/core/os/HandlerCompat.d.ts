import Handler from '../../../android/os/Handler';
import Looper from '../../../android/os/Looper';
import Callback from '../../../android/os/Handler/Callback';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Runnable from '../../../java/lang/Runnable';
export default class HandlerCompat {
    public static class: Class<HandlerCompat>;
    public static createAsync(param0: Looper, param1: Callback): Handler;
    public static postDelayed(param0: Handler, param1: Runnable, param2: Object, param3: number): boolean;
    public static createAsync(param0: Looper): Handler;
}
