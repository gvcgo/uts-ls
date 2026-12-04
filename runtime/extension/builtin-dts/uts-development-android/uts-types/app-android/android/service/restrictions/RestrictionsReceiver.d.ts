import Context from '../../../android/content/Context';
import PersistableBundle from '../../../android/os/PersistableBundle';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
import BroadcastReceiver from '../../../android/content/BroadcastReceiver';
export default class RestrictionsReceiver extends BroadcastReceiver {
    public static class: Class<RestrictionsReceiver>;
    public constructor();
    public onRequestPermission(param0: Context, param1: string, param2: string, param3: string, param4: PersistableBundle): void;
    public onReceive(param0: Context, param1: Intent): void;
}
