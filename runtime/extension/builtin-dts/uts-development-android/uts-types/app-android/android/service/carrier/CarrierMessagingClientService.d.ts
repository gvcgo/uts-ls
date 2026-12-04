import Service from '../../../android/app/Service';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
import IBinder from '../../../android/os/IBinder';
export default class CarrierMessagingClientService extends Service {
    public static class: Class<CarrierMessagingClientService>;
    public constructor();
    public onBind(param0: Intent): IBinder;
}
