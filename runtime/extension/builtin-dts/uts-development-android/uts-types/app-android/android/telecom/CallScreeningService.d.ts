import Details from '../../android/telecom/Call/Details';
import CallResponse from '../../android/telecom/CallScreeningService/CallResponse';
import Service from '../../android/app/Service';
import Intent from '../../android/content/Intent';
import Class from '../../java/lang/Class';
import IBinder from '../../android/os/IBinder';
export default class CallScreeningService extends Service {
    public static class: Class<CallScreeningService>;
    public static SERVICE_INTERFACE: string;
    static CallResponse: typeof CallResponse;
    public constructor();
    public onScreenCall(param0: Details): void;
    public respondToCall(param0: Details, param1: CallResponse): void;
    public onBind(param0: Intent): IBinder;
    public onUnbind(param0: Intent): boolean;
}
