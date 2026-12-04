import PhoneAccountHandle from '../../android/telecom/PhoneAccountHandle';
import Service from '../../android/app/Service';
import Uri from '../../android/net/Uri';
import Intent from '../../android/content/Intent';
import Class from '../../java/lang/Class';
import IBinder from '../../android/os/IBinder';
export default class CallRedirectionService extends Service {
    public static class: Class<CallRedirectionService>;
    public static SERVICE_INTERFACE: string;
    public constructor();
    public onPlaceCall(param0: Uri, param1: PhoneAccountHandle, param2: boolean): void;
    public placeCallUnmodified(): void;
    public cancelCall(): void;
    public onBind(param0: Intent): IBinder;
    public onUnbind(param0: Intent): boolean;
    public redirectCall(param0: Uri, param1: PhoneAccountHandle, param2: boolean): void;
}
