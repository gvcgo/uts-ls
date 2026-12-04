import Service from '../../android/app/Service';
import Intent from '../../android/content/Intent';
import Class from '../../java/lang/Class';
import IBinder from '../../android/os/IBinder';
export default class CompanionDeviceService extends Service {
    public static class: Class<CompanionDeviceService>;
    public static SERVICE_INTERFACE: string;
    public constructor();
    public onDeviceDisappeared(param0: string): void;
    public onDeviceAppeared(param0: string): void;
    public onBind(param0: Intent): IBinder;
}
