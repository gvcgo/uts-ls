import PeriodicAdvertisingParameters from '../../../android/bluetooth/le/PeriodicAdvertisingParameters';
import Class from '../../../java/lang/Class';
import AdvertiseData from '../../../android/bluetooth/le/AdvertiseData';
import AdvertisingSetParameters from '../../../android/bluetooth/le/AdvertisingSetParameters';
export default class AdvertisingSet {
    public static class: Class<AdvertisingSet>;
    public constructor();
    public setAdvertisingData(param0: AdvertiseData): void;
    public setScanResponseData(param0: AdvertiseData): void;
    public setPeriodicAdvertisingParameters(param0: PeriodicAdvertisingParameters): void;
    public setPeriodicAdvertisingEnabled(param0: boolean): void;
    public setPeriodicAdvertisingData(param0: AdvertiseData): void;
    public enableAdvertising(param0: boolean, param1: number, param2: number): void;
    public setAdvertisingParameters(param0: AdvertisingSetParameters): void;
}
