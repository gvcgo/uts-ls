import Context from '../../android/content/Context';
import Socket from '../../java/net/Socket';
import Service from '../../android/app/Service';
import Intent from '../../android/content/Intent';
import Network from '../../android/net/Network';
import IBinder from '../../android/os/IBinder';
import DatagramSocket from '../../java/net/DatagramSocket';
import Class from '../../java/lang/Class';
export default class VpnService extends Service {
    public static class: Class<VpnService>;
    public static SERVICE_INTERFACE: string;
    public static SERVICE_META_DATA_SUPPORTS_ALWAYS_ON: string;
    public constructor();
    public isLockdownEnabled(): boolean;
    public onRevoke(): void;
    public setUnderlyingNetworks(param0: Network[]): boolean;
    public isAlwaysOn(): boolean;
    public onBind(param0: Intent): IBinder;
    public protect(param0: number): boolean;
    public protect(param0: DatagramSocket): boolean;
    public protect(param0: Socket): boolean;
    public static prepare(param0: Context): Intent;
}
