import Bundle from '../../../android/os/Bundle';
import Service from '../../../android/app/Service';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
import IBinder from '../../../android/os/IBinder';
export default class HostNfcFService extends Service {
    public static class: Class<HostNfcFService>;
    public static DEACTIVATION_LINK_LOSS: number;
    public static SERVICE_INTERFACE: string;
    public static SERVICE_META_DATA: string;
    public constructor();
    public sendResponsePacket(param0: number[]): void;
    public onDeactivated(param0: number): void;
    public onBind(param0: Intent): IBinder;
    public processNfcFPacket(param0: number[], param1: Bundle): number[];
}
