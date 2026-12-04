import Bundle from '../../../android/os/Bundle';
import Service from '../../../android/app/Service';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
import IBinder from '../../../android/os/IBinder';
export default class HostApduService extends Service {
    public static class: Class<HostApduService>;
    public static DEACTIVATION_LINK_LOSS: number;
    public static SERVICE_INTERFACE: string;
    public static DEACTIVATION_DESELECTED: number;
    public static SERVICE_META_DATA: string;
    public constructor();
    public notifyUnhandled(): void;
    public sendResponseApdu(param0: number[]): void;
    public processCommandApdu(param0: number[], param1: Bundle): number[];
    public onDeactivated(param0: number): void;
    public onBind(param0: Intent): IBinder;
}
