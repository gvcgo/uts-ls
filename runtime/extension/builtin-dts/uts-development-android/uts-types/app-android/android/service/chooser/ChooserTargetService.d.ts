import List from '../../../java/util/List';
import ComponentName from '../../../android/content/ComponentName';
import Service from '../../../android/app/Service';
import IntentFilter from '../../../android/content/IntentFilter';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
import IBinder from '../../../android/os/IBinder';
export default class ChooserTargetService extends Service {
    public static class: Class<ChooserTargetService>;
    public static BIND_PERMISSION: string;
    public static SERVICE_INTERFACE: string;
    public static META_DATA_NAME: string;
    public constructor();
    public onGetChooserTargets(param0: ComponentName, param1: IntentFilter): List<any>;
    public onBind(param0: Intent): IBinder;
}
