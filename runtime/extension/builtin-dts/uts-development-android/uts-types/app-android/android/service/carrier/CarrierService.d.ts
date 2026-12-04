import Service from '../../../android/app/Service';
import PersistableBundle from '../../../android/os/PersistableBundle';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
import CarrierIdentifier from '../../../android/service/carrier/CarrierIdentifier';
import IBinder from '../../../android/os/IBinder';
export default class CarrierService extends Service {
    public static class: Class<CarrierService>;
    public static CARRIER_SERVICE_INTERFACE: string;
    public constructor();
    public notifyCarrierNetworkChange(param0: boolean): void;
    public onLoadConfig(param0: CarrierIdentifier): PersistableBundle;
    public onBind(param0: Intent): IBinder;
}
