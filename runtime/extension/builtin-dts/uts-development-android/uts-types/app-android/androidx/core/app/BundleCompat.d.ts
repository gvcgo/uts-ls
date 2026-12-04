import Bundle from '../../../android/os/Bundle';
import Class from '../../../java/lang/Class';
import IBinder from '../../../android/os/IBinder';
export default class BundleCompat {
    public static class: Class<BundleCompat>;
    public static getBinder(param0: Bundle, param1: string): IBinder;
    public static putBinder(param0: Bundle, param1: string, param2: IBinder): void;
}
