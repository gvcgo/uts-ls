import AdvertiseCallback from '../../../android/bluetooth/le/AdvertiseCallback';
import PeriodicAdvertisingParameters from '../../../android/bluetooth/le/PeriodicAdvertisingParameters';
import Handler from '../../../android/os/Handler';
import AdvertisingSetCallback from '../../../android/bluetooth/le/AdvertisingSetCallback';
import Class from '../../../java/lang/Class';
import AdvertisingSetParameters from '../../../android/bluetooth/le/AdvertisingSetParameters';
import AdvertiseData from '../../../android/bluetooth/le/AdvertiseData';
import AdvertiseSettings from '../../../android/bluetooth/le/AdvertiseSettings';
export default class BluetoothLeAdvertiser {
    public static class: Class<BluetoothLeAdvertiser>;
    public constructor();
    public stopAdvertisingSet(param0: AdvertisingSetCallback): void;
    public startAdvertisingSet(param0: AdvertisingSetParameters, param1: AdvertiseData, param2: AdvertiseData, param3: PeriodicAdvertisingParameters, param4: AdvertiseData, param5: number, param6: number, param7: AdvertisingSetCallback): void;
    public startAdvertisingSet(param0: AdvertisingSetParameters, param1: AdvertiseData, param2: AdvertiseData, param3: PeriodicAdvertisingParameters, param4: AdvertiseData, param5: AdvertisingSetCallback): void;
    public startAdvertising(param0: AdvertiseSettings, param1: AdvertiseData, param2: AdvertiseData, param3: AdvertiseCallback): void;
    public stopAdvertising(param0: AdvertiseCallback): void;
    public startAdvertising(param0: AdvertiseSettings, param1: AdvertiseData, param2: AdvertiseCallback): void;
    public startAdvertisingSet(param0: AdvertisingSetParameters, param1: AdvertiseData, param2: AdvertiseData, param3: PeriodicAdvertisingParameters, param4: AdvertiseData, param5: AdvertisingSetCallback, param6: Handler): void;
    public startAdvertisingSet(param0: AdvertisingSetParameters, param1: AdvertiseData, param2: AdvertiseData, param3: PeriodicAdvertisingParameters, param4: AdvertiseData, param5: number, param6: number, param7: AdvertisingSetCallback, param8: Handler): void;
}
