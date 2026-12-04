import Context from '../../../android/content/Context';
import ComponentName from '../../../android/content/ComponentName';
import Service from '../../../android/app/Service';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
import IBinder from '../../../android/os/IBinder';
export default class VrListenerService extends Service {
    public static class: Class<VrListenerService>;
    public static SERVICE_INTERFACE: string;
    public constructor();
    public onCurrentVrActivityChanged(param0: ComponentName): void;
    public onBind(param0: Intent): IBinder;
    public static isVrModePackageEnabled(param0: Context, param1: ComponentName): boolean;
}
